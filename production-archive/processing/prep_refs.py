"""Prepare cutouts, video reference plates, graded arena and a cast check.

Usage (from repo root, with the game-tools venv Python):
    python production-archive/processing/prep_refs.py
Outputs go to production-archive/work/refs and public/assets/arena.
"""
from __future__ import annotations

from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter

from assetlib import (
    KEY_RGB8,
    checker_preview,
    chroma_key,
    cut_border_noise,
    load_rgb,
    save_rgba,
    sha256_file,
    trim_rgba,
    write_json,
)

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
MASTERS = ARCHIVE / "masters"
WORK = ARCHIVE / "work"
REFS = WORK / "refs"
PUBLIC = ROOT / "public"

FIGHTERS = {
    "guan-yu": {"key": "magenta", "master": "guan-yu-master.png"},
    "lu-bu": {"key": "green", "master": "lu-bu-master.png"},
}


def make_reference_plate(cutout: np.ndarray, key: str, size: int = 1024) -> tuple[np.ndarray, dict]:
    """Place a full-body cutout on a flat key background with generous margin."""
    h, w = cutout.shape[:2]
    target_h = int(size * 0.80)
    target_w = int(size * 0.72)
    scale = min(target_h / h, target_w / w)
    nw, nh = round(w * scale), round(h * scale)
    resized = np.asarray(Image.fromarray(cutout, "RGBA").resize((nw, nh), Image.LANCZOS))
    plate = np.empty((size, size, 3), dtype=np.uint8)
    plate[:] = KEY_RGB8[key]
    x = (size - nw) // 2
    y = size - 70 - nh  # 70 px foot clearance at the bottom
    a = resized[..., 3:4].astype(np.float32) / 255.0
    plate[y:y + nh, x:x + nw] = (
        resized[..., :3].astype(np.float32) * a + plate[y:y + nh, x:x + nw].astype(np.float32) * (1 - a)
    ).round().astype(np.uint8)
    geom = {
        "plateSize": [size, size],
        "subjectBox": [x, y, nw, nh],
        "subjectHeightFraction": nh / size,
        "footAnchor": [x + nw / 2, y + nh],
        "scaleFromCutout": scale,
    }
    return plate, geom


def grade_arena() -> None:
    master_path = MASTERS / "clearing-background-master.png"
    src = Image.open(master_path).convert("RGB")
    w, h = src.size
    # Crop to exact 16:9 (master is 1672x941, crop two rows).
    target_ratio = 16 / 9
    if abs(w / h - target_ratio) > 1e-4:
        new_h = round(w / target_ratio)
        top = (h - new_h) // 2
        src = src.crop((0, top, w, top + new_h))
    out_dir = PUBLIC / "assets" / "arena"
    out_dir.mkdir(parents=True, exist_ok=True)
    meta = []
    for width, height, name, quality in [
        (1280, 720, "clearing-1280.webp", 87),
        (1920, 1080, "clearing-1920.webp", 85),
    ]:
        img = src.resize((width, height), Image.LANCZOS)
        # Subtle cinematic vignette baked into the arena (keeps HUD legible
        # without a heavy overlay).
        arr = np.asarray(img, dtype=np.float32) / 255.0
        yy, xx = np.mgrid[0:height, 0:width].astype(np.float32)
        nx = (xx / (width - 1) - 0.5) * 2
        ny = (yy / (height - 1) - 0.5) * 2
        r = np.sqrt(nx * nx * 0.75 + ny * ny * 0.75)
        vig = 1.0 - 0.24 * np.clip((r - 0.45) / 0.75, 0, 1) ** 1.6
        # Slight warm contrast lift.
        arr = np.clip((arr - 0.5) * 1.04 + 0.5, 0, 1)
        arr *= vig[..., None]
        out = Image.fromarray(np.round(arr * 255).astype(np.uint8), "RGB")
        out.save(out_dir / name, "WEBP", quality=quality, method=6)
        meta.append({"file": f"public/assets/arena/{name}", "size": [width, height], "bytes": (out_dir / name).stat().st_size})
    write_json(ARCHIVE / "work" / "arena.json", {"source": "masters/clearing-background-master.png", "sourceSha256": sha256_file(master_path), "variants": meta})


def main() -> None:
    REFS.mkdir(parents=True, exist_ok=True)
    summary = {}
    cutouts = {}
    for slug, cfg in FIGHTERS.items():
        master_path = MASTERS / cfg["master"]
        rgb = load_rgb(master_path)
        rgba = chroma_key(rgb, cfg["key"], lo=0.075, hi=0.36, despill=0.85, min_component=24)
        rgba = cut_border_noise(rgba, margin=2)
        rgba = trim_rgba(rgba, pad=6)
        cutouts[slug] = rgba
        save_rgba(rgba, REFS / f"{slug}-cutout.png")
        checker_preview(rgba).save(REFS / f"{slug}-cutout-check.png")
        plate, geom = make_reference_plate(rgba, cfg["key"])
        Image.fromarray(plate, "RGB").save(REFS / f"{slug}-ref.png")
        summary[slug] = {
            "master": cfg["master"],
            "key": cfg["key"],
            "cutoutSize": list(rgba.shape[1::-1]),
            "plateGeometry": geom,
        }
    grade_arena()
    # Cast check at game scale on the graded arena (both fighters together).
    arena = Image.open(PUBLIC / "assets" / "arena" / "clearing-1280.webp").convert("RGBA")
    cast = arena.copy()
    placements = [
        ("guan-yu", 365, 612, 372),
        ("lu-bu", 915, 620, 424),
    ]
    for slug, fx, fy, target_h in placements:
        cut = Image.fromarray(cutouts[slug], "RGBA")
        scale = target_h / cut.height
        cut = cut.resize((round(cut.width * scale), target_h), Image.LANCZOS)
        cast.alpha_composite(cut, (fx - cut.width // 2, fy - cut.height))
    cast.convert("RGB").save(WORK / "cast-check-1280.png")
    write_json(WORK / "refs" / "refs.json", summary)
    print("prepared references:", {k: v["plateGeometry"]["subjectBox"] for k, v in summary.items()})


if __name__ == "__main__":
    main()
