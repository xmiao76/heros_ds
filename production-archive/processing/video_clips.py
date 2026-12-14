"""Turn the Muse-generated image-to-video clips into playable animation frames.

Legacy clips (dragon_burst, broad_swing): decoded with FFmpeg at 12 fps, chroma-keyed,
affine-remapped onto the canonical frame canvas and resampled with explicit time anchors.

All other actions (the 37 clips planned in muse_plan.py): decoded at 24 fps, chroma-keyed,
calibrated against their reference image (scale + floor anchor), remapped and sampled on
the simulated tick timeline using the per-clip window/frame configuration in CLIP_CONFIGS.

Output (consumed by build_assets.py):
  production-archive/work/clips/<slug>-anim/frames-out/<anim>_NN.png
  production-archive/work/clips/<slug>-anim/anim-<anim>.json
  production-archive/work/clips/calibration.json
"""
from __future__ import annotations

import argparse
import json
import subprocess
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image

from keyutil import alpha_bbox, clean_specks, key_rgb, to_image
from muse_plan import CLIPS as PLAN_CLIPS, CLIPS_BY_ID, ref_path as plan_ref_path
from special_refs import RIG

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
WORK = ARCHIVE / "work"
REFS = WORK / "refs"
DELIVERIES = WORK / "muse-deliveries.json"

# ---------------------------------------------------------------------------
# Legacy two clips (already video-derived from the first Muse session)
# ---------------------------------------------------------------------------
CLIPS = {
    "guan-yu": {
        "slug": "guan-yu",
        "clip": "clips/raw/muse/guan-yu-slash-01.mp4",
        "clipTask": "muse-mxnqdm69-3va7wf / muse-mxnqejsp-zz4y31.mp4",
        "key": "magenta",
        "videoSize": (960, 960),
        "anchorVideo": (481.0, 861.4),
        "anchorFrame": (290.0, 475.0),
        "scale": 0.5296,
        "frame": (580, 545),
        "anim": "dragon_burst",
        "total": 46,
        "anchors": [(0.30, 0.0), (0.75, 7.0), (1.25, 13.0), (1.50, 17.0), (1.75, 21.0),
                    (2.25, 28.0), (2.75, 34.0), (3.25, 40.0), (3.75, 46.0)],
    },
    "lu-bu": {
        "slug": "lu-bu",
        "clip": "clips/raw/muse/lu-bu-swing-01.mp4",
        "clipTask": "muse-mxnqft06-5e8xq0 / muse-mxnqhr5b-rxbptr.mp4",
        "key": "green",
        "videoSize": (960, 960),
        "anchorVideo": (443.4, 863.4),
        "anchorFrame": (330.0, 548.0),
        "scale": 0.6318,
        "frame": (660, 625),
        "anim": "broad_swing",
        "total": 84,
        "anchors": [(0.70, 0.0), (1.25, 14.0), (1.70, 30.0), (1.95, 40.0), (2.08, 42.0),
                    (2.30, 48.0), (2.80, 60.0), (3.30, 73.0), (3.85, 84.0)],
    },
}

# ---------------------------------------------------------------------------
# New clip configuration: clipId -> {window: [t0, t1] (clip seconds mapped onto ticks
# 0..total-1), frames: number of sampled frames, ticks: optional explicit tick list}
# The windows are chosen from the reviewed contact sheets of each clip (see
# work/clip-review/) so the useful part of the 4 s generation lands on the simulated
# action duration.  Frames are sampled at 24 fps at window-linear positions.
# ---------------------------------------------------------------------------
from clip_windows import CONFIGS as _WINDOW_CONFIGS  # noqa: E402

CLIP_CONFIGS: dict[str, dict] = {c["id"]: _WINDOW_CONFIGS.get(c["id"], {"window": [0.3, 3.8], "frames": 12}) for c in PLAN_CLIPS}

KEY = {"guan-yu": "magenta", "lu-bu": "green"}
CANON_CHAR_H = {"guan-yu": 1506 * 0.27, "lu-bu": 1470 * 0.33}
REF_CHAR_H_VIDEO = 819 * 960 / 1024  # reference content height scaled to the 960 video
SCALE0 = {s: CANON_CHAR_H[s] / REF_CHAR_H_VIDEO for s in ("guan-yu", "lu-bu")}


