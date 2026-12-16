"""Build playable animation atlases, manifest and reference sheets from clips.

Reads production-archive/processing/animation_config.json, decodes archived
Muse clips, chroma-keys frames, normalises framing to the canonical canvas,
samples them onto the 60 Hz combat timeline, packs WebP atlases and writes the
Phaser atlas JSON + src/game/generated/animations.json.

Usage:
    python production-archive/processing/build_assets.py [--allow-missing] [--only a,b]
"""
from __future__ import annotations

import argparse
import json
import math
import shutil
import sys
import time
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw

from assetlib import (
    checker_preview,
    chroma_key,
    place_on_canvas,
    resize_rgba_premultiplied,
    rgba_bbox,
    sha256_file,
    write_json,
)
from postprocess import apply_rig_weapon, apply_settle

ROOT = Path(__file__).resolve().parents[2]
HERE = Path(__file__).resolve().parent
CONFIG_PATH = HERE / "animation_config.json"
ARCHIVE = ROOT / "production-archive"
CLIPS_DIR = ARCHIVE / "clips" / "raw" / "muse"
WORK = ARCHIVE / "work" / "pipeline"
FINALS = WORK / "final-frames"
OUT_FIGHTERS = ROOT / "public" / "assets" / "fighters"
SHEETS = ARCHIVE / "reference-sheets"
MANIFEST_PATH = ROOT / "src" / "game" / "generated" / "animations.json"
PROVENANCE_PATH = ARCHIVE / "asset-build.json"

RAW_SIZE = 960
MAX_ATLAS = 4096

_meta_cache: dict[str, dict] = {}


def clip_meta(clip: str) -> dict:
    if clip in _meta_cache:
        return _meta_cache[clip]
    path = CLIPS_DIR / f"{clip}.mp4"
    if not path.exists():
        raise FileNotFoundError(path)
    gen = imageio_ffmpeg.read_frames(str(path), pix_fmt="rgb24")
    meta = next(gen)
    gen.close()
    w, h = meta["size"]
    fps = float(meta["fps"])
    duration = float(meta.get("duration", 0.0))
    if duration <= 0:
        raise RuntimeError(f"Clip {clip} has no duration metadata")
    info = {
        "path": path,
        "width": w,
        "height": h,
        "fps": fps,
        "duration": duration,
        "frames": int(round(duration * fps)),
    }
    _meta_cache[clip] = info
    return info


def decode_frame_rgb(clip: str, src_idx: int) -> np.ndarray:
    info = clip_meta(clip)
    gen = imageio_ffmpeg.read_frames(str(info["path"]), pix_fmt="rgb24")
    next(gen)
    w, h = info["width"], info["height"]
    last = None
    for i, raw in enumerate(gen):
        if i == src_idx:
            return np.frombuffer(raw, dtype=np.uint8).reshape(h, w, 3).copy()
        last = raw
    if last is not None:
        return np.frombuffer(last, dtype=np.uint8).reshape(h, w, 3).copy()
    raise RuntimeError(f"Could not decode frame {src_idx} from {clip}")


