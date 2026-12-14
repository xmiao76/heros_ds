"""Prepare square, padded reference images for image-to-video generation.

Inputs:  production-archive/masters/{guan-yu-master,lu-bu-master}.png
Outputs: production-archive/work/refs/{guan-yu-ref,lu-bu-ref}.png  (1024x1024)
         production-archive/work/refs/{guan-yu-ref,lu-bu-ref}-cutout.png
         public/assets/arena/clearing.webp

The padding gives the video model room for weapon swings so the full body and
weapon stay inside the frame.  Run from the repository root.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image

from keyutil import alpha_bbox, clean_specks, from_image, key_rgb, to_image

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
REFS = ARCHIVE / "work" / "refs"
PUBLIC = ROOT / "public" / "assets"

SPECS = {
    "guan-yu": {"master": "guan-yu-master.png", "key": "magenta", "fill": (255, 0, 255)},
    "lu-bu": {"master": "lu-bu-master.png", "key": "green", "fill": (0, 255, 0)},
}


def build_refs() -> None:
    REFS.mkdir(parents=True, exist_ok=True)
    info = {}
    for slug, spec in SPECS.items():
        src = Image.open(ARCHIVE / "masters" / spec["master"]).convert("RGB")
        rgba = key_rgb(from_image(src), spec["key"], low=0.10, high=0.30)
        rgba = clean_specks(rgba, min_area=40)
        cut = to_image(rgba)
        cut.save(REFS / f"{slug}-ref-cutout.png")
        bbox = alpha_bbox(rgba, threshold=24)
        crop = cut.crop(bbox)
        # 1024 square with 7% vertical margin for the tallest content
        canvas = 1024
        target_h = int(canvas * 0.80)
        scale = min(target_h / crop.height, (canvas * 0.88) / crop.width)
        new_size = (round(crop.width * scale), round(crop.height * scale))
        crop = crop.resize(new_size, Image.LANCZOS)
        ref = Image.new("RGB", (canvas, canvas), spec["fill"])
        ox = (canvas - new_size[0]) // 2
        oy = (canvas - new_size[1]) // 2
        ref.paste(crop, (ox, oy), crop)
        ref.save(REFS / f"{slug}-ref.png")
        info[slug] = {"source": str(src.size), "contentBbox": bbox, "refScale": scale,
                      "pastedAt": [ox, oy], "refSize": [canvas, canvas], "key": spec["key"]}
    (REFS / "refs.json").write_text(json.dumps(info, indent=2), encoding="utf-8")
    print(json.dumps(info, indent=2))


def add_vignette(img: Image.Image) -> Image.Image:
    """Bake the subtle cinematic vignette / edge shading into the background.

    Doing this in the bitmap keeps the DOM overlay light: no full-screen CSS
    gradients are composited over the canvas every frame.
    """
    arr = np.asarray(img).astype(np.float32)
    h, w = arr.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32)
    nx = (xx / (w - 1)) * 2.0 - 1.0
    ny = (yy / (h - 1)) * 2.0 - 1.0
    r = np.sqrt((nx * 0.95) ** 2 + (ny * 0.85) ** 2)
    vig = 1.0 - 0.44 * np.clip((r - 0.60) / 0.78, 0.0, 1.0) ** 1.6
    top = 1.0 - 0.40 * np.clip((0.20 - yy / (h - 1)) / 0.20, 0.0, 1.0) ** 1.3
    bot = 1.0 - 0.42 * np.clip(((yy / (h - 1)) - 0.80) / 0.20, 0.0, 1.0) ** 1.3
    arr *= (vig * top * bot)[..., None]
    return Image.fromarray(np.clip(arr + 0.5, 0, 255).astype(np.uint8))


def build_arena() -> None:
    bg = Image.open(ARCHIVE / "masters" / "clearing-background-master.png").convert("RGB")
    out_dir = PUBLIC / "arena"
    out_dir.mkdir(parents=True, exist_ok=True)
    for w, h, name, quality in ((1280, 720, "clearing.webp", 86), (1920, 1080, "clearing@1080.webp", 84)):
        img = add_vignette(bg.resize((w, h), Image.LANCZOS))
        img.save(out_dir / name, "WEBP", quality=quality, method=6)
    print("arena written")


if __name__ == "__main__":
    build_refs()
    build_arena()
