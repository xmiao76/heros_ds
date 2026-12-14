"""Textured-rig layer extraction from the accepted master images.

Each master cutout is split into hand-authored polygons (master 1024x1536 space)
and scaled into a fixed animation frame canvas.  Areas where a foreground layer
(arms, weapon) normally covers a body layer are inpainted in the body layer so
that rotating the foreground layer never reveals a ghost copy.
"""
from __future__ import annotations

import json
from pathlib import Path

import numpy as np
from PIL import Image, ImageDraw, ImageFilter
from scipy import ndimage

from keyutil import from_image, key_rgb, clean_specks, to_image

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
WORK = ARCHIVE / "work"
REFS = WORK / "refs"
RIG = WORK / "rig"
MASTERS = ARCHIVE / "masters"

# ---------------------------------------------------------------------------
# Geometry (master coordinates, 1024 x 1536)
# ---------------------------------------------------------------------------

GUAN_YU = {
    "scale": 0.27,
    "frame": (580, 520),
    "anchorMaster": (515, 1512),
    "anchorFrame": (290, 475),
    "key": "magenta",
    "pivotMaster": {
        "cape": (430, 600),
        "leg_back": (500, 1035),
        "leg_front": (520, 1035),
        "torso": (515, 1035),
        "head": (500, 505),
        "weapon_arms": (535, 620),
    },
    "layers": [
        {
            "name": "cape",
            "polygons": [[(158, 528), (330, 468), (338, 640), (302, 900), (322, 1100), (384, 1330),
                          (330, 1372), (176, 1322), (158, 1000), (162, 700)]],
        },
        {
            "name": "leg_back",
            "polygons": [[(150, 1024), (512, 1024), (512, 1536), (150, 1536)]],
            "remove": "remove_body_weapon",
        },
        {
            "name": "leg_front",
            "polygons": [[(436, 1024), (840, 1024), (840, 1536), (436, 1536)]],
            "remove": "remove_body_weapon",
        },
        {
            "name": "torso",
            "polygons": [[(270, 446), (690, 446), (765, 580), (745, 760), (705, 920), (780, 1124),
                          (246, 1134), (224, 900), (255, 720), (242, 556)]],
            "remove": "remove_guan_yu_arms",
        },
        {
            "name": "head",
            "polygons": [[(338, 396), (366, 256), (458, 250), (592, 250), (608, 440), (592, 622),
                          (546, 682), (458, 664), (424, 562), (378, 506)]],
        },
        {
            "name": "weapon_arms",
            "polygons": [
                # guandao blade + shaft + pommel
                [(688, 0), (858, 0), (858, 352), (792, 432), (728, 700), (694, 870), (630, 1232),
                 (582, 1508), (488, 1508), (504, 1372), (548, 1150), (590, 868), (624, 752),
                 (654, 612), (684, 500), (712, 400), (686, 326)],
                # upper arm, sleeve and hand on the shaft
                [(584, 548), (646, 480), (752, 466), (792, 556), (780, 648), (722, 674), (642, 648),
                 (586, 612)],
                # lower arm, bracer and hand on the shaft
                [(404, 664), (520, 636), (650, 642), (724, 692), (748, 788), (684, 844), (560, 828),
                 (416, 778)],
            ],
        },
    ],
}

GUAN_YU_REMOVE = {
    "remove_body_weapon": [
        [(688, 0), (858, 0), (858, 352), (792, 432), (728, 700), (694, 870), (630, 1232),
         (582, 1508), (488, 1508), (504, 1372), (548, 1150), (590, 868), (624, 752),
         (654, 612), (684, 500), (712, 400), (686, 326)],
    ],
    "remove_guan_yu_arms": [
        [(688, 0), (858, 0), (858, 352), (792, 432), (728, 700), (694, 870), (630, 1232), (600, 1360),
         (470, 1360), (470, 800), (560, 700), (590, 868), (624, 752), (654, 612), (684, 500),
         (712, 400), (686, 326)],
        [(580, 540), (646, 470), (760, 460), (800, 556), (790, 656), (722, 684), (640, 656),
         (580, 620)],
        [(396, 656), (520, 628), (656, 634), (734, 688), (758, 792), (686, 854), (556, 838),
         (406, 786)],
    ],
}

