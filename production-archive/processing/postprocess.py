"""Post-processing stages applied after clip frames are keyed and calibrated.

Two stages exist:

* ``settle`` — blend the tail of an action into the idle ready pose so a
  one-shot attack sheet ends where the idle loop starts (no snap at recovery).
* ``rigWeapon`` — the documented textured-rig fallback. After three Muse
  attempts for Broad Swing failed to keep the fangtian huaji's three-pronged
  head, the body/cape motion from the first clip is kept, the malformed
  weapon pixels are separated from the body, and a single clean fangtian
  halberd cutout (from that clip's own intact first frame) is re-projected
  frame by frame with a hand-keyed transform. The failed clips and their
  review sheets stay in the archive.
"""
from __future__ import annotations

import json
import os
from pathlib import Path

import numpy as np
from scipy import ndimage


def _disk(radius: int) -> np.ndarray:
    y, x = np.ogrid[-radius:radius + 1, -radius:radius + 1]
    return (x * x + y * y) <= radius * radius


def _smoothstep(w: float) -> float:
    w = max(0.0, min(1.0, w))
    return w * w * (3 - 2 * w)


def apply_settle(frames: list[dict], cfg: dict, built: list[dict]) -> None:
    """Crossfade the last ``fromTick..toTick`` frames into a source idle frame."""
    spec = cfg.get("settle")
    if not spec:
        return
    source_key = spec.get("sourceKey", "idle")
    source_tick = float(spec.get("sourceTick", 0))
    source_cfg = next(
        (a for a in built if a["fighter"] == cfg["fighter"] and a["key"] == source_key and a.get("frames")),
        None,
    )
    if source_cfg is None:
        raise RuntimeError(f"settle source {cfg['fighter']}:{source_key} has not been built yet")
    src_frames = source_cfg["frames"]
    src = min(src_frames, key=lambda f: abs(f["tick"] - source_tick))["rgba"].astype(np.float32)
    from_tick = float(spec.get("fromTick", cfg["totalTicks"] - 8))
    to_tick = float(spec.get("toTick", cfg["totalTicks"]))
    for fr in frames:
        tick = float(fr["tick"])
        if tick < from_tick:
            continue
        w = _smoothstep((tick - from_tick) / max(1e-6, to_tick - from_tick))
        if w <= 0:
            continue
        base = fr["rgba"].astype(np.float32)
        a_src = (src[:, :, 3] / 255.0)[:, :, None] * w
        a_base = (base[:, :, 3] / 255.0)[:, :, None] * (1.0 - w)
        out_a = a_src + a_base
        # premultiplied blend so transparent edges do not pick up black fringes
        rgb = (src[:, :, :3] * a_src + base[:, :, :3] * a_base) / np.maximum(out_a, 1e-6)
        out = np.zeros_like(fr["rgba"])
        out[:, :, :3] = np.clip(rgb, 0, 255).astype(np.uint8)
        out[:, :, 3] = np.clip(out_a[:, :, 0] * 255.0, 0, 255).astype(np.uint8)
        fr["rgba"] = out


def _body_keep(arr: np.ndarray, tick: int, spec: dict) -> np.ndarray:
    """Body/cape/plume mask after dropping thin or detached weapon geometry."""
    alpha = arr[:, :, 3]
    mask = alpha > 24
    big_from = int(spec.get("openRadiusFromTick", 72))
    radius = int(spec.get("openRadiusLarge", 6)) if tick >= big_from else int(spec.get("openRadius", 4))
    opened = ndimage.binary_opening(mask, structure=_disk(radius))
    lab, n = ndimage.label(opened)
    if n == 0:
        return np.zeros_like(mask)
    sizes = ndimage.sum(opened, lab, range(1, n + 1))
    main = 1 + int(np.argmax(sizes))
    keep = ndimage.binary_dilation(lab == main, structure=_disk(3))
    # r=6 removes the thin pheasant plumes along with weapon parts. Re-add the
    # protected head/plume region from the source pixels (this region never
    # contains the old blade in the recovery frames). When configured, a second
    # rectangle handles the slightly earlier frames whose blade is still in
    # front of the body.
    # These regions are only re-added on frames using the large opening radius
    # (recovery frames, where the old blade is no longer in the plume region);
    # on wind-up/contact frames they would restore the old malformed weapon
    # head and keep it out of the rig-weapon extraction.
    if tick >= big_from:
        for item in spec.get("protectRects", []):
            rect = item["rect"] if isinstance(item, dict) else item
            if isinstance(item, dict):
                if tick < int(item.get("fromTick", -1)) or tick > int(item.get("toTick", 10**9)):
                    continue
            x0, y0, x1, y1 = [int(v) for v in rect]
            keep[y0:y1, x0:x1] |= mask[y0:y1, x0:x1]
    # Explicit hand-keyed erasers for old weapon pieces that survive the
    # opening because they touch armour/hair. Rects are in canonical canvas
    # pixels and cover only the residue region, never the character's pose.
    for item in spec.get("eraseRects", []):
        if tick < int(item.get("fromTick", -1)) or tick > int(item.get("toTick", 10**9)):
            continue
        x0, y0, x1, y1 = [int(v) for v in item["rect"]]
        keep[y0:y1, x0:x1] = False
    return keep


