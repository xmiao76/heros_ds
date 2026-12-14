"""Write provenance manifests (masters.json, clips.json) with SHA-256 checksums."""
from __future__ import annotations

import hashlib
import json
from pathlib import Path

from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"

GUANYU_PROMPT = (
    "Photorealistic live-action film production character reference photo: full-body shot of Guan Yu, a broad-shouldered, "
    "mature Chinese general around 50 years old, long flowing black beard reaching his chest, calm stern expression, strong "
    "build. He wears layered deep-green cloth robes beneath weathered dark iron scale armor (pauldrons, chest plate, bracers, "
    "tassets, greaves) and a dark green headscarf. He stands in a grounded fighting stance, body angled slightly toward the "
    "right side of the frame, both hands gripping his Green Dragon crescent blade (guandao): a tall heavy polearm with a dark "
    "wood and bronze shaft and a large curved crescent blade with an ornate dragon-motif bronze-green finish. The entire "
    "warrior from the top of his head to the soles of his boots and the whole weapon are visible, centered, with generous "
    "empty margin on all sides. Background: perfectly flat, uniform solid magenta (#FF00FF) chroma-key studio backdrop; no "
    "floor, no cast shadow, no horizon, no props, no text, no watermark, no border. Realistic skin, fabric, metal and leather "
    "materials, cinematic soft even lighting, sharp focus."
)
LUBU_PROMPT = (
    "Photorealistic live-action film production character reference photo: full-body shot of Lü Bu, a tall, imposing Chinese "
    "warlord warrior in his mid-30s, fierce confident expression, clean-shaven or light stubble, wearing heavy ornate "
    "blackened-bronze and dark steel armor with beast-motif shoulder pauldrons, layered lamellar plates, a flowing deep-red "
    "cape draped from his shoulders and a crown-like bronze headdress with two long pheasant tail plumes. He stands in a "
    "commanding ready stance, body angled slightly toward the left side of the frame, holding his sky-piercer halberd "
    "(fangtian huaji): a long dark shaft topped with a long spear tip flanked by two crescent-shaped side blades with "
    "gold-bronze ornament. The entire warrior from top of headdress to soles of boots and the whole halberd are visible, "
    "centered, with generous empty margin on all sides. Background: perfectly flat, uniform solid bright green (#00FF00) "
    "chroma-key studio backdrop; no floor, no cast shadow, no horizon, no props, no text, no watermark, no border. Realistic "
    "skin, fabric, metal and leather materials, cinematic soft even lighting, sharp focus."
)
ARENA_PROMPT = (
    "Photorealistic live-action cinematic wide shot of an empty woodland clearing on Huarong Road, China, 200 AD, from a "
    "historical war film. Fixed slightly elevated side-on camera. Worn brown packed earth and dry dirt fill the lower "
    "two-thirds of the frame, forming a flat natural fighting ground. Along the rear edge of the clearing stand massive "
    "ancient tree trunks with gnarled exposed roots, dense tall green grass, ferns and undergrowth. Dappled sunlight filters "
    "through the leafy canopy from upper left, gentle haze and drifting dust motes in the air, warm late-afternoon light. "
    "Completely empty: no people, no animals, no horses, no weapons, no tents, no text, no watermark. 16:9 cinematic "
    "composition, natural realism, high detail."
)

GUANYU_CLIP_PROMPT = (
    "Using the reference image as the exact starting frame, create a live-action historical war film clip with a completely "
    "locked-off static camera (no pan, no zoom, no cuts). The same Guan Yu — a broad mature Chinese general with a long black "
    "beard, deep-green robes, dark scale armor and a green headscarf — performs ONE powerful horizontal polearm slash: from "
    "his upright ready stance he draws the Green Dragon crescent blade back over his right shoulder, then swings the heavy "
    "curved blade across the front of his body from right to left in a single decisive sweeping arc, and then settles back "
    "into his upright ready stance with the polearm vertical again. Keep his full body from head to boots and the entire "
    "blade and shaft completely inside the frame during the whole clip. Keep the background a perfectly flat uniform solid "
    "magenta (#FF00FF) with no floor, no cast shadow, no horizon and no other objects. Keep his face, costume, armor, weapon "
    "design and lighting exactly the same as the reference image. Realistic weight and momentum, smooth motion, 4 seconds, "
    "no text, no watermarks, no additional characters, no camera movement."
)
LUBU_CLIP_PROMPT = (
    "Using the reference image as the exact starting frame, create a live-action historical war film clip with a completely "
    "locked-off static camera (no pan, no zoom, no cuts). The same Lü Bu — a tall, imposing Chinese warlord in heavy "
    "blackened-bronze and dark steel armor, a flowing deep-red cape, and a bronze crown headdress with two long pheasant-tail "
    "plumes — performs ONE massive horizontal halberd swing: from his upright ready stance he raises his sky-piercer halberd "
    "(fangtian huaji with a long spear tip and crescent side blades) up and back over his shoulder, steps forward with heavy "
    "weight, then swings the halberd down and across the front of his body in a single powerful sweeping arc, and finally "
    "pulls the weapon back up into his ready stance. Keep his full body from headdress plumes to boots and the entire halberd "
    "completely inside the frame during the whole clip. Keep the background a perfectly flat uniform solid bright green "
    "(#00FF00) with no floor, no cast shadow, no horizon and no other objects. Keep his face, armor, red cape, weapon design "
    "and lighting exactly the same as the reference image. Deliberate heavy weight and momentum, smooth motion, 4 seconds, "
    "no text, no watermarks, no additional characters, no camera movement."
)


