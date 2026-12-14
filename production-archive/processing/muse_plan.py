"""Plan and prompts for the Muse image-to-video clips that replace every rig animation.

One action per clip.  Each entry records the target animation (ticks from the combat
simulation), the starting reference and the full generation prompt.  Clips whose start
pose depends on another clip (get-up from the lying end of a knockdown, or the next
move of a chain such as rush_move -> rush_recover) use ``ref="clip:<id>"``; the helper
``muse_tools.py`` extracts the last frame of that clip into a new reference image.

Run as a script to print the next uncollected entry (or ``--list`` / ``--prompt <id>``).
"""
from __future__ import annotations

import argparse
import json
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
WORK = ARCHIVE / "work"
REF_DIR = WORK / "refs"

KEY = {"guan-yu": "magenta (#FF00FF)", "lu-bu": "bright green (#00FF00)"}

GY_START = ("The same Guan Yu — a broad, mature Chinese general around 50 years old with a long flowing black beard, "
            "layered deep-green robes, weathered dark iron scale armor and a dark green headscarf — wields his Green Dragon "
            "crescent blade, a tall polearm with a dark wood and bronze shaft and a large curved dragon-motif blade. ")
LB_START = ("The same Lü Bu — a tall, imposing Chinese warlord in heavy blackened-bronze and dark steel armor with beast-motif "
            "pauldrons, a flowing deep-red cape and a bronze crown-like headdress with two long pheasant-tail plumes — grips "
            "his sky-piercer halberd, a long dark shaft with a long spear tip and two crescent side blades (fangtian huaji). ")

PREFIX = ("Using the reference image as the exact starting frame, create a live-action historical war film clip with a "
          "completely locked-off static camera (no pan, no zoom, no cuts). ")
GY_SUFFIX = ("Keep his full body from the top of his headscarf to the soles of his boots and the entire guandao completely "
             "inside the frame during the whole clip. Keep the background a perfectly flat uniform solid magenta (#FF00FF) with "
             "no floor, no cast shadow, no horizon and no other objects. Keep his face, beard, costume, armor, weapon design and "
             "lighting exactly the same as the reference image. ")
LB_SUFFIX = ("Keep his full body from the top of his headdress plumes to the soles of his boots and the entire halberd "
             "completely inside the frame during the whole clip. Keep the background a perfectly flat uniform solid bright green "
             "(#00FF00) with no floor, no cast shadow, no horizon and no other objects. Keep his face, armor, red cape, weapon "
             "design and lighting exactly the same as the reference image. ")
TAIL = "4 seconds, no text, no watermarks, no additional characters, no camera movement."