def _repair_weapon_gap(weapon: np.ndarray, max_gap: int = 90) -> None:
    """Bridge the grip occlusion in a rig weapon cutout.

    The clean halberd is extracted from the source's first frame, where the
    fighter's hand covers a section of the shaft; that leaves a transparent gap
    between the head/upper shaft and the lower shaft. When the rig re-projects
    the weapon at a different grip, the gap becomes visible. Fill transparent
    rows only within the narrow lower-shaft column band, interpolating between
    the opaque pixels above and below the gap so the silhouette is continuous.
    """
    alpha = weapon[:, :, 3]
    ys, xs = np.where(alpha > 24)
    if len(ys) == 0:
        return
    y_bottom = int(ys.max())
    lower = (ys > y_bottom - 110) & (ys < y_bottom - 8)
    if not lower.any():
        return
    x_mid = int(np.median(xs[lower]))
    x0, x1 = max(0, x_mid - 10), min(weapon.shape[1] - 1, x_mid + 10)
    for x in range(x0, x1 + 1):
        col = alpha[:, x] > 24
        rows = np.where(col)[0]
        if len(rows) < 2:
            continue
        for a, b in zip(rows[:-1], rows[1:]):
            gap = int(b - a - 1)
            if gap <= 0 or gap > max_gap:
                continue
            top = weapon[a, x].astype(np.float32)
            bot = weapon[b, x].astype(np.float32)
            for k in range(1, gap + 1):
                f = k / (gap + 1)
                weapon[a + k, x] = np.clip(top * (1 - f) + bot * f, 0, 255).astype(np.uint8)


def _tick_transform(spec: dict, tick: int) -> tuple[float, float, float]:
    pts = spec["keyframes"]
    if tick <= pts[0][0]:
        return float(pts[0][1]), float(pts[0][2]), float(pts[0][3])
    for i in range(len(pts) - 1):
        t0, x0, y0, a0 = pts[i]
        t1, x1, y1, a1 = pts[i + 1]
        if tick <= t1:
            f = (tick - t0) / (t1 - t0)
            return x0 + (x1 - x0) * f, y0 + (y1 - y0) * f, a0 + (a1 - a0) * f
    return float(pts[-1][1]), float(pts[-1][2]), float(pts[-1][3])


def _affine_weapon(weapon: np.ndarray, anchor: tuple[float, float], grip: tuple[float, float], angle_deg: float) -> np.ndarray:
    """Inverse-mapped rotation of the halberd around its grip notch."""
    h, w = weapon.shape[:2]
    theta = np.deg2rad(angle_deg)
    c, s = np.cos(theta), np.sin(theta)
    gx, gy = grip
    ax, ay = anchor
    ys, xs = np.mgrid[0:h, 0:w].astype(np.float32)
    vx = xs - gx
    vy = ys - gy
    sx = c * vx + s * vy + ax
    sy = -s * vx + c * vy + ay
    out = np.zeros_like(weapon)
    valid = (sx >= 0) & (sx <= w - 1) & (sy >= 0) & (sy <= h - 1)
    if not valid.any():
        return out
    # sample premultiplied channels bilinearly for clean edges
    src = weapon.astype(np.float32)
    prem = src.copy()
    prem[:, :, :3] *= prem[:, :, 3:4] / 255.0
    coords = [sy[valid], sx[valid]]
    for ch in range(4):
        sampled = ndimage.map_coordinates(prem[:, :, ch], coords, order=1, mode="constant", cval=0.0)
        out[:, :, ch][valid] = np.clip(sampled, 0, 255)
    a = out[:, :, 3:4]
    with np.errstate(divide="ignore", invalid="ignore"):
        rgb = np.where(a > 0, out[:, :, :3] * (255.0 / np.maximum(a, 1e-6)), 0)
    out[:, :, :3] = np.clip(rgb, 0, 255).astype(np.uint8)
    return out


