"""Build fast timestamped keyed contact sheets for raw clips.

Usage:
    python production-archive/processing/review_clips.py [--only id1,id2] [--fps 3]

Outputs:
    production-archive/work/clip-review/<clipId>.jpg
    production-archive/work/clip-review/<clipId>.json
"""
from __future__ import annotations

import argparse
import json
import math
import shutil
import subprocess
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image, ImageDraw

from assetlib import chroma_key, rgba_bbox

ROOT = Path(__file__).resolve().parents[2]
CLIPS = ROOT / "production-archive" / "clips" / "raw" / "muse"
OUT = ROOT / "production-archive" / "work" / "clip-review"

KEY_OF = {"gy": "magenta", "lb": "green"}


def review_clip(path: Path, key: str, target_fps: float, size: int = 480) -> dict:
    gen = imageio_ffmpeg.read_frames(str(path), pix_fmt="rgb24")
    meta = next(gen)
    gen.close()
    w, h = meta["size"]
    fps = float(meta["fps"])
    tmp = OUT / f"_tmp-{path.stem}"
    if tmp.exists():
        shutil.rmtree(tmp)
    tmp.mkdir(parents=True, exist_ok=True)
    ff = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run(
        [ff, "-hide_banner", "-loglevel", "error", "-nostdin", "-y", "-i", str(path),
         "-vf", f"fps={target_fps},scale={size}:{size}:flags=lanczos", str(tmp / "f-%03d.png")],
        check=True,
    )
    frames = sorted(tmp.glob("f-*.png"))
    thumbs = []
    stats = []
    cols = 4
    rows = max(1, math.ceil(len(frames) / cols))
    sheet = Image.new("RGB", (cols * 300, rows * 322), (18, 20, 24))
    draw = ImageDraw.Draw(sheet)
    for i, f in enumerate(frames):
        rgb = np.asarray(Image.open(f).convert("RGB"), dtype=np.float32) / 255.0
        rgba = chroma_key(rgb, key, lo=0.075, hi=0.36)
        t = i / target_fps
        stats.append({"t": round(t, 3), "bbox": list(rgba_bbox(rgba, 16) or [])})
        thumb = Image.fromarray(rgba, "RGBA").resize((300, 300), Image.LANCZOS)
        bg = Image.new("RGB", (300, 300), (30, 33, 38))
        bg.paste(thumb, (0, 0), thumb)
        x, y = (i % cols) * 300, (i // cols) * 322
        sheet.paste(bg, (x, y))
        draw.text((x + 6, y + 303), f"{t:.2f}s", fill=(240, 232, 214))
    OUT.mkdir(parents=True, exist_ok=True)
    sheet.save(OUT / f"{path.stem}.jpg", quality=88)
    shutil.rmtree(tmp, ignore_errors=True)
    data = {"clip": path.stem, "width": w, "height": h, "fps": fps, "sampledFps": target_fps, "frames": stats}
    (OUT / f"{path.stem}.json").write_text(json.dumps(data), encoding="utf8")
    return data


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--only", default="")
    parser.add_argument("--fps", type=float, default=3.0)
    args = parser.parse_args()
    only = [s.strip() for s in args.only.split(",") if s.strip()]
    files = sorted(CLIPS.glob("*.mp4"))
    for path in files:
        if only and path.stem not in only:
            continue
        key = KEY_OF[path.stem.split("-")[0]]
        data = review_clip(path, key, args.fps)
        print(f"{path.stem}: sampled {len(data['frames'])} frames, fps={data['fps']}", flush=True)


if __name__ == "__main__":
    main()
