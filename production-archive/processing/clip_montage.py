"""Build review montages (4 clips x 8 frames each) from the extracted 24 fps clip frames."""
from __future__ import annotations

import json
import sys
from pathlib import Path

from PIL import Image, ImageDraw

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
WORK = ARCHIVE / "work"
sys.path.insert(0, str(Path(__file__).resolve().parent))
from muse_plan import CLIPS  # noqa: E402

OUT = WORK / "clip-review"
FRAMES_PER_CLIP = 8
CLIPS_PER_SHEET = 4
CELL = 250


def main() -> None:
    OUT.mkdir(parents=True, exist_ok=True)
    d = json.loads((WORK / "muse-deliveries.json").read_text(encoding="utf-8"))
    groups = [CLIPS[i:i + CLIPS_PER_SHEET] for i in range(0, len(CLIPS), CLIPS_PER_SHEET)]
    for gi, group in enumerate(groups):
        rows = []
        for c in group:
            fdir = WORK / "clips" / "frames24" / c["id"]
            frames = sorted(fdir.glob("frame-*.png"))
            if not frames:
                rows.append(None)
                continue
            dur = len(frames) / 24.0
            picks = []
            for k in range(FRAMES_PER_CLIP):
                t = min(dur - 0.001, 0.05 + (dur - 0.1) * k / (FRAMES_PER_CLIP - 1))
                idx = min(len(frames) - 1, int(round(t * 24)))
                picks.append((round(idx / 24.0, 2), Image.open(frames[idx]).convert("RGB").resize((CELL, CELL), Image.BILINEAR)))
            rows.append((c, picks))
        if not any(rows):
            continue
        W = CELL * FRAMES_PER_CLIP
        H = (CELL + 26) * len(rows)
        sheet = Image.new("RGB", (W, H), (22, 22, 24))
        dr = ImageDraw.Draw(sheet)
        y = 0
        for r in rows:
            if r is None:
                y += CELL + 26
                continue
            c, picks = r
            for k, (t, im) in enumerate(picks):
                x = k * CELL
                sheet.paste(im, (x, y))
                dr.text((x + 4, y + CELL + 5), f"{c['id']} {c['anim']} {c['ticks']}t @ {t:.2f}s", fill=(235, 235, 235))
            y += CELL + 26
        out = OUT / f"montage-{gi + 1:02d}.jpg"
        sheet.save(out, quality=86)
        print(f"{out.name}: {', '.join(c['id'] for c in group)}")


if __name__ == "__main__":
    main()