LU_BU = {
    "scale": 0.33,
    "frame": (660, 560),
    "anchorMaster": (458, 1483),
    "anchorFrame": (330, 522),
    "key": "green",
    "pivotMaster": {
        "cape": (650, 580),
        "leg_back": (450, 1020),
        "leg_front": (480, 1020),
        "torso": (465, 1020),
        "free_arm": (628, 604),
        "head": (465, 498),
        "weapon_arm": (365, 560),
    },
    "layers": [
        {
            "name": "cape",
            "polygons": [[(600, 528), (1024, 528), (1024, 1330), (900, 1352), (690, 1352), (628, 1250),
                          (670, 1000), (640, 800), (596, 640)]],
            "remove": "remove_lu_bu_arm_weapon",
        },
        {
            "name": "leg_back",
            "polygons": [[(180, 1016), (472, 1016), (472, 1545), (180, 1545)]],
            "remove": "remove_lu_bu_weapon",
        },
        {
            "name": "leg_front",
            "polygons": [[(424, 1016), (800, 1016), (800, 1545), (424, 1545)]],
            "remove": "remove_lu_bu_weapon",
        },
        {
            "name": "torso",
            "polygons": [[(276, 420), (676, 420), (732, 560), (700, 760), (760, 980), (744, 1160),
                          (222, 1160), (214, 960), (286, 780), (288, 560)]],
            "remove": "remove_lu_bu_arm_weapon",
        },
        {
            "name": "free_arm",
            "polygons": [[(566, 548), (700, 548), (744, 700), (730, 848), (652, 880), (580, 848),
                          (588, 700)]],
        },
        {
            "name": "head",
            "polygons": [[(270, 34), (702, 34), (702, 332), (562, 338), (556, 470), (548, 536),
                          (384, 536), (380, 470), (380, 336), (270, 332)]],
        },
        {
            "name": "weapon_arm",
            "polygons": [
                # halberd: spear tip + crescent blades + shaft + butt
                [(28, 0), (304, 0), (304, 412), (224, 436), (224, 1408), (132, 1408), (132, 436),
                 (28, 412)],
                # right arm: pauldron edge, sleeve, gauntlet and hand on the shaft
                [(66, 506), (186, 462), (330, 420), (424, 432), (440, 578), (386, 668), (292, 728),
                 (182, 720), (92, 668)],
            ],
        },
    ],
}

LU_BU_REMOVE = {
    "remove_lu_bu_weapon": [
        [(140, 0), (230, 0), (230, 1408), (132, 1408), (132, 436), (140, 436)],
    ],
    "remove_lu_bu_arm_weapon": [
        [(20, 0), (310, 0), (310, 420), (226, 444), (226, 1420), (118, 1420), (118, 444), (20, 420)],
        [(58, 500), (186, 454), (332, 412), (432, 426), (448, 582), (392, 676), (294, 738),
         (178, 730), (84, 676)],
        # free arm region (inpaint in torso underneath so reaching looks clean)
        [(560, 542), (706, 542), (752, 700), (738, 856), (652, 888), (572, 856), (580, 700)],
    ],
}

SPECS = {"guan-yu": (GUAN_YU, GUAN_YU_REMOVE), "lu-bu": (LU_BU, LU_BU_REMOVE)}

# Layers whose rest-pose pixels are hidden underneath these foreground layers.
# Only the pixels actually covered by the foreground layer are inpainted in the
# under-layer, so the rest pose is pixel-exact and moving the foreground exposes
# a filled area rather than a ghost copy.
OCCLUDERS = {
    "guan-yu": {
        "leg_back": ["weapon_arms"],
        "leg_front": ["weapon_arms"],
        "torso": ["weapon_arms"],
    },
    "lu-bu": {
        "cape": ["weapon_arm"],
        "leg_back": ["weapon_arm"],
        "leg_front": ["weapon_arm"],
        "torso": ["weapon_arm", "free_arm"],
    },
}