def resolve_calibration(clip: str, fighter: dict, anim_cfgs: list[dict], cache: dict, explicit: dict | None = None, _seen: set[str] | None = None) -> dict:
    """Return {scale, offsetX, offsetY, anchorRaw, heightRaw, source} for a clip."""
    if explicit and all(k in explicit for k in ("scale", "offsetX", "offsetY")):
        return dict(explicit)
    if explicit and "anchorRaw" in explicit and "scale" in explicit:
        ax, ay = explicit["anchorRaw"]
        scale = float(explicit["scale"])
        return {
            "scale": scale,
            "offsetX": fighter["pivot"][0] - ax * scale,
            "offsetY": fighter["pivot"][1] - ay * scale,
            "anchorRaw": [ax, ay],
            "heightRaw": explicit.get("heightRaw", 0),
            "source": explicit.get("source", clip),
        }
    if explicit and "calibFrom" in explicit:
        return calibration_of_source(explicit["calibFrom"], fighter, anim_cfgs, cache, _seen)
    if clip in cache:
        return cache[clip]

    at = float((explicit or {}).get("calibAt", 0.0))
    adjust = float((explicit or {}).get("calibAdjust", 1.0))
    info = clip_meta(clip)
    src_idx = int(round(at * info["fps"]))
    rgb = decode_frame_rgb(clip, src_idx).astype(np.float32) / 255.0
    key = "magenta" if fighter["key"] == "magenta" else "green"
    rgba = chroma_key(rgb, key, lo=0.075, hi=0.36)
    box = rgba_bbox(rgba, 16)
    if not box:
        raise RuntimeError(f"Empty calibration frame for {clip} at {at}s")
    x0, y0, x1, y1 = box
    anchor = [(x0 + x1) / 2.0, float(y1)]
    if (explicit or {}).get("mirror"):
        # Clip is horizontally flipped after keying; express the same
        # horizontal anchor in mirrored source coordinates.
        anchor[0] = float(info["width"]) - anchor[0]
    height_raw = float(y1 - y0)
    scale = (fighter["characterHeight"] / height_raw) * adjust
    calib = {
        "scale": scale,
        "offsetX": fighter["pivot"][0] - anchor[0] * scale,
        "offsetY": fighter["pivot"][1] - anchor[1] * scale,
        "anchorRaw": [round(anchor[0], 2), round(anchor[1], 2)],
        "heightRaw": round(height_raw, 2),
        "bboxRaw": [x0, y0, x1, y1],
        "calibAt": at,
        "source": clip,
    }
    cache[clip] = calib
    return calib


def calibration_of_source(
    source: str, fighter: dict, anim_cfgs: list[dict], cache: dict, seen: set[str] | None = None
) -> dict:
    # `source` may name a clip id or an animation key. Prefer a config that
    # calibrates the referenced clip directly (no inherited calibFrom), which
    # also avoids cycles between clips that inherit from each other.
    seen = set() if seen is None else seen
    if source in seen:
        raise RuntimeError(f"Calibration inheritance cycle at {source}")
    seen.add(source)
    candidates = [c for c in anim_cfgs if c.get("clip") == source or c.get("key") == source]
    direct_cfgs = [c for c in candidates if "calibFrom" not in c.get("calib", {})]
    if direct_cfgs:
        c = direct_cfgs[0]
        return resolve_calibration(c["clip"], fighter, anim_cfgs, cache, c.get("calib"), seen)
    for c in candidates:
        explicit = c.get("calib", {})
        if "calibFrom" in explicit:
            return calibration_of_source(explicit["calibFrom"], fighter, anim_cfgs, cache, seen)
    return resolve_calibration(source, fighter, anim_cfgs, cache, None, seen)


def tick_to_time(anchors: list[list[float]], tick: float) -> float:
    pts = sorted(anchors, key=lambda p: p[0])
    if tick <= pts[0][0]:
        return float(pts[0][1])
    for i in range(len(pts) - 1):
        t0, v0 = pts[i]
        t1, v1 = pts[i + 1]
        if tick <= t1:
            if t1 == t0:
                return float(v1)
            return float(v0 + (v1 - v0) * (tick - t0) / (t1 - t0))
    return float(pts[-1][1])


