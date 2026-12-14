"""Print a compact motion timeline for collected Muse clips (helps pick tick windows).

For every collected clip: key each 24 fps frame at low resolution and report, every 0.25 s,
the inter-frame alpha motion and the subject bounding box (to spot framing drift and the
action's start/peak/end).
"""
from __future__ import annotations

import json
import sys
from pathlib import Path

import numpy as np
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
WORK = ARCHIVE / "work"
sys.path.insert(0, str(Path(__file__).resolve().parent))
from keyutil import alpha_bbox, key_rgb  # noqa: E402
from muse_plan import CLIPS_BY_ID  # noqa: E402
from video_clips import KEY, extract_frames  # noqa: E402


def motion(clip_id: str) -> None:
    entry = CLIPS_BY_ID[clip_id]
    key = KEY[entry["slug"]]
    frames = extract_frames(ARCHIVE / "clips/raw/muse" / f"{clip_id}.mp4", WORK / "clips" / "frames24" / clip_id, fps=24)
    prev = None
    rows = []
    for i, fp in enumerate(frames):
        img = Image.open(fp).convert("RGB").resize((240, 240), Image.BILINEAR)
        rgb = np.asarray(img, dtype=np.float32)
        rgba = key_rgb(rgb, key, low=0.12, high=0.34)
        a = rgba[..., 3] / 255.0
        a[a < 0.2] = 0
        bb = alpha_bbox(np.dstack([np.zeros((240, 240, 3), np.float32), a * 255]), 50)
        m = 0.0 if prev is None else float(np.abs(a - prev).mean())
        rows.append((i / 24.0, m, bb))
        prev = a
    buckets: dict[int, list] = {}
    for t, m, bb in rows:
        buckets.setdefault(int(t / 0.25), []).append((t, m, bb))
    ms = []
    bottoms = []
    lefts = []
    rights = []
    tops = []
    for b in sorted(buckets):
        vals = buckets[b]
        ms.append(max(v[1] for v in vals))
        bb = vals[-1][2]
        lefts.append(bb[0] * 4); tops.append(bb[1] * 4); rights.append(bb[2] * 4); bottoms.append(bb[3] * 4)
    dur = rows[-1][0] + 1 / 24
    print(f"{clip_id} ({entry['anim']}, {entry['ticks']}t, {len(frames)}f/{dur:.2f}s)")
    print("  motion/0.25s: " + " ".join(f"{m:.2f}" for m in ms))
    print(f"  bbox x[{min(lefts):.0f}..{max(rights):.0f}] (start {lefts[0]:.0f}-{rights[0]:.0f}) "
          f"top[{min(tops):.0f}..{max(tops):.0f}] bottom[{min(bottoms):.0f}..{max(bottoms):.0f}] (start {bottoms[0]:.0f})")


if __name__ == "__main__":
    ids = sys.argv[1:]
    if not ids:
        d = json.loads((WORK / "muse-deliveries.json").read_text(encoding="utf-8"))
        ids = [k for k in d if k in CLIPS_BY_ID]
    for cid in ids:
        motion(cid)