# ---------------------------------------------------------------------------
# Raster helpers
# ---------------------------------------------------------------------------

def polys_mask(polys, size=(1024, 1536)) -> np.ndarray:
    img = Image.new("L", size, 0)
    d = ImageDraw.Draw(img)
    for poly in polys:
        d.polygon([tuple(p) for p in poly], fill=255)
    return np.asarray(img, dtype=np.float32) / 255.0


def _resize_f(arr: np.ndarray, size, resample=Image.BOX) -> np.ndarray:
    """Resize a float 2D array via PIL."""
    im = Image.fromarray(arr.astype(np.float32), "F")
    return np.asarray(im.resize(size, resample), dtype=np.float32)


def push_pull_inpaint(rgb: np.ndarray, mask: np.ndarray, noise_seed: int = 7) -> np.ndarray:
    """Fill masked pixels from surrounding known pixels (pyramid push-pull)."""
    h, w = mask.shape
    known = (~mask).astype(np.float32)
    if known.sum() == 0:
        return rgb.copy()
    layers = []
    c = rgb * known[..., None]
    k = known
    while True:
        layers.append((c, k))
        if min(k.shape) <= 4:
            break
        nh, nw = max(1, k.shape[0] // 2), max(1, k.shape[1] // 2)
        c = np.stack([_resize_f(c[..., i], (nw, nh), Image.BOX) for i in range(3)], axis=-1)
        k = _resize_f(k, (nw, nh), Image.BOX)
    c_top, k_top = layers[-1]
    mean_color = np.array([float((rgb[..., i] * known).sum() / known.sum()) for i in range(3)], dtype=np.float32)
    cur = c_top / np.maximum(k_top[..., None], 1e-6)
    cur = np.where(k_top[..., None] > 1e-4, cur, mean_color)
    for c_l, k_l in reversed(layers[:-1]):
        gh, gw = k_l.shape
        up = np.stack([_resize_f(cur[..., i], (gw, gh), Image.BILINEAR) for i in range(3)], axis=-1)
        norm = c_l / np.maximum(k_l[..., None], 1e-6)
        wgt = np.clip(k_l, 0.0, 1.0)[..., None]
        cur = norm * wgt + up * (1.0 - wgt)
    # soften transitions slightly and add fine grain so fills read as cloth/armor
    filled = cur
    rng = np.random.default_rng(noise_seed)
    grain = rng.normal(0.0, 3.5, (h, w, 1)).astype(np.float32)
    grain = ndimage.gaussian_filter(grain, sigma=(0.8, 0.8, 0))
    filled = np.clip(filled + grain, 0, 255)
    out = rgb.copy()
    out[mask] = filled[mask]
    # feather the seam a little
    seam = ndimage.binary_dilation(mask, iterations=2) & ~mask
    blurred = np.stack([ndimage.gaussian_filter(out[..., i], 1.2) for i in range(3)], axis=-1)
    out[seam] = 0.5 * out[seam] + 0.5 * blurred[seam]
    return out


# ---------------------------------------------------------------------------
# Build
# ---------------------------------------------------------------------------

def load_cutout(slug: str, key: str) -> np.ndarray:
    """Return float RGBA master cutout (1024x1536) keyed from the archived master.

    prep_refs.py caches the keyed master as work/refs/<slug>-ref-cutout.png; reuse
    that cache when present so rig rebuilds are fast and byte-identical.
    """
    cache = REFS / f"{slug}-ref-cutout.png"
    if cache.exists():
        return np.asarray(Image.open(cache).convert("RGBA"), dtype=np.float32)
    master = Image.open(MASTERS / f"{slug}-master.png").convert("RGB")
    rgba = key_rgb(from_image(master), key, low=0.10, high=0.30)
    rgba = clean_specks(rgba, min_area=40)
    REFS.mkdir(parents=True, exist_ok=True)
    to_image(rgba.astype(np.float32)).save(cache)
    return rgba.astype(np.float32)


def build_character(slug: str, debug: bool = True) -> dict:
    spec, removes = SPECS[slug]
    W, H = spec["frame"]
    k = spec["scale"]
    amx, amy = spec["anchorMaster"]
    afx, afy = spec["anchorFrame"]
    rgba = load_cutout(slug, spec["key"])
    alpha = rgba[..., 3] / 255.0
    rgb = rgba[..., :3]

    out_dir = RIG / slug
    out_dir.mkdir(parents=True, exist_ok=True)
    meta = {
        "slug": slug, "frame": [W, H], "scale": k,
        "anchorMaster": [amx, amy], "anchorFrame": [afx, afy],
        "layers": [],
    }

    def to_frame(im: Image.Image, pad_color=(0, 0, 0, 0)) -> Image.Image:
        return im

    debug_layers = []
    layer_masks = {layer["name"]: polys_mask(layer["polygons"]) for layer in spec["layers"]}
    occluders = OCCLUDERS[slug]
    for layer in spec["layers"]:
        name = layer["name"]
        mask = layer_masks[name]
        layer_alpha = alpha * mask
        layer_rgb = rgb.copy()
        if name in occluders:
            rmask = mask > 0.5
            for occ in occluders[name]:
                rmask = rmask & (layer_masks[occ] > 0.5) & (alpha > 0.04)
            layer_rgb = push_pull_inpaint(layer_rgb, rmask, noise_seed=sum(map(ord, name)) % 1000)
            # keep inpaint hidden under the foreground until exposed
        arr = np.empty_like(rgba)
        arr[..., :3] = layer_rgb
        arr[..., 3] = layer_alpha * 255.0
        img_full = to_image(arr)

        # master -> frame coordinates
        fw, fh = round(1024 * k), round(1536 * k)
        img_small = img_full.resize((fw, fh), Image.LANCZOS)
        # position of the scaled master's origin inside the frame canvas
        ox = afx - amx * k
        oy = afy - amy * k
        canvas = Image.new("RGBA", (W, H), (0, 0, 0, 0))
        canvas.alpha_composite(img_small, (int(round(ox)), int(round(oy))))
        # crop to content bbox for compact storage
        bbox = canvas.getchannel("A").point(lambda a: 255 if a > 2 else 0).getbbox()
        if bbox is None:
            bbox = (0, 0, 1, 1)
        cropped = canvas.crop(bbox)
        cropped.save(out_dir / f"{name}.png")
        px, py = spec["pivotMaster"][name]
        pivot = [afx + (px - amx) * k, afy + (py - amy) * k]
        meta["layers"].append({
            "name": name,
            "file": f"{name}.png",
            "bbox": list(bbox),
            "pivot": [round(pivot[0], 2), round(pivot[1], 2)],
            "remove": layer.get("remove"),
        })
        if debug:
            bg = Image.new("RGBA", (W, H), (38, 40, 48, 255))
            dbg = ImageDraw.Draw(bg)
            for yy in range(0, H, 24):
                for xx in range(0, W, 24):
                    if (xx // 24 + yy // 24) % 2 == 0:
                        dbg.rectangle([xx, yy, xx + 23, yy + 23], fill=(54, 56, 64, 255))
            bg.alpha_composite(canvas)
            debug_layers.append((name, bg))

    (out_dir / "layers.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")

    if debug:
        cols = 4
        rows = (len(debug_layers) + cols - 1) // cols
        tw, th = W // 2, H // 2
        sheet = Image.new("RGB", (cols * tw, rows * th), (20, 20, 24))
        for i, (name, im) in enumerate(debug_layers):
            thumb = im.convert("RGB").resize((tw, th), Image.LANCZOS)
            sheet.paste(thumb, ((i % cols) * tw, (i // cols) * th))
            d = ImageDraw.Draw(sheet)
            d.text(((i % cols) * tw + 6, (i // cols) * th + 4), name, fill=(255, 235, 120))
        sheet.save(out_dir / "_layers-sheet.png")
    print(f"{slug}: {len(meta['layers'])} layers -> {out_dir}")
    return meta


if __name__ == "__main__":
    for slug in ("guan-yu", "lu-bu"):
        build_character(slug)