def _over(dst: np.ndarray, src: np.ndarray) -> np.ndarray:
    """Premultiplied RGBA 'source over' composite."""
    sa = src[:, :, 3:4].astype(np.float32) / 255.0
    da = dst[:, :, 3:4].astype(np.float32) / 255.0
    oa = sa + da * (1.0 - sa)
    srgb = src[:, :, :3].astype(np.float32) * sa
    drgb = dst[:, :, :3].astype(np.float32) * da
    rgb = (srgb + drgb * (1.0 - sa)) / np.maximum(oa, 1e-6)
    out = np.zeros_like(dst)
    out[:, :, :3] = np.clip(rgb, 0, 255).astype(np.uint8)
    out[:, :, 3] = np.clip(oa[:, :, 0] * 255.0, 0, 255).astype(np.uint8)
    return out


def apply_rig_weapon(frames: list[dict], cfg: dict, processing_dir: Path) -> bool:
    """Apply the fangtian-halberd rig fallback to a weapon-mismatched clip."""
    rel = cfg.get("rigWeapon")
    if not rel:
        return False
    spec = json.loads((processing_dir / rel).read_text(encoding="utf8"))
    weapon_tick = int(spec.get("weaponSourceTick", 0))
    base = min(frames, key=lambda f: abs(f["tick"] - weapon_tick))
    arr0 = base["rgba"]
    keep0 = _body_keep(arr0, weapon_tick, spec)
    wm = (arr0[:, :, 3] > 24) & (~keep0)
    x0, x1 = [int(v) for v in spec.get("weaponMaskX", [188, 300])]
    wm[:, :x0] = False
    wm[:, x1:] = False
    lab, n = ndimage.label(wm)
    sizes = ndimage.sum(wm, lab, range(1, n + 1)) if n else []
    keepw = np.zeros_like(wm)
    min_px = int(spec.get("weaponMinComponentPixels", 40))
    for i, s in enumerate(sizes, 1):
        if s >= min_px:
            keepw |= (lab == i)
    weapon = np.zeros_like(arr0)
    weapon[keepw] = arr0[keepw]
    if spec.get("repairShaftGap", True):
        _repair_weapon_gap(weapon)
    if os.environ.get("RIG_DEBUG_BODY_DIR"):
        from PIL import Image

        Path(os.environ["RIG_DEBUG_BODY_DIR"]).mkdir(parents=True, exist_ok=True)
        Image.fromarray(weapon).save(Path(os.environ["RIG_DEBUG_BODY_DIR"]) / "weapon-cutout.png")
    anchor = tuple(float(v) for v in spec["anchor"])
    for fr in frames:
        keep = _body_keep(fr["rgba"], int(fr["tick"]), spec)
        body = fr["rgba"].copy()
        body[~keep, 3] = 0
        if spec.get("mirrorBody"):
            # The source performance faces the opposite way from the boss base
            # facing (e.g. Broad Swing was generated facing right). Mirror only
            # the body/cape/plume layer about the canvas centre so the fighter
            # visually faces his opponent; the hand-keyed weapon layer beneath
            # keeps its original coordinates and still sweeps toward the target.
            body = np.ascontiguousarray(body[:, ::-1, :])
        for item in spec.get("erasePolylinesMirrored", []):
            tick = int(fr["tick"])
            if tick < int(item.get("fromTick", -1)) or tick > int(item.get("toTick", 10**9)):
                continue
            from PIL import Image, ImageDraw

            line_mask = Image.new("L", (body.shape[1], body.shape[0]), 0)
            ImageDraw.Draw(line_mask).line(
                [tuple(p) for p in item["points"]], fill=255, width=int(item.get("width", 12)), joint="curve"
            )
            knock = np.asarray(line_mask) > 0
            body[knock, 3] = 0
        debug_dir = os.environ.get("RIG_DEBUG_BODY_DIR")
        if debug_dir:
            from PIL import Image

            debug_path = Path(debug_dir)
            debug_path.mkdir(parents=True, exist_ok=True)
            Image.fromarray(body).save(debug_path / f"tick-{int(fr['tick']):03d}.png")
        gx, gy, ang = _tick_transform(spec, int(fr["tick"]))
        layer = _affine_weapon(weapon, anchor, (gx, gy), ang)
        fr["rgba"] = _over(body, layer)
    return True