def tick_to_time(tick: float, anchors: list[list[float]]) -> float:
    """Inverse of the linear time->tick anchor mapping (anchors sorted by tick)."""
    pts = sorted(((float(a[1]), float(a[0])) for a in anchors))
    if tick <= pts[0][0]:
        return pts[0][1]
    if tick >= pts[-1][0]:
        return pts[-1][1]
    for (tick0, time0), (tick1, time1) in zip(pts, pts[1:]):
        if tick0 <= tick <= tick1:
            if tick1 <= tick0:
                return time1
            return time0 + (time1 - time0) * (tick - tick0) / (tick1 - tick0)
    return pts[-1][1]


def linear_map(t: float, anchors: list[tuple[float, float]]) -> float:
    if t <= anchors[0][0]:
        return anchors[0][1]
    if t >= anchors[-1][0]:
        return anchors[-1][1]
    for (t0, v0), (t1, v1) in zip(anchors, anchors[1:]):
        if t0 <= t <= t1:
            return v0 + (v1 - v0) * (t - t0) / (t1 - t0)
    return anchors[-1][1]


def extract_frames(clip: Path, dest: Path, fps: int = 24) -> list[Path]:
    dest.mkdir(parents=True, exist_ok=True)
    existing = sorted(dest.glob("frame-*.png"))
    if existing:
        return existing
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run([ffmpeg, "-hide_banner", "-loglevel", "error", "-nostdin", "-i", str(clip),
                    "-vf", f"fps={fps}", str(dest / "frame-%04d.png")], check=True)
    return sorted(dest.glob("frame-*.png"))


def _key_frame(path: Path, key: str, size=None):
    img = Image.open(path).convert("RGB")
    if size is not None and img.size != tuple(size):
        img = img.resize(tuple(size), Image.LANCZOS)
    rgb = np.asarray(img, dtype=np.float32)
    rgba = key_rgb(rgb, key, low=0.12, high=0.34)
    rgba = clean_specks(rgba, min_area=48, alpha_threshold=36)
    return rgba


def remap_frame(rgba: np.ndarray, cfg: dict) -> Image.Image:
    """Affine-remap a keyed clip frame onto the canonical animation canvas."""
    alpha = rgba[..., 3] / 255.0
    prem = rgba[..., :3] * alpha[..., None]
    vw, vh = cfg["videoSize"]
    fw, fh = cfg["frame"]
    s = cfg["scale"]
    ax, ay = cfg["anchorFrame"]
    vx0, vy0 = cfg["anchorVideo"]
    coeffs = (1.0 / s, 0.0, vx0 - ax / s, 0.0, 1.0 / s, vy0 - ay / s)
    chans = []
    for arr in (prem[..., 0], prem[..., 1], prem[..., 2], alpha):
        out = Image.fromarray(arr.astype(np.float32), "F").transform(
            (fw, fh), Image.AFFINE, coeffs, resample=Image.BICUBIC)
        chans.append(np.asarray(out, dtype=np.float32))
    a = np.clip(chans[3], 0.0, 1.0)
    a = np.where(a < 0.035, 0.0, a)
    out = np.zeros((fh, fw, 4), dtype=np.float32)
    for c in range(3):
        out[..., c] = np.where(a > 0.02, chans[c] / np.maximum(a, 0.02), 0.0)
    out[..., :3] = np.clip(out[..., :3], 0.0, 255.0)
    out[..., 3] = a * 255.0
    out = clean_specks(out, min_area=48, alpha_threshold=36)
    return to_image(out)


def key_and_remap(frame_path: Path, cfg: dict) -> Image.Image:
    """Key a 960x960 clip frame and map it onto the canonical animation canvas (legacy entry point)."""
    img = Image.open(frame_path).convert("RGB")
    if img.size != tuple(cfg["videoSize"]):
        img = img.resize(tuple(cfg["videoSize"]), Image.LANCZOS)
    rgb = np.asarray(img, dtype=np.float32)
    rgba = key_rgb(rgb, cfg["key"], low=0.12, high=0.34)
    return remap_frame(rgba, cfg)


def _rig_anchor_1024(slug: str) -> tuple[float, float]:
    info = json.loads((REFS / "refs.json").read_text(encoding="utf-8"))[slug]
    rig = RIG[slug]
    bx0, by0, _, _ = info["contentBbox"]
    ox, oy = info["pastedAt"]
    rs = info["refScale"]
    amx, amy = rig["anchorMaster"]
    return ox + (amx - bx0) * rs, oy + (amy - by0) * rs


