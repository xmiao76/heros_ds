"""Build playable animation assets from the textured rigs and Muse video frames.

Outputs
  public/assets/fighters/<atlas>.webp / <atlas>.json   transparent WebP sprite atlases (Phaser atlas JSON)
  src/game/generated/animations.json                   timing, pivots, events, frame -> atlas map
  production-archive/reference-sheets/<slug>/*.png     labelled reference sheets per animation
"""
from __future__ import annotations

import json
import math
import shutil
import time
from pathlib import Path

from PIL import Image, ImageDraw

from rig_animations import CHARACTERS, AnimDef, orient_pose
from rig_render import Rig, checker

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
WORK = ARCHIVE / "work"
PUBLIC = ROOT / "public" / "assets" / "fighters"
GENERATED = ROOT / "src" / "game" / "generated"
REFSHEETS = ARCHIVE / "reference-sheets"

ATLAS_PREFIX = {"guan-yu": "gy", "lu-bu": "lb"}
MS_PER_TICK = 1000.0 / 60.0


def load_video_anim(slug: str, anim: str) -> dict | None:
    path = WORK / "clips" / f"{slug}-anim" / f"anim-{anim}.json"
    if not path.exists():
        return None
    return json.loads(path.read_text(encoding="utf-8"))


def make_reference_sheet(slug: str, anim_name: str, frames: list[tuple[str, Image.Image, dict]], frame_size, out_path: Path,
                         bg_checker: Image.Image):
    fw, fh = frame_size
    n = len(frames)
    cols = min(6, n)
    rows = math.ceil(n / cols)
    thumb_w = 290 if fw <= 600 else 300
    scale = thumb_w / fw
    thumb_h = round(fh * scale)
    label_h = 22
    sheet = Image.new("RGB", (cols * thumb_w, rows * (thumb_h + label_h)), (22, 24, 28))
    d = ImageDraw.Draw(sheet)
    for i, (key, img, info) in enumerate(frames):
        x, y = (i % cols) * thumb_w, (i // cols) * (thumb_h + label_h)
        bg = bg_checker.resize((thumb_w, thumb_h), Image.BILINEAR).copy()
        thumb = img.resize((thumb_w, thumb_h), Image.LANCZOS)
        bg.paste(thumb, (0, 0), thumb)
        sheet.paste(bg, (x, y))
        tick = info.get("tick", 0)
        dur = info.get("ticks", 0)
        d.text((x + 5, y + thumb_h + 4), f"{i:02d} {key}  tick {tick} (+{dur})", fill=(238, 224, 170))
    out_path.parent.mkdir(parents=True, exist_ok=True)
    sheet.save(out_path)


def main():
    t0 = time.time()
    PUBLIC.mkdir(parents=True, exist_ok=True)
    GENERATED.mkdir(parents=True, exist_ok=True)
    frames_root = WORK / "frames"
    manifest = {}

    for slug, char in CHARACTERS.items():
        rig = Rig(slug)
        fw, fh = rig.width, rig.height
        prefix = ATLAS_PREFIX[slug]
        atlas_max = 4092
        cols = atlas_max // fw
        rows = atlas_max // fh
        per_page = cols * rows
        frames_dir = frames_root / slug
        if frames_dir.exists():
            shutil.rmtree(frames_dir)
        frames_dir.mkdir(parents=True)
        bg_checker = checker((fw, fh), cell=20)

        all_frames: list[tuple[str, Image.Image, Path]] = []
        anim_meta = {}

        for anim in char["anims"]:
            video = load_video_anim(slug, anim.name)
            frame_records = []  # (key, tick, ticks, image)
            source = "rig"
            if video and video.get("anim") == anim.name and video.get("totalTicks") == anim.total:
                source = "muse-video"
                src_dir = WORK / "clips" / f"{slug}-anim" / "frames-out"
                vframes = video["frames"]
                for i, vf in enumerate(vframes):
                    img = Image.open(src_dir / vf["file"]).convert("RGBA")
                    assert img.size == (fw, fh), (img.size, (fw, fh))
                    tick = vf["tick"]
                    next_tick = vframes[i + 1]["tick"] if i + 1 < len(vframes) else anim.total
                    frame_records.append((vf["key"], tick, next_tick - tick, img))
            else:
                # Rig-rendered animation (also used for events when the table drives a video anim)
                for i, tick in enumerate(anim.frames):
                    next_tick = anim.frames[i + 1] if i + 1 < len(anim.frames) else anim.total
                    img = rig.render(orient_pose(slug, anim.pose(float(tick))))
                    frame_records.append((f"{anim.name}_{i:02d}", tick, next_tick - tick, img))

            # copy processed frames into the frame store and reference sheets
            sheet_frames = []
            for key, tick, dur, img in frame_records:
                out = frames_dir / f"{key}.png"
                img.save(out)
                all_frames.append((key, img, out))
                sheet_frames.append((key, img, {"tick": tick, "ticks": dur}))
            make_reference_sheet(slug, anim.name, sheet_frames, (fw, fh), REFSHEETS / slug / f"{anim.name}.png", bg_checker)

            # events (tick -> frame index)
            events = []
            for ev_name, ev_tick in anim.events:
                fi = 0
                for i, (_, tick, _, _) in enumerate(frame_records):
                    if tick <= ev_tick:
                        fi = i
                events.append({"name": ev_name, "tick": ev_tick, "frame": fi, "ms": round(ev_tick * MS_PER_TICK)})
            anim_meta[anim.name] = {
                "loop": anim.loop,
                "totalTicks": anim.total,
                "source": source,
                "frames": [{"key": key, "tick": tick, "ticks": dur} for key, tick, dur, _ in frame_records],
                "events": events,
            }
            print(f"  {slug:8s} {anim.name:14s} {len(frame_records):2d} frames  {anim.total:3d} ticks  ({source})")

        # ---- pack atlas pages ----
        pages = [all_frames[i:i + per_page] for i in range(0, len(all_frames), per_page)]
        atlases = []
        frame_atlas = {}
        for p, page in enumerate(pages):
            key = f"{prefix}-{p}"
            page_cols = min(cols, len(page))
            page_rows = math.ceil(len(page) / page_cols)
            W, H = page_cols * fw, page_rows * fh
            atlas_img = Image.new("RGBA", (W, H), (0, 0, 0, 0))
            atlas_frames = {}
            for i, (fkey, img, _) in enumerate(page):
                x, y = (i % page_cols) * fw, (i // page_cols) * fh
                atlas_img.paste(img, (x, y))
                atlas_frames[fkey] = {
                    "frame": {"x": x, "y": y, "w": fw, "h": fh},
                    "rotated": False, "trimmed": False,
                    "spriteSourceSize": {"x": 0, "y": 0, "w": fw, "h": fh},
                    "sourceSize": {"w": fw, "h": fh},
                }
                frame_atlas[fkey] = key
            webp_path = PUBLIC / f"{key}.webp"
            atlas_img.save(webp_path, "WEBP", quality=82, method=4, exact=False)
            # Phaser atlas JSON (frames + named animations for this page)
            page_anims = []
            for aname, ameta in anim_meta.items():
                fkeys = [f["key"] for f in ameta["frames"] if f["key"] in atlas_frames]
                if fkeys:
                    page_anims.append({
                        "key": aname, "type": "frame", "frameRate": 60, "repeat": -1 if ameta["loop"] else 0,
                        "frames": [{"frame": f["key"], "duration": round(f["ticks"] * MS_PER_TICK)} for f in ameta["frames"] if f["key"] in atlas_frames],
                    })
            atlas_json = {
                "frames": atlas_frames,
                "animations": page_anims,
                "meta": {"app": "duel-on-huarong-road asset pipeline", "version": "1.0", "image": f"{key}.webp",
                         "format": "RGBA8888", "size": {"w": W, "h": H}, "scale": "1"},
            }
            (PUBLIC / f"{key}.json").write_text(json.dumps(atlas_json, separators=(",", ":")), encoding="utf-8")
            atlases.append({"key": key, "image": f"assets/fighters/{key}.webp", "json": f"assets/fighters/{key}.json"})
            print(f"  atlas {key}: {len(page)} frames {W}x{H}, webp {webp_path.stat().st_size // 1024} KB")

        manifest[char["key"]] = {
            "slug": slug,
            "frame": [fw, fh],
            "anchor": [rig.anchor[0], rig.anchor[1]],
            "atlases": atlases,
            "frameAtlas": frame_atlas,
            "animations": anim_meta,
        }

    (GENERATED / "animations.json").write_text(json.dumps(manifest, indent=1), encoding="utf-8")
    print(f"built {sum(len(c['anims']) for c in CHARACTERS.values())} animations in {time.time() - t0:.1f}s")


if __name__ == "__main__":
    main()
