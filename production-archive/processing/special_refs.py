"""Compose special-pose image-to-video reference frames from rig animation frames.

The neutral references in ``work/refs/<slug>-ref.png`` come straight from the master
cutouts (see prep_refs.py).  For actions that do not begin in the neutral stance
(airborne jump, jump kick, landing crouch, being held off the ground) the Muse
reference is instead a rig-rendered canonical frame placed on the same flat key
backdrop, in the same framing as the neutral reference, so the video clip has the
same coordinate system and pose continuity.

Run from the repository root after rig_animations.py / before video_clips.py.
"""
from __future__ import annotations

import json
import os
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
WORK = ARCHIVE / "work"
REFS = WORK / "refs"
FRAMES = WORK / "frames"

RIG = {
    "guan-yu": {"rigScale": 0.27, "anchorMaster": (515, 1512), "anchorFrame": (290, 475),
                "fill": (255, 0, 255), "frame": (580, 545)},
    "lu-bu": {"rigScale": 0.33, "anchorMaster": (458, 1483), "anchorFrame": (330, 548),
              "fill": (0, 255, 0), "frame": (660, 625)},
}

# name -> (fighter slug, source rig frame).  jump_kick deliberately starts from the
# airborne jump reference: the rig jump_kick frame carries an exposed inpaint hole at
# the torso and would teach the video model an artifact.
SPECIALS = {
    "guan-yu-jump": ("guan-yu", "jump_00.png"),
    "guan-yu-land": ("guan-yu", "land_00.png"),
    "guan-yu-grabbed": ("guan-yu", "grabbed_01.png"),
    "lu-bu-throw-recover": ("lu-bu", "throw_recover_00.png"),
    "lu-bu-grab-hold": ("lu-bu", "grab_hold_00.png"),
    "lu-bu-grab-recover": ("lu-bu", "grab_recover_00.png"),
}


def compose_ref(slug: str, frame_path: Path, out_path: Path, canvas: int = 1024) -> None:
    info = json.loads((REFS / "refs.json").read_text(encoding="utf-8"))[slug]
    rig = RIG[slug]
    bx0, by0, _, _ = info["contentBbox"]
    ox, oy = info["pastedAt"]
    ref_scale = info["refScale"]
    k = rig["rigScale"]
    amx, amy = rig["anchorMaster"]
    afx, afy = rig["anchorFrame"]
    LEGACY = {"guan-yu": ((580, 520), (290, 475)), "lu-bu": ((660, 560), (330, 522))}
    if os.path.exists(frame_path) and Image.open(frame_path).size == LEGACY[slug][0]:
        afx, afy = LEGACY[slug][1]  # older rig frames use the tight canvas; same master placement
    # canonical frame (0,0) maps to reference pixel:
    cx0 = ox + (amx + (0.0 - afx) / k - bx0) * ref_scale
    cy0 = oy + (amy + (0.0 - afy) / k - by0) * ref_scale
    ratio = ref_scale / k
    fr = Image.open(frame_path).convert("RGBA")
    fw, fh = rig["frame"]
    if fr.size != (fw, fh) and fr.size not in (LEGACY[slug][0], (580, 520), (660, 560)):
        raise SystemExit(f"{frame_path}: unexpected size {fr.size}")
    fr = fr.resize((round(fw * ratio), round(fh * ratio)), Image.LANCZOS)
    bg = Image.new("RGB", (canvas, canvas), rig["fill"])
    bg.paste(fr, (round(cx0), round(cy0)), fr)
    out_path.parent.mkdir(parents=True, exist_ok=True)
    bg.save(out_path)
    print(f"special ref: {out_path.name} <- {frame_path.name}")


def main() -> None:
    for name, (slug, frame) in SPECIALS.items():
        compose_ref(slug, FRAMES / slug / frame, REFS / f"{name}-ref.png")


if __name__ == "__main__":
    main()