# Reference image expected anchor (in 1024 reference pixels) for non-neutral rig-pose refs.
SPECIAL_BASE = {
    "guan-yu-jump": _rig_anchor_1024("guan-yu"),
    "guan-yu-land": _rig_anchor_1024("guan-yu"),
    "guan-yu-grabbed": _rig_anchor_1024("guan-yu"),
    "lu-bu-throw-recover": _rig_anchor_1024("lu-bu"),
    "lu-bu-grab-hold": _rig_anchor_1024("lu-bu"),
    "lu-bu-grab-recover": _rig_anchor_1024("lu-bu"),
}


def calibration(entry: dict, cache: dict, calib_time: float = 0.0) -> dict:
    """Compute scale + video anchor for a clip against its reference (or inherit from the source clip).

    calib_time picks the clip frame used for the translation/scale correction; the default 0
    uses the first frame (the reference pose).  Upright loops whose clip slowly zooms in use a
    later frame (their window start) so the whole window keeps the canonical character size.
    """
    cid = entry["id"]
    cache_key = f"{cid}@{calib_time:.2f}" if calib_time else cid
    if cache_key in cache:
        return cache[cache_key]
    ref = entry["ref"]
    if ref.startswith("clip:"):
        src = ref.split(":", 1)[1]
        base = calibration(CLIPS_BY_ID[src], cache)
        cal = {"clipId": cid, "inheritedFrom": src, "anchorVideo": base["anchorVideo"], "scale": base["scale"],
               "ref": ref, "method": "inherits source clip framing"}
        cache[cache_key] = cal
        return cal
    slug = entry["slug"]
    key = KEY[slug]
    ref_png = ref_path_for(entry)
    ref_rgba = _key_frame(ref_png, key)
    rb = alpha_bbox(ref_rgba, 24)
    ref_bbox = [float(v) for v in rb]
    # frame 0 of the clip
    clip_file = ARCHIVE / delivery_for(cid)["file"]
    frames_dir = WORK / "clips" / "frames24" / cid
    frames = extract_frames(clip_file, frames_dir, fps=24)
    calib_idx = max(0, min(len(frames) - 1, int(round(calib_time * 24))))
    v_rgba = _key_frame(frames[calib_idx], key)
    vb = alpha_bbox(v_rgba, 24)
    video_bbox = [float(v) for v in vb]
    ref_bbox_960 = [v * 960 / 1024 for v in ref_bbox]
    if ref == "neutral":
        base_anchor_1024 = ((ref_bbox[0] + ref_bbox[2]) / 2, ref_bbox[3])
    elif ref in SPECIAL_BASE:
        base_anchor_1024 = SPECIAL_BASE[ref]
    else:
        raise SystemExit(f"{cid}: unknown reference {ref}")
    expected = (base_anchor_1024[0] * 960 / 1024, base_anchor_1024[1] * 960 / 1024)
    delta = ((video_bbox[0] + video_bbox[2]) / 2 - (ref_bbox_960[0] + ref_bbox_960[2]) / 2,
             video_bbox[3] - ref_bbox_960[3])
    delta = (max(-100.0, min(100.0, delta[0])), max(-100.0, min(100.0, delta[1])))
    anchor = (expected[0] + delta[0], expected[1] + delta[1])
    h_ratio = (ref_bbox_960[3] - ref_bbox_960[1]) / max(1.0, video_bbox[3] - video_bbox[1])
    h_ratio = max(0.92, min(1.08, h_ratio))
    scale = SCALE0[slug] * h_ratio
    cal = {"clipId": cid, "ref": ref, "refBbox": ref_bbox, "videoBbox0": video_bbox,
           "baseAnchor1024": [round(base_anchor_1024[0], 2), round(base_anchor_1024[1], 2)],
           "deltaVideoPx": [round(delta[0], 2), round(delta[1], 2)], "heightRatio": round(h_ratio, 4),
           "anchorVideo": [round(anchor[0], 2), round(anchor[1], 2)], "scale": round(scale, 5),
           "key": key, "refImage": str(ref_png.relative_to(ROOT)), "calibTime": calib_time,
           "calibFrame": calib_idx + 1}
    cache[cache_key] = cal
    return cal


def ref_path_for(entry: dict) -> Path:
    return plan_ref_path(entry)