def build_frames_for_anim(cfg: dict, fighter: dict, calib: dict, anim_cfgs: list[dict]) -> list[dict]:
    clip = cfg["clip"]
    info = clip_meta(clip)
    total = int(cfg["totalTicks"])
    step = int(cfg.get("step", 2))
    loop = bool(cfg.get("loop", False))
    if "anchors" in cfg:
        anchors = [[float(a[0]), float(a[1])] for a in cfg["anchors"]]
    else:
        anchors = [[0.0, float(cfg.get("start", 0.0))], [float(total), float(cfg.get("end", info["duration"]))]]

    ticks = list(range(0, total, step)) if loop else list(range(0, total + 1, step))
    if not loop and ticks[-1] != total:
        ticks.append(total)

    # Map ticks to source frame indices and collapse duplicates.
    sampled: list[dict] = []
    last_idx = -1
    for tick in ticks:
        t = max(0.0, min(info["duration"] - 1e-4, tick_to_time(anchors, tick)))
        src_idx = int(round(t * info["fps"]))
        src_idx = max(0, min(info["frames"] - 1, src_idx))
        if src_idx == last_idx:
            continue
        sampled.append({"tick": tick, "time": round(t, 4), "srcIdx": src_idx})
        last_idx = src_idx
    if not sampled or sampled[0]["tick"] != 0:
        sampled.insert(0, {"tick": 0, "time": round(max(0.0, tick_to_time(anchors, 0.0)), 4), "srcIdx": 0})

    canvas_w, canvas_h = fighter["canvas"]
    key = "magenta" if fighter["key"] == "magenta" else "green"
    scale = float(calib["scale"])
    size = (max(2, int(round(info["width"] * scale))), max(2, int(round(info["height"] * scale))))
    off_x = int(round(calib["offsetX"]))
    off_y = int(round(calib["offsetY"]))

    out_dir = FINALS / cfg["fighter"] / cfg["key"]
    if out_dir.exists():
        shutil.rmtree(out_dir)
    out_dir.mkdir(parents=True, exist_ok=True)

    by_idx = {f["srcIdx"]: f for f in sampled}
    frames_rgba: dict[int, np.ndarray] = {}
    gen = imageio_ffmpeg.read_frames(str(info["path"]), pix_fmt="rgb24")
    next(gen)
    w, h = info["width"], info["height"]
    for i, raw in enumerate(gen):
        if i not in by_idx:
            continue
        arr_u8 = np.frombuffer(raw, dtype=np.uint8).reshape(h, w, 3)
        # Downscale before keying: 5x faster and the soft resampled edge keys
        # cleanly with despill. Framing stays identical for every frame.
        resized_rgb = np.asarray(Image.fromarray(arr_u8, "RGB").resize(size, Image.LANCZOS), dtype=np.float32) / 255.0
        keyed = chroma_key(resized_rgb, key, lo=0.075, hi=0.36)
        if cfg.get("mirror"):
            # Deterministic horizontal flip (e.g. grab-hold retry whose free
            # arm extended to screen-right while the boss base faces left).
            keyed = np.ascontiguousarray(keyed[:, ::-1, :])
        frames_rgba[i] = place_on_canvas(keyed, canvas_w, canvas_h, off_x, off_y)
        if len(frames_rgba) == len(by_idx):
            break
    missing = [f["srcIdx"] for f in sampled if f["srcIdx"] not in frames_rgba]
    if missing:
        raise RuntimeError(f"Missing decoded frames for {cfg['key']}: {missing[:5]}")

    frames_out = []
    for n, f in enumerate(sampled):
        rgba = frames_rgba[f["srcIdx"]]
        file_name = f"{cfg['key']}_{n:03d}.png"
        Image.fromarray(rgba, "RGBA").save(out_dir / file_name, optimize=False)
        frames_out.append({"n": n, "tick": f["tick"], "time": f["time"], "srcIdx": f["srcIdx"], "file": file_name, "rgba": rgba})
    return frames_out


def make_reference_sheet(cfg: dict, frames: list[dict], fighter: dict, out_path: Path) -> None:
    cols = 6
    thumb_w = 250
    canvas_w, canvas_h = fighter["canvas"]
    thumb_h = round(thumb_w * canvas_h / canvas_w)
    rows = max(1, math.ceil(len(frames) / cols))
    label_h = 34
    sheet = Image.new("RGB", (cols * thumb_w, rows * (thumb_h + label_h)), (16, 18, 22))
    draw = ImageDraw.Draw(sheet)
    contact = cfg.get("contactTick")
    markers = {int(e["tick"]): e.get("label", e["type"]) for e in cfg.get("events", [])}
    if contact is not None:
        markers[int(contact)] = "CONTACT"
    for i, fr in enumerate(frames):
        x = (i % cols) * thumb_w
        y = (i // cols) * (thumb_h + label_h)
        prev = checker_preview(fr["rgba"], tile=22).resize((thumb_w, thumb_h), Image.LANCZOS)
        sheet.paste(prev, (x, y))
        mark = ""
        if fr["tick"] in markers:
            mark = f"  [{markers[fr['tick']]}]"
        draw.text((x + 6, y + thumb_h + 4), f"{fr['n']:02d}  tick {fr['tick']}  ({fr['time']:.2f}s){mark}", fill=(240, 232, 214))
        if fr["tick"] in markers:
            draw.rectangle([x, y, x + thumb_w - 1, y + thumb_h - 1], outline=(240, 196, 104), width=2)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path, quality=90)


