"""Debug helper: crop a master/cutout with a labelled coordinate grid."""
from __future__ import annotations

import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
OUT = ROOT / "production-archive" / "work" / "grid"
OUT.mkdir(parents=True, exist_ok=True)


def grid_crop(src: str, x0: int, y0: int, x1: int, y1: int, name: str, scale: float = 1.0, step: int = 50):
    img = Image.open(src).convert("RGBA")
    crop = img.crop((x0, y0, x1, y1))
    bg = Image.new("RGBA", crop.size, (40, 42, 48, 255))
    # checkerboard so cutouts read clearly
    draw_bg = ImageDraw.Draw(bg)
    for yy in range(0, crop.height, 24):
        for xx in range(0, crop.width, 24):
            if (xx // 24 + yy // 24) % 2 == 0:
                draw_bg.rectangle([xx, yy, xx + 23, yy + 23], fill=(58, 60, 68, 255))
    bg.alpha_composite(crop)
    w, h = int(bg.width * scale), int(bg.height * scale)
    bg = bg.resize((w, h), Image.LANCZOS)
    d = ImageDraw.Draw(bg)
    gx = (x0 // step) * step
    while gx <= x1:
        px = (gx - x0) * scale
        if 0 <= px < w:
            d.line([(px, 0), (px, h)], fill=(255, 220, 0, 70), width=1)
            d.text((px + 2, 2), str(gx), fill=(255, 235, 120, 255))
        gx += step
    gy = (y0 // step) * step
    while gy <= y1:
        py = (gy - y0) * scale
        if 0 <= py < h:
            d.line([(0, py), (w, py)], fill=(255, 220, 0, 70), width=1)
            d.text((2, py + 2), str(gy), fill=(255, 235, 120, 255))
        gy += step
    out = OUT / name
    bg.convert("RGB").save(out)
    print(out)


if __name__ == "__main__":
    masters = ROOT / "production-archive" / "masters"
    jobs = {
        "guan-yu": (masters / "guan-yu-master.png", (170, 0, 870, 800), (170, 700, 870, 1536)),
        "lu-bu": (masters / "lu-bu-master.png", (40, 0, 1024, 800), (40, 700, 1024, 1536)),
    }
    which = sys.argv[1] if len(sys.argv) > 1 else "all"
    for slug, (src, upper, lower) in jobs.items():
        if which in ("all", slug):
            grid_crop(str(src), *upper, f"{slug}-upper.png", 1.0)
            grid_crop(str(src), *lower, f"{slug}-lower.png", 1.0)