def delivery_for(cid: str) -> dict:
    d = json.loads(DELIVERIES.read_text(encoding="utf-8"))
    if cid not in d:
        raise SystemExit(f"clip {cid} has not been collected yet")
    return d[cid]


def anim_total_ticks(slug: str, anim: str) -> int:
    manifest = json.loads((ROOT / "src" / "game" / "generated" / "animations.json").read_text(encoding="utf-8"))
    key = "guanYu" if slug == "guan-yu" else "luBu"
    return manifest[key]["animations"][anim]["totalTicks"]


def build_new_clip(clip_id: str, cfg: dict, cache: dict, verbose: bool = True) -> dict:
    entry = CLIPS_BY_ID[clip_id]
    slug, anim = entry["slug"], entry["anim"]
    total = anim_total_ticks(slug, anim)
    cal = calibration(entry, cache, float(cfg.get("calibTime", 0.0)))
    clip_file = ARCHIVE / delivery_for(clip_id)["file"]
    frames24_dir = WORK / "clips" / "frames24" / clip_id
    frames = extract_frames(clip_file, frames24_dir, fps=24)
    key = KEY[slug]
    rig = RIG[slug]
    cfg_remap = {
        "videoSize": (960, 960), "frame": tuple(rig["frame"]), "anchorFrame": rig["anchorFrame"],
        "anchorVideo": tuple(cal["anchorVideo"]), "scale": cal["scale"],
    }
    window = cfg.get("window") or [cfg["anchors"][0][0], cfg["anchors"][-1][0]]
    anchors = cfg.get("anchors")
    n = int(cfg["frames"])
    if cfg.get("ticks"):
        ticks = sorted(set(int(t) for t in cfg["ticks"]))
    else:
        ticks = sorted(set(int(round(k * (total - 1) / (n - 1))) for k in range(n)))
    out_dir = WORK / "clips" / f"{slug}-anim" / "frames-out"
    out_dir.mkdir(parents=True, exist_ok=True)
    entries = []
    for i, tick in enumerate(ticks):
        if anchors:
            t = tick_to_time(tick, anchors)
        else:
            frac = tick / (total - 1) if total > 1 else 0.0
            t = window[0] + (window[1] - window[0]) * frac
        idx = max(0, min(len(frames) - 1, int(round(t * 24))))
        rgba = _key_frame(frames[idx], key)
        img = remap_frame(rgba, cfg_remap)
        name = f"{anim}_{i:02d}.png"
        img.save(out_dir / name)
        entries.append({"key": f"{anim}_{i:02d}", "file": name, "tick": tick, "clipTime": round(t, 3), "clipFrame": idx + 1})
    meta = {
        "slug": slug, "anim": anim, "totalTicks": total, "loop": False, "source": "muse-video",
        "clip": delivery_for(clip_id)["file"], "clipId": clip_id,
        "clipAccount": delivery_for(clip_id).get("accountLabel"),
        "clipThread": delivery_for(clip_id).get("threadUrl"),
        "processing": {
            "fps": 24, "key": key, "keyLow": 0.12, "keyHigh": 0.34, "window": window, "anchors": anchors,
            "frameBudget": n, "anchorVideo": cal["anchorVideo"], "anchorFrame": list(rig["anchorFrame"]),
            "scale": cal["scale"], "canvas": list(rig["frame"]), "calibration": cal,
            "ref": entry["ref"], "refImage": cal.get("refImage"),
        },
        "frames": entries,
    }
    (WORK / "clips" / f"{slug}-anim" / f"anim-{anim}.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    if verbose:
        print(f"{slug:8s} {anim:14s} {len(entries):2d} video frames  (window {window[0]:.2f}-{window[1]:.2f}s, clip {clip_id})")
    return meta


def build_clip(slug: str, verbose: bool = True) -> dict:
    """Legacy explicit-anchor clip build (dragon_burst, broad_swing)."""
    cfg = CLIPS[slug]
    clip = ARCHIVE / cfg["clip"]
    work = WORK / "clips" / f"{slug}-anim"
    src_dir = work / "frames12"
    frames = extract_frames(clip, src_dir, fps=12)
    out_dir = work / "frames-out"
    out_dir.mkdir(parents=True, exist_ok=True)
    fps = 12.0
    t_start = cfg["anchors"][0][0]
    t_end = cfg["anchors"][-1][0]
    total = cfg["total"]
    selected: list[tuple[int, float, int]] = []
    last_tick = -1
    for idx, path in enumerate(frames):
        t = idx / fps
        if t < t_start - 1e-6 or t > t_end + 1e-6:
            continue
        tick = int(round(linear_map(t, cfg["anchors"])))
        tick = min(max(tick, 0), total - 1)
        if tick > last_tick:
            selected.append((idx, t, tick))
            last_tick = tick
    if selected:
        idx0, t0, _ = selected[0]
        selected[0] = (idx0, t0, 0)
    entries = []
    for n, (idx, t, tick) in enumerate(selected):
        img = key_and_remap(frames[idx], cfg)
        name = f"{cfg['anim']}_{n:02d}.png"
        img.save(out_dir / name)
        entries.append({"key": f"{cfg['anim']}_{n:02d}", "file": name, "tick": tick, "clipTime": round(t, 3),
                        "clipFrame": idx})
    meta = {
        "slug": slug, "anim": cfg["anim"], "totalTicks": total, "loop": False,
        "source": "muse-video", "clip": cfg["clip"], "clipTask": cfg["clipTask"],
        "processing": {
            "fps": fps, "key": cfg["key"], "keyLow": 0.12, "keyHigh": 0.34,
            "anchorVideo": cfg["anchorVideo"], "anchorFrame": cfg["anchorFrame"], "scale": cfg["scale"],
            "canvas": cfg["frame"], "anchors": cfg["anchors"],
        },
        "frames": entries,
    }
    (work / f"anim-{cfg['anim']}.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    if verbose:
        print(f"{slug}: {len(entries)} video-derived frames for {cfg['anim']}")
    return meta


def clear_frames_out() -> None:
    for slug in ("guan-yu", "lu-bu"):
        out_dir = WORK / "clips" / f"{slug}-anim" / "frames-out"
        if out_dir.exists():
            for old in out_dir.glob("*.png"):
                old.unlink()


def _worker_new(cid: str):
    cache: dict = {}
    cfg = CLIP_CONFIGS[cid]
    meta = build_new_clip(cid, cfg, cache, verbose=False)
    key = f"{cid}@{float(cfg.get('calibTime', 0.0)):.2f}" if cfg.get("calibTime") else cid
    cal = cache.get(key, {})
    return cid, len(meta["frames"]), ({cid: cal} if cal else {})


def _worker_legacy(slug: str):
    meta = build_clip(slug, verbose=False)
    return slug, len(meta["frames"])


def main() -> None:
    from concurrent.futures import ProcessPoolExecutor

    ap = argparse.ArgumentParser()
    ap.add_argument("--only", default=None, help="comma separated clip ids (new clips) to rebuild")
    ap.add_argument("--legacy", action="store_true", help="also rebuild the two legacy clips")
    ap.add_argument("--jobs", type=int, default=6)
    args = ap.parse_args()
    deliveries = json.loads(DELIVERIES.read_text(encoding="utf-8")) if DELIVERIES.exists() else {}
    cache_path = WORK / "clips" / "calibration.json"
    cache: dict = json.loads(cache_path.read_text(encoding="utf-8")) if cache_path.exists() else {}
    partial = args.only is not None
    if not partial:
        clear_frames_out()
    workers = max(1, args.jobs)
    with ProcessPoolExecutor(max_workers=workers) as pool:
        if args.legacy or not partial:
            for slug, n in pool.map(_worker_legacy, list(CLIPS)):
                print(f"{slug}: {n} video-derived frames (legacy clip)")
            (WORK / "clips" / "calibration-legacy.json").write_text(json.dumps(
                {s: {k: CLIPS[s][k] for k in ("anchorVideo", "scale", "key", "frame", "anchorFrame")} for s in CLIPS}, indent=2), encoding="utf-8")
        ids = args.only.split(",") if args.only else list(CLIP_CONFIGS)
        ids = [c for c in ids if c in CLIP_CONFIGS and c in deliveries]
        for cid, n, part_cache in pool.map(_worker_new, ids):
            cache.update(part_cache)
            cfg = CLIP_CONFIGS[cid]
            print(f"{cid:18s} {n:2d} frames  window/anchors={cfg.get('window', cfg.get('anchors'))}")
    cache_path.parent.mkdir(parents=True, exist_ok=True)
    cache_path.write_text(json.dumps(cache, indent=2), encoding="utf-8")
    print(f"built {len(ids)} new video clips (and legacy clips)")


if __name__ == "__main__":
    main()
