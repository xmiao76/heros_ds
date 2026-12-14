"""Extract frames from a generated clip and build labelled contact sheets.

Usage: clip_review.py <video.mp4> <work-dir> [--fps 10] [--cols 5] [--thumb 240]
Frames are written to <work-dir>/source-frames/frame-%04d.png (must be fresh).
"""
from __future__ import annotations

import argparse
import subprocess
from pathlib import Path

import imageio_ffmpeg
from PIL import Image, ImageDraw


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("video")
    ap.add_argument("outdir")
    ap.add_argument("--fps", type=float, default=10.0)
    ap.add_argument("--cols", type=int, default=5)
    ap.add_argument("--thumb", type=int, default=240)
    ap.add_argument("--skip", type=int, default=0, help="first frame index to include in sheets")
    args = ap.parse_args()

    out = Path(args.outdir)
    frames = out / "source-frames"
    frames.mkdir(parents=True, exist_ok=True)
    if list(frames.glob("frame-*.png")):
        raise SystemExit("source-frames already has frames; use a fresh work dir")
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run([ffmpeg, "-hide_banner", "-loglevel", "error", "-nostdin", "-i", args.video,
                    "-vf", f"fps={args.fps}", str(frames / "frame-%04d.png")], check=True)
    files = sorted(frames.glob("frame-*.png"))
    print(f"extracted {len(files)} frames at {args.fps} fps")
    if not files:
        return
    first = Image.open(files[0])
    w, h = first.size
    tw = args.thumb
    th = round(tw * h / w)
    per_sheet = 20
    for sheet_idx in range(0, len(files), per_sheet):
        chunk = files[sheet_idx:sheet_idx + per_sheet]
        rows = (len(chunk) + args.cols - 1) // args.cols
        sheet = Image.new("RGB", (args.cols * tw, rows * (th + 20)), (24, 24, 28))
        d = ImageDraw.Draw(sheet)
        for i, f in enumerate(chunk):
            img = Image.open(f).convert("RGB").resize((tw, th), Image.LANCZOS)
            x, y = (i % args.cols) * tw, (i // args.cols) * (th + 20)
            sheet.paste(img, (x, y))
            idx = sheet_idx + i
            d.text((x + 4, y + th + 4), f"{idx:02d}  t={idx / args.fps:.2f}s", fill=(255, 235, 120))
        path = out / f"contact-sheet-{sheet_idx // per_sheet + 1}.png"
        sheet.save(path)
        print(path, sheet.size)


if __name__ == "__main__":
    main()
