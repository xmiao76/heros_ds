"""Chroma-key helpers used by the production pipeline.

Pixels are keyed against a flat studio backdrop (magenta for Guan Yu, green for
Lü Bu) using a channel-dominance "keyness" metric, soft alpha, colour unmixing
and a final despill pass.  All functions operate on float32 RGB in 0..255 and
return float32 RGBA in 0..255.
"""
from __future__ import annotations

import numpy as np
from PIL import Image


KEY_MAGENTA = (255.0, 0.0, 255.0)
KEY_GREEN = (0.0, 255.0, 0.0)


def keyness(rgb: np.ndarray, key: str) -> np.ndarray:
    """0 = no key colour present, 1 = pure key colour.  Works for magenta/green."""
    r, g, b = rgb[..., 0], rgb[..., 1], rgb[..., 2]
    if key == "magenta":
        return np.clip((np.minimum(r, b) - g) / 255.0, -1.0, 1.0)
    if key == "green":
        return np.clip((g - np.maximum(r, b)) / 255.0, -1.0, 1.0)
    raise ValueError(f"unsupported key {key!r}")


def despill(rgb: np.ndarray, key: str) -> np.ndarray:
    """Remove residual key colour from foreground channels (in place copy)."""
    out = rgb.copy()
    r, g, b = out[..., 0], out[..., 1], out[..., 2]
    if key == "magenta":
        excess = np.maximum(0.0, np.minimum(r, b) - g)
        out[..., 0] = r - excess
        out[..., 2] = b - excess
    elif key == "green":
        excess = np.maximum(0.0, g - np.maximum(r, b))
        out[..., 1] = g - excess
    return out


def key_rgb(rgb: np.ndarray, key: str, low: float = 0.10, high: float = 0.30,
            unmix: bool = True, despill_strength: float = 1.0,
            alpha_floor: float = 0.04, alpha_ceiling: float = 0.97) -> np.ndarray:
    """Key a float RGB array and return float RGBA (0..255)."""
    rgb = rgb.astype(np.float32)
    k = keyness(rgb, key)
    alpha = 1.0 - np.clip((k - low) / max(1e-6, high - low), 0.0, 1.0)
    alpha = np.where(alpha < alpha_floor, 0.0, alpha)
    alpha = np.where(alpha > alpha_ceiling, 1.0, alpha)

    out = rgb.copy()
    if unmix:
        # P = a*F + (1-a)*K  ->  F = (P - (1-a)*K) / a   (safe a floor)
        a = np.maximum(alpha, 0.08)[..., None]
        if key == "magenta":
            key_rgb_vec = np.array(KEY_MAGENTA, dtype=np.float32)
            removed = np.zeros(3, dtype=np.float32)
            removed[0] = removed[2] = 1.0
        else:
            key_rgb_vec = np.array(KEY_GREEN, dtype=np.float32)
            removed = np.array([0.0, 1.0, 0.0], dtype=np.float32)
        # channels touched by the key colour
        touched = removed > 0
        for c in range(3):
            if touched[c]:
                f = (rgb[..., c] - (1.0 - alpha) * key_rgb_vec[c]) / a[..., 0]
                out[..., c] = np.where(alpha > 0.0, f, rgb[..., c])
        out = np.clip(out, 0.0, 255.0)
    if despill_strength > 0:
        clean = despill(out, key)
        out = out * (1.0 - despill_strength) + clean * despill_strength
    rgba = np.empty(rgb.shape[:2] + (4,), dtype=np.float32)
    rgba[..., :3] = np.clip(out, 0.0, 255.0)
    rgba[..., 3] = alpha * 255.0
    return rgba


def to_image(rgba: np.ndarray) -> Image.Image:
    return Image.fromarray(np.clip(rgba + 0.5, 0, 255).astype(np.uint8), "RGBA")


def from_image(img: Image.Image) -> np.ndarray:
    return np.asarray(img.convert("RGB"), dtype=np.float32)


def alpha_bbox(rgba: np.ndarray, threshold: int = 24):
    ys, xs = np.where(rgba[..., 3] >= threshold)
    if len(xs) == 0:
        return None
    return int(xs.min()), int(ys.min()), int(xs.max()) + 1, int(ys.max()) + 1


def clean_specks(rgba: np.ndarray, min_area: int = 24, alpha_threshold: int = 40) -> np.ndarray:
    """Remove small isolated opaque islands (background keying noise).

    Pure numpy label-free approach: morphological opening-like filtering is too
    blunt for thin weapons, so we use connected components via a simple BFS on
    the binary mask and drop islands smaller than min_area.  Holes are not
    filled (weapons with gaps stay crisp).
    """
    h, w = rgba.shape[:2]
    mask = rgba[..., 3] >= alpha_threshold
    labels = np.zeros((h, w), dtype=np.int32)
    current = 0
    out = rgba.copy()
    keep = np.zeros((h, w), dtype=bool)
    ys, xs = np.where(mask)
    for y0, x0 in zip(ys.tolist(), xs.tolist()):
        if labels[y0, x0]:
            continue
        current += 1
        stack = [(y0, x0)]
        labels[y0, x0] = current
        pixels = []
        while stack:
            y, x = stack.pop()
            pixels.append((y, x))
            for ny, nx in ((y - 1, x), (y + 1, x), (y, x - 1), (y, x + 1)):
                if 0 <= ny < h and 0 <= nx < w and mask[ny, nx] and not labels[ny, nx]:
                    labels[ny, nx] = current
                    stack.append((ny, nx))
        if len(pixels) >= min_area:
            for y, x in pixels:
                keep[y, x] = True
    # semi-transparent fringe pixels survive only when touching a kept island
    fringe = (rgba[..., 3] > 0) & ~mask
    if keep.any():
        grown = keep.copy()
        for _ in range(2):
            nb = np.zeros_like(grown)
            nb[1:, :] |= grown[:-1, :]
            nb[:-1, :] |= grown[1:, :]
            nb[:, 1:] |= grown[:, :-1]
            nb[:, :-1] |= grown[:, 1:]
            grown = grown | (nb & fringe)
        out[~grown, 3] = 0.0
    else:
        out[..., 3] = 0.0
    return out