# ref: "neutral", a special reference name (without -ref.png), or "clip:<clip id>"
RAW = [
    # ---------------- Guan Yu: 17 clips from neutral / special rig poses ----------------
    ("gy-idle", "guan-yu", "idle", 96, "neutral",
     "He stands on guard in a calm ready stance with the polearm held upright beside him, breathing steadily, weight "
     "shifting subtly from foot to foot, cape and beard stirring, eyes fixed forward, staying in the same spot. Smooth, "
     "steady, restrained breathing motion."),
    ("gy-walk", "guan-yu", "walk", 40, "neutral",
     "He advances with firm, purposeful strides as if marching forward across the ground, the polearm carried ready upright in "
     "both hands, robe and cape swaying with each step, torso steady — staying in the same spot in the frame like walking on "
     "a treadmill, with no drift across the frame. Smooth, steady, rhythmic walking motion."),
    ("gy-dash", "guan-yu", "dash", 14, "neutral",
     "He bursts forward in ONE explosive, low, quick dash-step — leaning hard into a fast lunge toward the right side of the "
     "frame, polearm tucked back, then catching himself and settling back onto his feet. A single fast darting movement."),
    ("gy-rush", "guan-yu", "rush", 30, "neutral",
     "He drives forward in ONE powerful shoulder rush: dropping low and slamming his leading shoulder and the shaft of the "
     "guandao forward like a battering ram, taking two heavy driving steps, then bracing himself as the charge ends. Fast, "
     "forceful, weighty motion."),
    ("gy-attack1", "guan-yu", "attack1", 22, "neutral",
     "He performs ONE quick, compact horizontal slash: drawing the curved blade slightly back to his right, then sweeping the "
     "guandao across his body from right to left at chest height with a sharp twist of the hips, then recovering to his guard. "
     "Fast, crisp, controlled blade work."),
    ("gy-attack2", "guan-yu", "attack2", 24, "neutral",
     "He performs ONE quick backhand slash: swinging the guandao back across his body from left to right at chest height, "
     "wrists snapping, then recovering to his guard. Fast, crisp, controlled blade work."),
    ("gy-attack3", "guan-yu", "attack3", 28, "neutral",
     "He performs ONE short overhead chopping slash: lifting the crescent blade high, then cutting diagonally down in front of "
     "him with the full weight of his arms, then recovering to his guard. Strong, compact overhead strike."),
    ("gy-attack4", "guan-yu", "attack4", 38, "neutral",
     "He performs ONE heavy, full-power finishing cleave: taking a driving step forward, winding the guandao up and back over "
     "his shoulder, then bringing the crescent blade down in a long sweeping diagonal arc with his whole body behind it, holding "
     "the deep follow-through low, then recovering to his guard. Massive, decisive, weighty strike."),
    ("gy-jump", "guan-yu", "jump", 16, "guan-yu-jump",
     "He hangs in mid-air at the top of a jump with his legs bent and robe gathered, the guandao held ready upright, a small "
     "floating bob and subtle cloth flutter keeping him suspended in the air. No take-off and no landing: he stays airborne "
     "for the whole clip."),
    ("gy-jump-kick", "guan-yu", "jump_kick", 14, "guan-yu-jump",
     "Starting from this mid-air pose, he snaps his right leg out into ONE powerful flying front kick toward the right side of "
     "the frame, leaning back slightly for balance as the guandao sweeps back, holds the kick at full extension for an instant, "
     "then retracts his leg to the airborne ready pose. He stays airborne for the whole clip."),
    ("gy-land", "guan-yu", "land", 7, "guan-yu-land",
     "Starting from this landing crouch, he presses down and absorbs the impact with bent knees and a planted guandao, cape "
     "settling around him, then starts to rise back toward his ready stance. Short, heavy landing recovery."),
    ("gy-hit", "guan-yu", "hit", 22, "neutral",
     "He takes a heavy blow to the chest: his torso folds, his head snaps back, his beard and cape swing, one boot slides back "
     "a step as he staggers, then he fights to recover his ready stance. Sharp, painful reaction."),
    ("gy-knockdown", "guan-yu", "knockdown", 40, "neutral",
     "He takes a crushing blow, is knocked off his feet, falls backward and crashes down flat on his back on the ground, his "
     "guandao dropping beside him, and ends lying still on the ground. He does not get up during this clip."),
    ("gy-grabbed", "guan-yu", "grabbed", 20, "guan-yu-grabbed",
     "Starting from this pose, he is held off the ground by the collar by an invisible grip in front of him: his boots dangle "
     "and kick weakly above the ground, his torso sags and twists as he strains helplessly, the guandao clutched upright in his "
     "hands, staying in the same spot. No take-off and no landing."),
    ("gy-thrown", "guan-yu", "thrown", 24, "neutral",
     "He is hurled backward off his feet by a mighty invisible force, flying backward through the air with his body tilting "
     "back, arms and guandao flailing, cape streaming, tumbling backward as he goes. He stays in the air for the whole clip."),
    ("gy-victory", "guan-yu", "victory", 60, "neutral",
     "He claims victory: lowering the guandao, straightening up, then raising the crescent blade high in a calm, solemn "
     "triumphant salute, holding the blade aloft with steady breathing as his beard and cape stir. He finishes holding the "
     "raised-blade pose."),
    ("gy-defeat", "guan-yu", "defeat", 60, "neutral",
     "He is beaten: staggering, dropping heavily to one knee, planting the butt of the guandao in the ground to keep himself "
     "upright, bowing his head, and remaining kneeling as he breathes heavily, exhausted. He finishes and remains on one knee."),
    # ---------------- Guan Yu: get-up from the lying end of the knockdown clip ----------------
    ("gy-getup", "guan-yu", "getup", 18, "clip:gy-knockdown",
     "Starting from lying on his back on the ground with his guandao beside him, he stirs, plants a hand and an elbow, pushes "
     "himself up off the ground, climbs back to his feet, takes up the polearm and settles into his ready stance."),
    # ---------------- Lü Bu: 11 clips from neutral ----------------
    ("lb-idle", "lu-bu", "idle", 64, "neutral",
     "He waits in a commanding, arrogant stance with the halberd held upright, breathing slowly, shoulders shifting under heavy "
     "armor, red cape and pheasant plumes stirring, eyes fixed forward, staying in the same spot. Smooth, steady, menacing "
     "breathing motion."),
    ("lb-walk", "lu-bu", "walk", 48, "neutral",
     "He advances with slow, heavy, deliberate strides, the halberd carried upright in his hand, armor and red cape swaying, "
     "plumes bobbing with each step — staying in the same spot in the frame like walking on a treadmill, with no drift across "
     "the frame. Slow, weighty, rhythmic walking motion."),
    ("lb-guard", "lu-bu", "guard", 62, "neutral",
     "He raises his guard: bringing the halberd diagonally across his body in both hands, bracing behind the shaft with his "
     "shoulders squared, holding the defensive stance firmly for a few seconds, then lowering the weapon back to his ready "
     "pose."),
    ("lb-rush-windup", "lu-bu", "rush_windup", 40, "neutral",
     "He coils for a charge: sinking into a low crouch, swinging the halberd down to waist height and levelling its tip "
     "straight forward, leaning his weight onto his front boot, and holding that coiled stance, poised to burst forward. He "
     "finishes holding the crouched, levelled-halberd stance."),
    ("lb-grab-windup", "lu-bu", "grab_windup", 36, "neutral",
     "He reaches out with his free left hand, stepping his weight forward, arm extending straight ahead, fingers spread in a "
     "clawing, grasping motion as if to seize a collar, while his right hand keeps the halberd upright; he finishes holding "
     "his extended hand out in front of him."),
    ("lb-spin-windup", "lu-bu", "spin_windup", 34, "neutral",
     "He coils for a spinning attack: twisting his torso away and sweeping the halberd low and back behind his hip in a wide "
     "arc, weight dropping onto his back foot, cape wrapping around him, and holding the coiled twist. He finishes holding the "
     "twisted, wound-up pose."),
    ("lb-hit", "lu-bu", "hit", 16, "neutral",
     "He takes a heavy blow: his torso jerks, shoulder plates rattling, head snapping back, a boot sliding back a step, red "
     "cape swinging, then he recovers his stance. Sharp, painful reaction."),
    ("lb-knockdown", "lu-bu", "knockdown", 44, "neutral",
     "He is blasted off his feet: armor plates and red cape flaring, body tipping backward, he crashes down onto his back on "
     "the ground with his halberd beside him and ends lying still. He does not get up during this clip."),
    ("lb-phase-shift", "lu-bu", "phase_shift", 30, "neutral",
     "He digs the halberd into the ground and draws himself up to his full towering height, lets out a furious roar with his "
     "head thrown back, armor rattling and red cape billowing outward, then snarls and drops into a more aggressive ready "
     "stance."),
    ("lb-victory", "lu-bu", "victory", 60, "neutral",
     "He claims victory: planting the halberd upright with a thud, throwing his free fist up and sweeping an arm out, chest "
     "thrown out, letting out a triumphant shout as his red cape and plumes billow, then holding the victorious pose. He "
     "finishes holding the triumphant pose."),
    ("lb-defeat", "lu-bu", "defeat", 60, "neutral",
     "He is beaten: staggering, armor dented and cape torn, dropping heavily to one knee and leaning on the halberd to stay "
     "upright, head hanging, and remaining kneeling in defeat as he breathes heavily. He finishes and remains on one knee."),
    # ---------------- Lü Bu: chain continuations ----------------
    ("lb-rush-move", "lu-bu", "rush_move", 12, "clip:lb-rush-windup",
     "Starting from this coiled stance, he explodes into a heavy full sprint, charging forward with pounding strides, halberd "
     "levelled at his hip, red cape streaming behind him and plumes whipping, running hard in place (with no drift across the "
     "frame) for the whole clip. He keeps running at full speed through the end of the clip."),
    ("lb-rush-recover", "lu-bu", "rush_recover", 46, "clip:lb-rush-move",
     "Starting from this charging sprint, he slams on the brakes: boots skidding and digging in, torso leaning back against his "
     "own momentum, the halberd bracing, cape swinging forward, then straightening up and settling back into his ready stance."),
    ("lb-grab-hold", "lu-bu", "grab_hold", 24, "lu-bu-grab-hold",
     "Starting from this pose, he keeps his free left arm raised and outstretched, gripping and holding an invisible weight up "
     "in the air at chest height, arm trembling with strain, shoulder bunched, while the halberd stays upright in his right "
     "hand; he holds on, staying in place."),
    ("lb-throw-recover", "lu-bu", "throw_recover", 34, "lu-bu-throw-recover",
     "Starting from holding his arm up, he swings his free left arm down hard in a throwing motion, twisting his torso and "
     "stepping through, as if hurling something to the ground, then straightens and settles back into his ready stance."),
    ("lb-grab-recover", "lu-bu", "grab_recover", 34, "lu-bu-grab-recover",
     "Starting from his outstretched reaching hand, he withdraws the arm, pulling back and rolling his shoulder, then settles "
     "calmly back into his ready stance."),
    ("lb-spin-active", "lu-bu", "spin_active", 20, "clip:lb-spin-windup",
     "Starting from this coiled pose, he whips his whole body around in a rapid full-circle spin — red cape and plumes flaring "
     "outward, the halberd sweeping level at shoulder height with a wide smear of blurred steel as he whirls around on his "
     "boots. He spins fast and continuously through the whole clip."),
    ("lb-spin-recover", "lu-bu", "spin_recover", 56, "clip:lb-spin-active",
     "Starting from this spinning motion, he unwinds out of the spin and plants his boots wide, the halberd whipping to a stop "
     "at his side, cape settling around him, then straightens up and returns to his ready stance."),
    ("lb-getup", "lu-bu", "getup", 18, "clip:lb-knockdown",
     "Starting from lying on his back on the ground with his halberd beside him, he stirs, pushes himself up on one arm, climbs "
     "heavily back to his feet, reclaims the halberd and settles into his ready stance."),
]

