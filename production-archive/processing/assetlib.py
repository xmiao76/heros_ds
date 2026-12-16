"""Shared image utilities for the Duel on Huarong Road asset pipeline.

Fresh implementation for the second build. No network or AI calls happen here;
every step is reproducible from archived masters and clips.
"""
from __future__ import annotations

import hashlib
import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage

KEY_COLORS = {
    "magenta": (1.0, 0.0, 1.0),
    "green": (0.0, 1.0, 0.0),
}
KEY_RGB8 = {
    "magenta": (255, 0, 255),
    "green": (0, 255, 0),
}


def smoothstep(edge0: float, edge1: float, x: np.ndarray) -> np.ndarray:
    t = np.clip((x - edge0) / (edge1 - edge0), 0.0, 1.0)
    return t * t * (3.0 - 2.0 * t)


def key_score(rgb: np.ndarray, key: str) -> np.ndarray:
    """Channel-dominance key score in 0..1 (1 = pure key colour)."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    if key == "magenta":
        return np.minimum(r, b) - g
    if key == "green":
        return g - np.maximum(r, b)
    raise ValueError(key)


def chroma_key(
    rgb: np.ndarray,
    key: str,
    lo: float = 0.075,
    hi: float = 0.36,
    despill: float = 0.85,
    min_component: int = 24,
) -> np.ndarray:
    """Return an RGBA uint8 array with the chroma background removed.

    rgb is float32 0..1. Key score uses channel dominance, soft alpha is a
    smoothstep, colour is unmixed from the key colour and a light despill is
    applied along the matte edge.
    """
    rgb = rgb.astype(np.float32, copy=False)
    score = key_score(rgb, key)

    # Flood-fill the background from the canvas border through key-like
    # pixels. Interior pixels that merely resemble the key colour (magenta
    # reflections, motion-blurred blade highlights, pink armour trim) are not
    # reachable from the border and therefore stay fully opaque. This keeps
    # thin weapon blades intact where a global colour threshold would punch
    # holes in them.
    candidate = score > lo
    seeds = np.zeros_like(candidate)
    seeds[0, :] = candidate[0, :]
    seeds[-1, :] = candidate[-1, :]
    seeds[:, 0] = candidate[:, 0]
    seeds[:, -1] = candidate[:, -1]
    background = ndimage.binary_propagation(seeds, mask=candidate)
    alpha_bg = 1.0 - smoothstep(lo, hi, score)
    # Enclosed patches of the pure key colour (the gap between an arm and
    # the torso, a loop of cloth, a gap in the weapon) are real holes even
    # though the border flood cannot reach them. Only near-pure key colour is
    # removed inside the subject, so pinkish specular/motion-blur highlights
    # in the weapon and armour are preserved.
    alpha_hole = 1.0 - smoothstep(0.72, 0.94, score)
    alpha = np.where(background, alpha_bg, np.minimum(1.0, alpha_hole)).astype(np.float32)

    k = np.array(KEY_COLORS[key], dtype=np.float32)
    # Unmix the key from partial-alpha edge pixels, with a floor to avoid
    # amplifying noise in fully transparent pixels (they stay transparent).
    a3 = alpha[..., None]
    fg = (rgb - (1.0 - a3) * k) / np.maximum(a3, 0.22)
    fg = np.clip(fg, 0.0, 1.0)

    # Despill along the matte edge (partial alpha plus the two-pixel rim around
    # every hole and silhouette edge, where key-coloured fringe pixels live).
    # For magenta, pink spill makes both R and B exceed G; for green, G
    # exceeds max(R, B).
    opaque_core = ndimage.binary_erosion(alpha > 0.985, iterations=2)
    edge = ~opaque_core
    if key == "magenta":
        excess = np.maximum(0.0, np.minimum(fg[..., 0], fg[..., 2]) - fg[..., 1] - 0.01)
        fg[..., 0] -= excess * despill * edge
        fg[..., 2] -= excess * despill * edge
    else:
        excess = np.maximum(0.0, fg[..., 1] - np.maximum(fg[..., 0], fg[..., 2]) - 0.01)
        fg[..., 1] -= excess * despill * edge
    fg = np.clip(fg, 0.0, 1.0)

    # Remove tiny detached speckles from compression noise, keeping legit
    # pieces (weapon tips etc.) that are near the main body.
    mask = alpha > 0.06
    labels, count = ndimage.label(mask)
    if count > 1:
        sizes = ndimage.sum(mask, labels, index=np.arange(1, count + 1))
        keep = np.zeros(count + 1, dtype=bool)
        keep[1:] = sizes >= min_component
        mask = keep[labels]
        alpha = np.where(mask, alpha, 0.0)

    # Slight extra softness on alpha only, never on opaque interior colours.
    soft = ndimage.gaussian_filter(alpha, sigma=0.5)
    alpha = np.where((alpha > 0.02) & (alpha < 0.98), soft, alpha)
    alpha = np.where(mask, alpha, 0.0)

    out = np.empty(rgb.shape[:2] + (4,), dtype=np.uint8)
    out[..., :3] = np.round(fg * 255.0).astype(np.uint8)
    out[..., 3] = np.round(np.clip(alpha, 0.0, 1.0) * 255.0).astype(np.uint8)
    return out


def load_rgb(path: Path) -> np.ndarray:
    return np.asarray(Image.open(path).convert("RGB"), dtype=np.float32) / 255.0


def rgba_bbox(alpha_or_rgba: np.ndarray, threshold: int = 8):
    a = alpha_or_rgba[..., 3] if alpha_or_rgba.ndim == 3 else alpha_or_rgba
    ys, xs = np.where(a > threshold)
    if len(xs) == 0:
        return None
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def cut_border_noise(rgba: np.ndarray, margin: int = 2) -> np.ndarray:
    """Zero out weak islands hugging the canvas border (video/key artefacts)."""
    out = rgba.copy()
    h, w = out.shape[:2]
    a = out[..., 3]
    labels, count = ndimage.label(a > 10)
    if count == 0:
        return out
    border_labels = set(labels[:margin, :].ravel()) | set(labels[-margin:, :].ravel())
    border_labels |= set(labels[:, :margin].ravel()) | set(labels[:, -margin:].ravel())
    border_labels.discard(0)
    # Only drop border-touching islands that are small (subject may touch the
    # frame edge in a tight source, which must be preserved for manual review).
    for label in border_labels:
        size = int((labels == label).sum())
        if size < 900:
            out[labels == label] = 0
    return out


def trim_rgba(rgba: np.ndarray, pad: int = 0, threshold: int = 8) -> np.ndarray:
    box = rgba_bbox(rgba, threshold)
    if box is None:
        return rgba
    x0, y0, x1, y1 = box
    x0 = max(0, x0 - pad)
    y0 = max(0, y0 - pad)
    x1 = min(rgba.shape[1], x1 + pad)
    y1 = min(rgba.shape[0], y1 + pad)
    return rgba[y0:y1, x0:x1].copy()


def save_rgba(rgba: np.ndarray, path: Path) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    Image.fromarray(rgba, "RGBA").save(path)


def resize_rgba_premultiplied(rgba: np.ndarray, size: tuple[int, int]) -> np.ndarray:
    """Resize RGBA with premultiplied alpha so transparent pixels never bleed."""
    w, h = size
    if rgba.shape[1] == w and rgba.shape[0] == h:
        return rgba.copy()
    arr = rgba.astype(np.float32) / 255.0
    a = arr[..., 3:4]
    prem = arr[..., :3] * a

    def rs(channel: np.ndarray) -> np.ndarray:
        return np.asarray(
            Image.fromarray(channel.astype(np.float32), mode="F").resize((w, h), Image.Resampling.LANCZOS),
            dtype=np.float32,
        )

    a_r = np.clip(rs(a[..., 0]), 0.0, 1.0)
    rgb_r = np.stack([rs(prem[..., c]) for c in range(3)], axis=-1)
    rgb_r = np.clip(rgb_r / np.maximum(a_r[..., None], 1e-4), 0.0, 1.0)
    out = np.zeros((h, w, 4), dtype=np.uint8)
    out[..., :3] = np.round(rgb_r * 255.0).astype(np.uint8)
    out[..., 3] = np.round(a_r * 255.0).astype(np.uint8)
    out[out[..., 3] == 0] = 0
    return out


def place_on_canvas(rgba: np.ndarray, canvas_w: int, canvas_h: int, offset_x: int, offset_y: int) -> np.ndarray:
    """Clip-paste an RGBA image onto a transparent canvas at (offset_x, offset_y)."""
    out = np.zeros((canvas_h, canvas_w, 4), dtype=np.uint8)
    h, w = rgba.shape[:2]
    dx0, dy0 = max(0, offset_x), max(0, offset_y)
    dx1, dy1 = min(canvas_w, offset_x + w), min(canvas_h, offset_y + h)
    if dx1 <= dx0 or dy1 <= dy0:
        return out
    sx0, sy0 = dx0 - offset_x, dy0 - offset_y
    out[dy0:dy1, dx0:dx1] = rgba[sy0:sy0 + (dy1 - dy0), sx0:sx0 + (dx1 - dx0)]
    return out


def checker_preview(rgba: np.ndarray, tile: int = 24, dark=(34, 38, 44), light=(56, 61, 69)) -> Image.Image:
    h, w = rgba.shape[:2]
    yy, xx = np.mgrid[0:h, 0:w]
    bg = np.where(((xx // tile + yy // tile) % 2 == 0)[..., None], np.array(dark, np.uint8), np.array(light, np.uint8))
    img = Image.fromarray(bg.astype(np.uint8), "RGB")
    fg = Image.fromarray(rgba, "RGBA")
    img.paste(fg, (0, 0), fg)
    return img


def sha256_file(path: Path) -> str:
    h = hashlib.sha256()
    with open(path, "rb") as f:
        for chunk in iter(lambda: f.read(1 << 20), b""):
            h.update(chunk)
    return h.hexdigest()


def write_json(path: Path, data) -> None:
    path.parent.mkdir(parents=True, exist_ok=True)
    path.write_text(json.dumps(data, indent=2, ensure_ascii=False), encoding="utf-8")
