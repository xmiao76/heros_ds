"""Check reference-pose framing at clip start vs the selected window (zoom drift diagnostics)."""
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
from clip_windows import CONFIGS  # noqa: E402
from keyutil import alpha_bbox, key_rgb  # noqa: E402
from muse_plan import CLIPS  # noqa: E402
from video_clips import KEY  # noqa: E402


def bbox_at(frames, i, key, size=240):
    img = Image.open(frames[i]).convert("RGB").resize((size, size), Image.BILINEAR)
    rgba = key_rgb(np.asarray(img, dtype=np.float32), key, low=0.12, high=0.34)
    a = rgba[..., 3] / 255.0
    a[a < 0.2] = 0
    bb = alpha_bbox(np.dstack([np.zeros((size, size, 3), np.float32), a * 255]), 50)
    f = 960 / size
    return [v * f for v in bb]


def main() -> None:
    only = sys.argv[1:]
    for c in CLIPS:
        if only and c["id"] not in only:
            continue
        cfg = CONFIGS[c["id"]]
        if "anchors" in cfg:
            t0, t1 = cfg["anchors"][0][0], cfg["anchors"][-1][0]
        else:
            t0, t1 = cfg["window"]
        fdir = WORK / "clips" / "frames24" / c["id"]
        frames = sorted(fdir.glob("frame-*.png"))
        key = KEY[c["slug"]]
        i0 = int(round(t0 * 24))
        i1 = int(round(t1 * 24))
        b0 = bbox_at(frames, 0, key)
        bt = bbox_at(frames, min(len(frames) - 1, i0), key)
        hs = []
        bs = []
        for i in range(i0, min(i1, len(frames) - 1) + 1, 6):
            bb = bbox_at(frames, i, key)
            hs.append(bb[3] - bb[1])
            bs.append(bb[3])
        h0, ht = b0[3] - b0[1], bt[3] - bt[1]
        print(f"{c['id']:18s} win[{t0:.2f},{t1:.2f}] H@0={h0:5.0f} H@t0={ht:5.0f} ratio={ht / max(1, h0):.2f} "
              f"winH[{min(hs):.0f}..{max(hs):.0f}] winBottom[{min(bs):.0f}..{max(bs):.0f}] bottom@0={b0[3]:.0f} bottom@t0={bt[3]:.0f}")


if __name__ == "__main__":
    main()