CLIPS = []
for cid, slug, anim, ticks, ref, motion in RAW:
    start = GY_START if slug == "guan-yu" else LB_START
    suffix = GY_SUFFIX if slug == "guan-yu" else LB_SUFFIX
    prompt = PREFIX + start + motion + " " + suffix + TAIL
    CLIPS.append({"id": cid, "slug": slug, "anim": anim, "ticks": ticks, "ref": ref, "prompt": prompt})

CLIPS_BY_ID = {c["id"]: c for c in CLIPS}


def ref_path(entry: dict) -> Path:
    ref = entry["ref"]
    if ref == "neutral":
        return REF_DIR / f"{entry['slug']}-ref.png"
    name = f"{entry['id']}-clipref.png" if ref.startswith("clip:") else f"{ref}-ref.png"
    archived = ARCHIVE / "clips" / "refs" / name
    return archived if archived.exists() else REF_DIR / name


def uncollected() -> list[dict]:
    deliveries_path = WORK / "muse-deliveries.json"
    done = json.loads(deliveries_path.read_text(encoding="utf-8")) if deliveries_path.exists() else {}
    return [c for c in CLIPS if c["id"] not in done]


def main() -> None:
    ap = argparse.ArgumentParser()
    ap.add_argument("--list", action="store_true")
    ap.add_argument("--prompt", default=None)
    ap.add_argument("--write-prompts", action="store_true")
    ap.add_argument("--json", action="store_true")
    args = ap.parse_args()
    if args.write_prompts:
        out = WORK / "muse-prompts"
        out.mkdir(parents=True, exist_ok=True)
        for c in CLIPS:
            (out / f"{c['id']}.txt").write_text(c["prompt"], encoding="utf-8")
        print(f"wrote {len(CLIPS)} prompt files to {out}")
        return
    if args.prompt:
        c = CLIPS_BY_ID[args.prompt]
        print(json.dumps({"id": c["id"], "ref": str(ref_path(c)), "prompt": c["prompt"]}, ensure_ascii=False, indent=1))
        return
    if args.json:
        print(json.dumps(CLIPS, ensure_ascii=False, indent=1))
        return
    done = {c["id"] for c in CLIPS} - {c["id"] for c in uncollected()}
    for c in CLIPS:
        print(f"{'x' if c['id'] in done else ' '} {c['id']:<18} {c['anim']:<14} ticks={c['ticks']:<3} ref={c['ref']}")
    print(f"{len(done)}/{len(CLIPS)} collected")


if __name__ == "__main__":
    main()