def pack_fighter(fighter_id: str, fighter: dict, anims: list[dict]) -> tuple[list[dict], list[dict]]:
    ns = fighter["namespace"]
    cw, ch = fighter["canvas"]
    cols = MAX_ATLAS // cw
    rows_cap = MAX_ATLAS // ch
    cap = cols * rows_cap

    all_frames = []
    for anim in anims:
        for fr in anim["frames"]:
            all_frames.append({"anim": anim["key"], "n": fr["n"], "rgba": fr["rgba"], "frameName": f"{anim['key']}_{fr['n']:03d}"})

    pages_meta = []
    pages_manifest = []
    for page_idx in range(math.ceil(len(all_frames) / cap)):
        chunk = all_frames[page_idx * cap:(page_idx + 1) * cap]
        used_rows = math.ceil(len(chunk) / cols)
        page_w, page_h = cols * cw, used_rows * ch
        atlas = Image.new("RGBA", (page_w, page_h), (0, 0, 0, 0))
        frames_json = {}
        for j, item in enumerate(chunk):
            cx = (j % cols) * cw
            cy = (j // cols) * ch
            atlas.paste(Image.fromarray(item["rgba"], "RGBA"), (cx, cy))
            frames_json[item["frameName"]] = {
                "frame": {"x": cx, "y": cy, "w": cw, "h": ch},
                "rotated": False,
                "trimmed": False,
                "spriteSourceSize": {"x": 0, "y": 0, "w": cw, "h": ch},
                "sourceSize": {"w": cw, "h": ch},
            }
            item["page"] = page_idx
        key = f"{ns}-{page_idx}"
        image_name = f"{key}.webp"
        json_name = f"{key}.json"
        OUT_FIGHTERS.mkdir(parents=True, exist_ok=True)
        atlas.save(OUT_FIGHTERS / image_name, "WEBP", quality=80, method=6, alpha_quality=88)
        write_json(OUT_FIGHTERS / json_name, {
            "frames": frames_json,
            "meta": {"app": "duel-on-huarong-road asset pipeline", "version": "2", "image": image_name,
                     "format": "RGBA8888", "size": {"w": page_w, "h": page_h}, "scale": "1"},
        })
        pages_meta.append({"page": page_idx, "frames": len(chunk), "size": [page_w, page_h],
                           "bytes": (OUT_FIGHTERS / image_name).stat().st_size})
        pages_manifest.append({"key": key, "image": f"assets/fighters/{image_name}", "json": f"assets/fighters/{json_name}"})
        for item in chunk:
            item["pageKey"] = key
            item["texture"] = key

    frame_lookup = {item["frameName"]: item for item in all_frames}
    manifest_anims = {}
    for anim in anims:
        m_frames = []
        for i, fr in enumerate(anim["frames"]):
            fname = f"{anim['key']}_{fr['n']:03d}"
            item = frame_lookup[fname]
            if i + 1 < len(anim["frames"]):
                dur = anim["frames"][i + 1]["tick"] - fr["tick"]
            else:
                dur = (anim["totalTicks"] - fr["tick"]) if anim["loop"] else 0
            m_frames.append({"tick": fr["tick"], "durationTicks": dur, "page": item["pageKey"], "frame": fname})
        entry = {
            "loop": anim["loop"],
            "totalTicks": anim["totalTicks"],
            "frames": m_frames,
            "source": anim["source"],
            "clip": anim["clip"],
            "clipWindow": anim["clipWindow"],
            "title": anim.get("title", anim["key"]),
        }
        events = []
        if anim.get("contactTick") is not None:
            events.append({"tick": int(anim["contactTick"]), "type": "contact"})
        for ev in anim.get("events", []):
            events.append({"tick": int(ev["tick"]), "type": ev["type"], "label": ev.get("label", ev["type"])})
        if events:
            entry["events"] = events
        if anim.get("offset"):
            entry["offset"] = [float(anim["offset"][0]), float(anim["offset"][1])]
        # Clip-specific facing for source clips whose intrinsic facing differs
        # from the fighter's base facing (e.g. the right-facing guard stance).
        if anim.get("baseFacing") is not None:
            entry["baseFacing"] = int(anim["baseFacing"])
        manifest_anims[anim["key"]] = entry
    return pages_manifest, [manifest_anims, pages_meta]


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--allow-missing", action="store_true")
    parser.add_argument("--only", default="")
    parser.add_argument("--skip-sheets", action="store_true")
    args = parser.parse_args()

    config = json.loads(CONFIG_PATH.read_text(encoding="utf8"))
    fighters = config["fighters"]
    all_cfgs: list[dict] = config["animations"]
    only = {s.strip() for s in args.only.split(",") if s.strip()}
    cache: dict[str, dict] = {}

    selected = []
    for cfg in all_cfgs:
        if only and cfg["key"] not in only and cfg.get("fighter") not in only:
            continue
        if not (CLIPS_DIR / f"{cfg['clip']}.mp4").exists():
            if args.allow_missing:
                print(f"[skip] missing clip {cfg['clip']} for {cfg['key']}", flush=True)
                continue
            raise FileNotFoundError(f"Missing clip {cfg['clip']} for animation {cfg['key']}")
        selected.append(cfg)

    FINALS.mkdir(parents=True, exist_ok=True)
    calib_report = {}
    built = []
    t_start = time.time()
    for fighter_id in ("player", "boss"):
        f_cfgs = [c for c in selected if c["fighter"] == fighter_id]
        if not f_cfgs:
            continue
        fighter = fighters[fighter_id]
        # Resolve calibrations first (including cross-clip inheritance).
        for cfg in all_cfgs:
            if cfg["fighter"] != fighter_id:
                continue
            if not (CLIPS_DIR / f"{cfg['clip']}.mp4").exists():
                continue
            if "calib" in cfg:
                explicit = dict(cfg["calib"])
                cal = resolve_calibration(cfg["clip"], fighter, all_cfgs, cache, explicit)
            else:
                cal = resolve_calibration(cfg["clip"], fighter, all_cfgs, cache)
        for cfg in f_cfgs:
            t0 = time.time()
            explicit = dict(cfg["calib"]) if "calib" in cfg else None
            # Inherited clips reuse a source transform rather than the cache for their own clip.
            if explicit and "calibFrom" in explicit:
                cal = calibration_of_source(explicit["calibFrom"], fighter, all_cfgs, cache)
            elif explicit:
                cal = resolve_calibration(cfg["clip"], fighter, all_cfgs, cache, explicit)
            else:
                cal = resolve_calibration(cfg["clip"], fighter, all_cfgs, cache)
            info = clip_meta(cfg["clip"])
            frames = build_frames_for_anim(cfg, fighter, cal, all_cfgs)
            # Post-processing (after the raw clip frames are keyed/calibrated):
            # - settle: blend one-shot recovery into the idle ready pose.
            # - rigWeapon: documented textured-rig fallback for Broad Swing
            #   after three failed Muse attempts (see postprocess.py).
            post_used: list[str] = []
            if cfg.get("settle"):
                apply_settle(frames, cfg, built)
                post_used.append("settle")
            if cfg.get("rigWeapon"):
                if apply_rig_weapon(frames, cfg, HERE):
                    post_used.append("rigWeapon")
            if post_used:
                for fr in frames:
                    Image.fromarray(fr["rgba"], "RGBA").save(
                        FINALS / cfg["fighter"] / cfg["key"] / fr["file"], optimize=False
                    )
            anchors = cfg.get("anchors") or [[0, cfg.get("start", 0.0)], [cfg["totalTicks"], cfg.get("end", info["duration"])]]
            times = [tick_to_time([[float(a[0]), float(a[1])] for a in anchors], f["tick"]) for f in frames]
            built_cfg = dict(cfg)
            built_cfg.update({
                "frames": frames,
                "loop": bool(cfg.get("loop", False)),
                "totalTicks": int(cfg["totalTicks"]),
                "source": fighter.get("source", "Muse Video"),
                "clipWindow": [round(min(times), 3), round(max(times), 3)],
                "postprocess": post_used,
            })
            built.append(built_cfg)
            calib_report[f"{cfg['fighter']}:{cfg['key']}"] = {
                "clip": cfg["clip"],
                "scale": round(cal["scale"], 5),
                "offset": [round(cal["offsetX"], 2), round(cal["offsetY"], 2)],
                "anchorRaw": cal.get("anchorRaw"),
                "heightRaw": cal.get("heightRaw"),
                "calibSource": cal.get("source"),
                "frames": len(frames),
                "cluster": [round(min(times), 3), round(max(times), 3)],
            }
            if not args.skip_sheets:
                make_reference_sheet(built_cfg, frames, fighter, SHEETS / fighter_id / f"{cfg['key']}.png")
            print(f"[ok] {cfg['fighter']}:{cfg['key']}  {len(frames)} frames  clip={cfg['clip']}  "
                  f"t={min(times):.2f}-{max(times):.2f}s  cal={cal['scale']:.3f} ({time.time() - t0:.1f}s)", flush=True)

    # Clean old generated pages, then pack.
    if OUT_FIGHTERS.exists():
        for old in list(OUT_FIGHTERS.glob("*.webp")) + list(OUT_FIGHTERS.glob("*.json")):
            old.unlink()
    manifest = {"version": 2, "generatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()), "fighters": {}}
    pages_report = {}
    for fighter_id in ("player", "boss"):
        f_anims = [a for a in built if a["fighter"] == fighter_id]
        fighter = fighters[fighter_id]
        pages_manifest, (manifest_anims, pages_meta) = pack_fighter(fighter_id, fighter, f_anims)
        manifest["fighters"][fighter_id] = {
            "canvas": fighter["canvas"],
            "pivot": fighter["pivot"],
            "baseFacing": fighter["baseFacing"],
            "pages": pages_manifest,
            "animations": manifest_anims,
        }
        pages_report[fighter_id] = pages_meta
    MANIFEST_PATH.parent.mkdir(parents=True, exist_ok=True)
    write_json(MANIFEST_PATH, manifest)

    clips_used = sorted({c["clip"] for c in built})
    prov = {
        "generatedAt": manifest["generatedAt"],
        "config": "production-archive/processing/animation_config.json",
        "clips": {c: {"sha256": sha256_file(CLIPS_DIR / f"{c}.mp4"), "fps": clip_meta(c)["fps"], "duration": clip_meta(c)["duration"]} for c in clips_used},
        "calibration": calib_report,
        "pages": pages_report,
        "animations": {f"{c['fighter']}:{c['key']}": {"clip": c["clip"], "frames": len(c["frames"]), "totalTicks": c["totalTicks"], "loop": c["loop"], "clipWindow": c["clipWindow"], "postprocess": c.get("postprocess", [])} for c in built},
        "seconds": round(time.time() - t_start, 1),
    }
    write_json(PROVENANCE_PATH, prov)
    total_bytes = sum(f.stat().st_size for f in OUT_FIGHTERS.glob("*") if f.is_file())
    n_frames = sum(len(c["frames"]) for c in built)
    print(f"built {len(built)} animations, {n_frames} frames, {total_bytes / 1e6:.2f} MB atlases in {time.time() - t_start:.1f}s")
    if not args.allow_missing and not only:
        missing_anims = [f"{c['fighter']}:{c['key']}" for c in all_cfgs if c["key"] not in {b["key"] for b in built}]
        if missing_anims:
            print("MISSING animations:", ", ".join(missing_anims))
            sys.exit(2)


if __name__ == "__main__":
    main()