def sha256(path: Path) -> str:
    return hashlib.sha256(path.read_bytes()).hexdigest()


def main() -> None:
    masters = []
    for file, subject, prompt in (
        ("masters/guan-yu-master.png", "Guan Yu full-body production master on flat magenta", GUANYU_PROMPT),
        ("masters/lu-bu-master.png", "Lü Bu full-body production master on flat green", LUBU_PROMPT),
        ("masters/clearing-background-master.png", "Empty Huarong Road woodland clearing background", ARENA_PROMPT),
    ):
        p = ARCHIVE / file
        with Image.open(p) as im:
            size = list(im.size)
        masters.append({"file": file, "subject": subject, "model": "gpt-image-2 (ChatGPT subscription, image_generate)",
                        "generatedAt": "2026-12-14", "actualSize": size, "bytes": p.stat().st_size,
                        "sha256": sha256(p), "prompt": prompt})
    (ARCHIVE / "masters.json").write_text(json.dumps({"archive": "masters", "items": masters}, indent=2, ensure_ascii=False), encoding="utf-8")

    import sys
    sys.path.insert(0, str(Path(__file__).resolve().parent))
    from muse_plan import CLIPS as PLAN_CLIPS, CLIPS_BY_ID, ref_path as plan_ref_path

    clips = []
    # the two original clips from the first Muse account
    for file, slug, task, out, source_png, secs, gen_secs, prompt, used in (
        ("clips/raw/muse/guan-yu-slash-01.mp4", "guan-yu", "muse-mxnqdm69-3va7wf", "muse-mxnqejsp-zz4y31.mp4",
         "muse-mxnqejsp-zz4y31.mp4", 4, 44, GUANYU_CLIP_PROMPT, "Guan Yu dragon_burst (41 frames, 46 ticks)"),
        ("clips/raw/muse/lu-bu-swing-01.mp4", "lu-bu", "muse-mxnqft06-5e8xq0", "muse-mxnqhr5b-rxbptr.mp4",
         "muse-mxnqhr5b-rxbptr.mp4", 4, 91, LUBU_CLIP_PROMPT, "Lü Bu broad_swing (38 frames, 84 ticks)"),
    ):
        p = ARCHIVE / file
        clips.append({"file": file, "fighter": slug, "provider": "Muse image-to-video (muse.ai) via muse_draw_video",
                      "account": "xmiao08@gmail.com (free plan weekly quota)", "taskId": task, "libraryFile": out,
                      "referenceImage": f"work/refs/{slug}-ref.png", "requestedSeconds": secs, "actualSpec": "960x960, 4.0s",
                      "generationSeconds": gen_secs, "generatedAt": "2026-12-14", "bytes": p.stat().st_size,
                      "sha256": sha256(p), "prompt": prompt, "usedFor": used})
    # the 37 clips generated for every remaining action
    deliveries_path = ARCHIVE / "work" / "muse-deliveries.json"
    deliveries = json.loads(deliveries_path.read_text(encoding="utf-8")) if deliveries_path.exists() else {}
    for clip in PLAN_CLIPS:
        d = deliveries.get(clip["id"])
        if not d:
            continue
        p = ARCHIVE / d["file"]
        clips.append({"file": d["file"], "fighter": clip["slug"], "animation": clip["anim"], "clipId": clip["id"],
                      "provider": "Muse image-to-video (muse.ai)", "method": d.get("method", "muse_draw_video tool"),
                      "account": d.get("accountLabel"), "taskId": d.get("taskId"), "libraryFile": d.get("libraryFile"),
                      "threadUrl": d.get("threadUrl"),
                      "referenceImage": ("work/refs/" + clip["slug"] + "-ref.png (regenerated by prep_refs.build_refs)")
                          if clip["ref"] == "neutral" else str(plan_ref_path(clip).relative_to(ROOT)),
                      "referenceKind": clip["ref"], "requestedSeconds": 4, "actualSpec": "960x960 (some clips 10s)",
                      "generationSeconds": d.get("generatedSeconds"), "generatedAt": "2026-12-14",
                      "bytes": p.stat().st_size, "sha256": sha256(p), "prompt": clip["prompt"],
                      "usedFor": f"{clip['slug']} {clip['anim']} ({clip['ticks']} ticks)"})
    (ARCHIVE / "clips.json").write_text(json.dumps({"archive": "clips", "items": clips}, indent=2, ensure_ascii=False), encoding="utf-8")
    print("provenance written")


if __name__ == "__main__":
    main()
