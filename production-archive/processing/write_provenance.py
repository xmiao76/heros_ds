"""Rebuild production-archive/masters.json and clips.json from archived sources."""
from __future__ import annotations

import json
import time
from pathlib import Path

from assetlib import sha256_file, write_json

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
MASTERS = ARCHIVE / "masters"
CLIPS = ARCHIVE / "clips" / "raw" / "muse"
LOGDIR = ARCHIVE / "work" / "clip-log"

MASTER_PROMPTS = {
    "guan-yu-master.png": {
        "subject": "Guan Yu full-body production master on flat pure magenta",
        "prompt": "Photorealistic live-action film production character plate, full-body studio reference photograph of Guan Yu, a broad-shouldered, mature Chinese general around 50 years old with a long full black beard reaching his chest, stern calm expression, weathered face, powerful build. He wears layered deep-green cloth robes under weathered dark iron-and-bronze scale armor: dragon-motif pauldrons, chest plate, laminar tassets, bracers, greaves and dark leather boots, plus a dark green headscarf. He stands in a grounded, wide fighting stance, body angled three-quarters toward the right side of the frame, both hands firmly gripping his Green Dragon crescent blade (guandao): a tall heavy polearm with a dark wood and bronze shaft, ornate dragon-shaped bronze fittings, and a massive curved crescent blade engraved with dragon motifs in aged bronze-green steel, with a pointed bronze butt-spike. The entire warrior from the top of his headscarf to the soles of both boots, and the entire polearm including blade tip and butt-spike, are fully visible, centered, with generous empty margin on all sides. Background: perfectly flat, uniform solid pure magenta (#FF00FF) chroma-key studio backdrop; no floor, no cast shadow, no horizon, no props, no text, no watermark, no border. Realistic skin, fabric, metal and leather materials, cinematic soft even key light from upper left, crisp focus, 85mm lens, live-action film still quality. No illustration, no CGI look, no cartoon proportions.",
    },
    "lu-bu-master.png": {
        "subject": "Lü Bu full-body production master on flat pure green",
        "prompt": "Photorealistic live-action film production character plate, full-body studio reference photograph of Lü Bu, a tall, imposing Chinese warlord warrior in his early 30s, lean muscular build, sharp handsome features, clean-shaven, fierce confident expression. He wears heavy ornate blackened-bronze and dark steel armor: golden beast-head shoulder pauldrons, layered lamellar cuirass, monster-mask belt, tassets, bracers, greaves and armored boots; a long flowing deep-crimson red cape falls from his shoulders behind him; on his head a bronze crown headdress with two very long pheasant-tail plumes arcing upward and back. He stands in a commanding wide fighting stance, body angled three-quarters toward the left side of the frame, right hand firmly gripping his sky-piercer halberd (fangtian huaji) upright beside him: a long dark shaft topped with a long spear tip flanked by two crescent-shaped side blades in bright steel with gold-bronze ornament, butt-spike touching the ground. The entire warrior from the tips of his plumes to the soles of both boots, and the entire halberd from spear tip to butt-spike, are fully visible, centered, with generous empty margin on all sides. Background: perfectly flat, uniform solid pure chroma-key green (#00FF00) studio backdrop; no floor, no cast shadow, no horizon, no props, no text, no watermark, no border. Realistic skin, fabric, metal and leather materials, cinematic soft even key light from upper right, crisp focus, 85mm lens, live-action film still quality. No illustration, no CGI look, no cartoon proportions.",
    },
    "clearing-background-master.png": {
        "subject": "Empty Huarong Road woodland clearing background",
        "prompt": "Photorealistic live-action cinematic wide establishing shot of an empty woodland clearing on Huarong Road, China, 200 AD, from a high-budget historical war film. Fixed camera at a slightly elevated side view, 35mm lens, full arena in frame. Worn brown packed earth and dry dirt fill the lower three-fifths of the frame as a broad flat natural fighting ground, textured with subtle ruts, scattered dry leaves, small stones and patches of dappled sunlight. Along the rear edge stand massive ancient tree trunks with thick gnarled bark and exposed roots spreading into the dirt, backed by dense tall green grass, ferns and dark undergrowth. Filtered warm late-afternoon daylight streams through the leafy canopy from the upper left, with gentle atmospheric haze and a few dust motes. Completely empty: no people, no animals, no horses, no weapons, no tents, no buildings, no text, no logos, no watermark, no border, no frame. 16:9 cinematic composition, natural color grade, rich realistic detail, open clear fighting space across the middle and foreground.",
    },
}


def main() -> None:
    masters = []
    for name in ["guan-yu-master.png", "lu-bu-master.png", "clearing-background-master.png"]:
        path = MASTERS / name
        if not path.exists():
            continue
        from PIL import Image

        with Image.open(path) as im:
            size = list(im.size)
        meta = MASTER_PROMPTS[name]
        masters.append(
            {
                "file": f"masters/{name}",
                "subject": meta["subject"],
                "model": "gpt-image-2 (ChatGPT subscription, native image_generate)",
                "provider": "OpenAI ChatGPT subscription",
                "generatedAt": "2026-12-16",
                "actualSize": size,
                "bytes": path.stat().st_size,
                "sha256": sha256_file(path),
                "prompt": meta["prompt"],
            }
        )
    write_json(ARCHIVE / "masters.json", {"archive": "masters", "items": masters})

    # Used-for mapping from the animation config.
    config = json.loads((ARCHIVE / "processing" / "animation_config.json").read_text(encoding="utf8"))
    used_for: dict[str, list[str]] = {}
    for cfg in config["animations"]:
        used_for.setdefault(cfg["clip"], []).append(f"{cfg['fighter']}:{cfg['key']}")

    items = []
    for log_path in sorted(LOGDIR.glob("*.json")):
        if log_path.name.startswith("_"):
            continue
        log = json.loads(log_path.read_text(encoding="utf8"))
        clip_id = log.get("clipId") or log_path.stem
        clip_path = CLIPS / f"{clip_id}.mp4"
        if not clip_path.exists():
            continue
        log["file"] = f"clips/raw/muse/{clip_id}.mp4"
        log["bytes"] = clip_path.stat().st_size
        log["sha256"] = sha256_file(clip_path)
        log["provider"] = "Muse Video image-to-video (muse.ai) via muse_draw_video"
        log["usedFor"] = used_for.get(clip_id, [])
        items.append(log)
    items.sort(key=lambda r: (0 if r["clipId"].startswith("gy-") else 1, r["clipId"]))
    write_json(
        ARCHIVE / "clips.json",
        {
            "archive": "clips",
            "generatedAt": time.strftime("%Y-%m-%dT%H:%M:%SZ", time.gmtime()),
            "provider": "Muse Video image-to-video (muse.ai)",
            "account": "xmiao76@gmail.com (Power plan; weekly quota 0% → 14% after the 33-clip first pass plus 3 targeted retry clips; failed attempts retained)",
            "totalClips": len(items),
            "items": items,
        },
    )
    print(f"wrote masters.json ({len(masters)}) and clips.json ({len(items)})")


if __name__ == "__main__":
    main()
