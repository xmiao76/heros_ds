"""Textured-rig compositor.

Renders animation frames from the layered rig built by rig_layers.py.  A pose is
a mapping layer-name -> {dx, dy, rot, sx, sy}: translation in frame pixels,
counter-clockwise rotation in degrees about the layer pivot and scale.
"""
from __future__ import annotations

import json
import math
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
RIG = ROOT / "production-archive" / "work" / "rig"


class Rig:
    def __init__(self, slug: str):
        self.slug = slug
        self.dir = RIG / slug
        self.meta = json.loads((self.dir / "layers.json").read_text(encoding="utf-8"))
        self.width, self.height = self.meta["frame"]
        self.anchor = tuple(self.meta["anchorFrame"])
        self.layers = []
        for entry in self.meta["layers"]:
            img = Image.open(self.dir / entry["file"]).convert("RGBA")
            arr = np.asarray(img, dtype=np.float32)
            alpha = arr[..., 3:4] / 255.0
            rgb_pm = arr[..., :3] * alpha
            self.layers.append({
                "name": entry["name"],
                "bbox": entry["bbox"],
                "pivot": entry["pivot"],
                "alpha": alpha[..., 0],
                "rgb_pm": rgb_pm,
            })
        self.order = [layer["name"] for layer in self.layers]
        self.pivots = {layer["name"]: layer["pivot"] for layer in self.layers}

    def _warp(self, layer: dict, xf: dict) -> tuple[np.ndarray, np.ndarray]:
        """Return premultiplied RGB and alpha arrays for the full frame canvas."""
        W, H = self.width, self.height
        dx = float(xf.get("dx", 0.0))
        dy = float(xf.get("dy", 0.0))
        rot = math.radians(float(xf.get("rot", 0.0)))
        sx = float(xf.get("sx", 1.0))
        sy = float(xf.get("sy", 1.0))
        px, py = layer["pivot"]
        bx, by = layer["bbox"][0], layer["bbox"][1]
        c, s = math.cos(rot), math.sin(rot)
        # forward: u = R * S * (v - P) + P + d ; R = [[c, s], [-s, c]] (CCW on screen)
        # inverse: v = S^-1 * R^T * (u - P - d) + P  with R^T = [[c, -s], [s, c]]
        m00, m01 = c / sx, -s / sx
        m10, m11 = s / sy, c / sy
        tx = px - (m00 * (px + dx) + m01 * (py + dy)) - bx
        ty = py - (m10 * (px + dx) + m11 * (py + dy)) - by
        coeffs = (m00, m01, tx, m10, m11, ty)

        h, w = layer["alpha"].shape
        # premultiplied RGB and alpha transformed separately
        chans = []
        for arr in (layer["rgb_pm"][..., 0], layer["rgb_pm"][..., 1], layer["rgb_pm"][..., 2], layer["alpha"]):
            im = Image.fromarray(arr.astype(np.float32), "F")
            out = im.transform((W, H), Image.AFFINE, coeffs, resample=Image.BICUBIC)
            chans.append(np.asarray(out, dtype=np.float32))
        a = np.clip(chans[3], 0.0, 1.0)
        rgb = np.stack([np.clip(chans[0], 0, 255), np.clip(chans[1], 0, 255), np.clip(chans[2], 0, 255)], axis=-1)
        # clamp premultiplied rgb to alpha range
        rgb = np.minimum(rgb, a[..., None] * 255.0 + 0.01)
        return rgb, a

    def render(self, pose: dict[str, dict] | None = None, extra: list[dict] | None = None) -> Image.Image:
        """Composite a frame.  `extra` layers are drawn on top (e.g. blade smears)."""
        W, H = self.width, self.height
        acc_rgb = np.zeros((H, W, 3), dtype=np.float32)
        acc_a = np.zeros((H, W), dtype=np.float32)
        pose = pose or {}
        for layer in self.layers:
            # Layers missing from the pose stay in their rest position.
            xf = pose.get(layer["name"]) or {}
            rgb_pm, a = self._warp(layer, xf)
            # premultiplied "over"
            inv = 1.0 - a
            acc_rgb = rgb_pm + acc_rgb * inv[..., None]
            acc_a = a + acc_a * inv
        out_rgb = np.where(acc_a[..., None] > 1e-4, acc_rgb / np.maximum(acc_a[..., None], 1e-4), 0.0)
        rgba = np.zeros((H, W, 4), dtype=np.uint8)
        rgba[..., :3] = np.clip(out_rgb + 0.5, 0, 255).astype(np.uint8)
        rgba[..., 3] = np.clip(acc_a * 255.0 + 0.5, 0, 255).astype(np.uint8)
        img = Image.fromarray(rgba, "RGBA")
        return img

    def rest_pose(self) -> dict[str, dict]:
        return {name: {} for name in self.order}


def checker(size, cell=16, c1=(38, 40, 48), c2=(52, 54, 62)) -> Image.Image:
    w, h = size
    img = Image.new("RGB", (w, h), c1)
    px = img.load()
    for y in range(h):
        for x in range(w):
            if ((x // cell) + (y // cell)) % 2 == 0:
                px[x, y] = c2
    return img


def flatten(img: Image.Image, bg=None) -> Image.Image:
    bg = bg or checker(img.size)
    bg = bg.copy()
    bg.paste(img, (0, 0), img)
    return bg.convert("RGB")
