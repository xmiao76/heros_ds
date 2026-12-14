"""Turn the Muse-generated image-to-video clips into playable animation frames.

Each clip is decoded with FFmpeg at 12 fps, chroma-keyed against its studio
backdrop, scaled/anchored onto the same canonical frame canvas as the rig
animation and resampled onto the combat simulation's tick timeline.  Output:
production-archive/work/clips/<slug>/frames-out/<anim>_NN.png plus anim-<anim>.json
"""
from __future__ import annotations

import json
import subprocess
from pathlib import Path

import imageio_ffmpeg
import numpy as np
from PIL import Image

from keyutil import clean_specks, key_rgb, to_image

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
WORK = ARCHIVE / "work"

CLIPS = {
    "guan-yu": {
        "slug": "guan-yu",
        "clip": "clips/raw/muse/guan-yu-slash-01.mp4",
        "clipTask": "muse-mxnqdm69-3va7wf / muse-mxnqejsp-zz4y31.mp4",
        "key": "magenta",
        "videoSize": (960, 960),
        "anchorVideo": (481.0, 861.4),
        "anchorFrame": (290.0, 475.0),
        "scale": 0.5296,
        "frame": (580, 520),
        "anim": "dragon_burst",
        "total": 46,
        # clip time (s) -> animation tick, linear between anchors
        "anchors": [(0.30, 0.0), (0.75, 7.0), (1.25, 13.0), (1.50, 17.0), (1.75, 21.0),
                    (2.25, 28.0), (2.75, 34.0), (3.25, 40.0), (3.75, 46.0)],
    },
    "lu-bu": {
        "slug": "lu-bu",
        "clip": "clips/raw/muse/lu-bu-swing-01.mp4",
        "clipTask": "muse-mxnqft06-5e8xq0 / muse-mxnqhr5b-rxbptr.mp4",
        "key": "green",
        "videoSize": (960, 960),
        "anchorVideo": (443.4, 863.4),
        "anchorFrame": (330.0, 522.0),
        "scale": 0.6318,
        "frame": (660, 560),
        "anim": "broad_swing",
        "total": 84,
        "anchors": [(0.70, 0.0), (1.25, 14.0), (1.70, 30.0), (1.95, 40.0), (2.08, 42.0),
                    (2.30, 48.0), (2.80, 60.0), (3.30, 73.0), (3.85, 84.0)],
    },
}


def linear_map(t: float, anchors: list[tuple[float, float]]) -> float:
    if t <= anchors[0][0]:
        return anchors[0][1]
    if t >= anchors[-1][0]:
        return anchors[-1][1]
    for (t0, v0), (t1, v1) in zip(anchors, anchors[1:]):
        if t0 <= t <= t1:
            return v0 + (v1 - v0) * (t - t0) / (t1 - t0)
    return anchors[-1][1]


def extract_frames(clip: Path, dest: Path, fps: int = 12) -> list[Path]:
    dest.mkdir(parents=True, exist_ok=True)
    existing = sorted(dest.glob("frame-*.png"))
    if existing:
        return existing
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    subprocess.run([ffmpeg, "-hide_banner", "-loglevel", "error", "-nostdin", "-i", str(clip),
                    "-vf", f"fps={fps}", str(dest / "frame-%04d.png")], check=True)
    return sorted(dest.glob("frame-*.png"))


def _resize_f(arr: np.ndarray, size, resample=Image.BICUBIC) -> np.ndarray:
    return np.asarray(Image.fromarray(arr.astype(np.float32), "F").resize(size, resample), dtype=np.float32)


def key_and_remap(frame_path: Path, cfg: dict) -> Image.Image:
    """Key a 960x960 clip frame and map it onto the canonical animation canvas."""
    img = Image.open(frame_path).convert("RGB")
    if img.size != tuple(cfg["videoSize"]):
        img = img.resize(tuple(cfg["videoSize"]), Image.LANCZOS)
    rgb = np.asarray(img, dtype=np.float32)
    rgba = key_rgb(rgb, cfg["key"], low=0.12, high=0.34)
    alpha = rgba[..., 3] / 255.0
    prem = rgba[..., :3] * alpha[..., None]
    vw, vh = cfg["videoSize"]
    fw, fh = cfg["frame"]
    s = cfg["scale"]
    ax, ay = cfg["anchorFrame"]
    vx0, vy0 = cfg["anchorVideo"]
    # source(vx, vy) = ((fx - ax)/s + vx0, (fy - ay)/s + vy0)
    coeffs = (1.0 / s, 0.0, vx0 - ax / s, 0.0, 1.0 / s, vy0 - ay / s)
    chans = []
    for arr in (prem[..., 0], prem[..., 1], prem[..., 2], alpha):
        out = Image.fromarray(arr.astype(np.float32), "F").transform(
            (fw, fh), Image.AFFINE, coeffs, resample=Image.BICUBIC)
        chans.append(np.asarray(out, dtype=np.float32))
    a = np.clip(chans[3], 0.0, 1.0)
    a = np.where(a < 0.035, 0.0, a)
    out = np.zeros((fh, fw, 4), dtype=np.float32)
    for c in range(3):
        out[..., c] = np.where(a > 0.02, chans[c] / np.maximum(a, 0.02), 0.0)
    out[..., :3] = np.clip(out[..., :3], 0.0, 255.0)
    out[..., 3] = a * 255.0
    # remove isolated key noise islands on the canonical canvas
    out = clean_specks(out, min_area=48, alpha_threshold=36)
    return to_image(out)


def build_clip(slug: str, verbose: bool = True) -> dict:
    cfg = CLIPS[slug]
    clip = ARCHIVE / cfg["clip"]
    work = WORK / "clips" / f"{slug}-anim"
    src_dir = work / "frames12"
    frames = extract_frames(clip, src_dir, fps=12)
    out_dir = work / "frames-out"
    out_dir.mkdir(parents=True, exist_ok=True)
    for old in out_dir.glob("*.png"):
        old.unlink()
    fps = 12.0
    t_start = cfg["anchors"][0][0]
    t_end = cfg["anchors"][-1][0]
    total = cfg["total"]
    selected: list[tuple[int, float, int]] = []
    last_tick = -1
    for idx, path in enumerate(frames):
        t = idx / fps
        if t < t_start - 1e-6 or t > t_end + 1e-6:
            continue
        tick = int(round(linear_map(t, cfg["anchors"])))
        tick = min(max(tick, 0), total - 1)
        if tick > last_tick:
            selected.append((idx, t, tick))
            last_tick = tick
    # force the first selected frame to start at tick 0
    if selected:
        idx0, t0, _ = selected[0]
        selected[0] = (idx0, t0, 0)
    entries = []
    for n, (idx, t, tick) in enumerate(selected):
        img = key_and_remap(frames[idx], cfg)
        name = f"{cfg['anim']}_{n:02d}.png"
        img.save(out_dir / name)
        entries.append({"key": f"{cfg['anim']}_{n:02d}", "file": name, "tick": tick, "clipTime": round(t, 3),
                        "clipFrame": idx})
    meta = {
        "slug": slug, "anim": cfg["anim"], "totalTicks": total, "loop": False,
        "source": "muse-video", "clip": cfg["clip"], "clipTask": cfg["clipTask"],
        "processing": {
            "fps": fps, "key": cfg["key"], "keyLow": 0.12, "keyHigh": 0.34,
            "anchorVideo": cfg["anchorVideo"], "anchorFrame": cfg["anchorFrame"], "scale": cfg["scale"],
            "canvas": cfg["frame"], "anchors": cfg["anchors"],
        },
        "frames": entries,
    }
    (work / f"anim-{cfg['anim']}.json").write_text(json.dumps(meta, indent=2), encoding="utf-8")
    if verbose:
        print(f"{slug}: {len(entries)} video-derived frames for {cfg['anim']}")
    return meta


if __name__ == "__main__":
    for slug in CLIPS:
        build_clip(slug)
