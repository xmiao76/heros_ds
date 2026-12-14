"""Helpers around the Muse clip generation for the 37 non-video actions.

Commands (run from the repository root with the game-tools Python):
  specials                 build the rig-pose reference images (special_refs.py)
  list                     show planned clips and which are collected
  next                     print the next generatable clip (reference ready)
  collect <clipId>         copy the newest matching delivered Muse task into clips/raw/muse/<clipId>.mp4
  clipref <clipId> [t]     extract the last (or t-second) frame of a collected clip as a reference image
  sheet <clipId> [...]     write a contact sheet (12 frames) for visual review
  lastframe <clipId> <t>   write a single frame at time t
"""
from __future__ import annotations

import argparse
import json
import shutil
import subprocess
import sys
from pathlib import Path

import imageio_ffmpeg
from PIL import Image

ROOT = Path(__file__).resolve().parents[2]
ARCHIVE = ROOT / "production-archive"
WORK = ARCHIVE / "work"
REF_DIR = WORK / "refs"
RAW_DIR = ARCHIVE / "clips" / "raw" / "muse"
DELIVERIES = WORK / "muse-deliveries.json"
MUSE_TASKS = Path("C:/Users/qiyu0/.dsh/muse-media/tasks.json")

sys.path.insert(0, str(Path(__file__).resolve().parent))
from muse_plan import CLIPS, CLIPS_BY_ID, ref_path  # noqa: E402


def load_deliveries() -> dict:
    return json.loads(DELIVERIES.read_text(encoding="utf-8")) if DELIVERIES.exists() else {}


def save_deliveries(d: dict) -> None:
    DELIVERIES.write_text(json.dumps(d, indent=2, ensure_ascii=False), encoding="utf-8")


def tasks() -> list[dict]:
    return json.loads(MUSE_TASKS.read_text(encoding="utf-8"))["tasks"]


def norm_prompt(p: str) -> str:
    p = p.strip()
    for marker in ("\n\n(Target duration:", "\n(Target duration:", "\n\n(Preferred aspect ratio:", "\n(Preferred aspect ratio:"):
        if marker in p:
            p = p[: p.index(marker)]
    return p.strip()


def ffprobe_duration(clip: Path) -> float:
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    out = subprocess.run([ffmpeg, "-hide_banner", "-i", str(clip)], capture_output=True, text=True).stderr
    import re
    m = re.search(r"Duration: (\d+):(\d+):(\d+\.\d+)", out)
    return int(m.group(1)) * 3600 + int(m.group(2)) * 60 + float(m.group(3)) if m else 4.0


def extract_frame(clip: Path, t: float, out: Path) -> None:
    ffmpeg = imageio_ffmpeg.get_ffmpeg_exe()
    out.parent.mkdir(parents=True, exist_ok=True)
    subprocess.run([ffmpeg, "-hide_banner", "-loglevel", "error", "-y", "-ss", f"{t:.3f}", "-i", str(clip),
                    "-frames:v", "1", str(out)], check=True)


def cmd_collect(clip_id: str) -> None:
    entry = CLIPS_BY_ID[clip_id]
    deliveries = load_deliveries()
    if clip_id in deliveries:
        print(f"{clip_id}: already collected -> {deliveries[clip_id]['file']}")
        return
    used = {v["taskId"] for v in deliveries.values()}
    want = norm_prompt(entry["prompt"])
    cands = [t for t in tasks() if t.get("kind") == "video" and t.get("state") == "delivered"
             and t.get("id") not in used and t.get("media") and Path(t["media"]).exists()
             and norm_prompt(t.get("prompt", "")) == want]
    if not cands:
        print(f"{clip_id}: no delivered task matching the plan prompt yet")
        raise SystemExit(2)
    task = max(cands, key=lambda t: t.get("createdAt", 0))
    RAW_DIR.mkdir(parents=True, exist_ok=True)
    dest = RAW_DIR / f"{clip_id}.mp4"
    shutil.copyfile(task["media"], dest)
    deliveries[clip_id] = {
        "taskId": task["id"], "libraryFile": Path(task["media"]).name, "file": f"clips/raw/muse/{clip_id}.mp4",
        "accountLabel": task.get("accountLabel"), "accountId": task.get("accountId"),
        "generationMs": task.get("durationMs"), "createdAt": task.get("createdAt"), "threadUrl": task.get("threadUrl"),
        "bytes": dest.stat().st_size, "sha256": __import__("hashlib").sha256(dest.read_bytes()).hexdigest(),
    }
    save_deliveries(deliveries)
    print(f"{clip_id}: collected {task['id']} from {task.get('accountLabel')} -> {dest.name} ({dest.stat().st_size} bytes)")


def cmd_clipref(clip_id: str, t: float | None) -> None:
    entry = CLIPS_BY_ID[clip_id]
    ref = entry["ref"]
    if not ref.startswith("clip:"):
        print(f"{clip_id}: plan ref is {ref}, not a clip ref")
        return
    src_id = ref.split(":", 1)[1]
    src = RAW_DIR / f"{src_id}.mp4"
    if not src.exists():
        print(f"missing source clip {src}")
        raise SystemExit(2)
    dur = ffprobe_duration(src)
    when = dur - 0.05 if t is None else max(0.0, min(dur - 0.05, t))
    out = REF_DIR / f"{clip_id}-clipref.png"
    extract_frame(src, when, out)
    print(f"{clip_id}: clip reference {out.name} from {src_id}.mp4 @ {when:.2f}s")
    # recording the chosen frame time makes the pipeline reproducible
    times_path = WORK / "muse-ref-times.json"
    times = json.loads(times_path.read_text(encoding="utf-8")) if times_path.exists() else {}
    times[clip_id] = {"sourceClip": src_id, "time": round(when, 3), "duration": round(dur, 3)}
    times_path.write_text(json.dumps(times, indent=2), encoding="utf-8")


def cmd_sheet(clip_ids: list[str], count: int = 12) -> None:
    out_dir = WORK / "clip-review"
    out_dir.mkdir(parents=True, exist_ok=True)
    for cid in clip_ids:
        src = RAW_DIR / f"{cid}.mp4"
        if not src.exists():
            print(f"missing {src}")
            continue
        dur = ffprobe_duration(src)
        frames = []
        tmp = out_dir / f"_{cid}"
        for i in range(count):
            t = min(dur - 0.06, max(0.0, dur * i / (count - 1)))
            p = tmp / f"f{i:02d}.jpg"
            extract_frame(src, t, p)
            im = Image.open(p).convert("RGB")
            im.thumbnail((360, 360))
            frames.append((t, im))
        cols = 4
        rows = (count + cols - 1) // cols
        tw = max(im.width for _, im in frames)
        th = max(im.height for _, im in frames)
        sheet = Image.new("RGB", (cols * (tw + 6) + 6, rows * (th + 22) + 6), (24, 24, 24))
        from PIL import ImageDraw
        draw = ImageDraw.Draw(sheet)
        for i, (t, im) in enumerate(frames):
            x = 6 + (i % cols) * (tw + 6)
            y = 6 + (i // cols) * (th + 22)
            sheet.paste(im, (x, y))
            draw.text((x + 4, y + th + 4), f"{cid} @ {t:.2f}s", fill=(240, 240, 240))
        out = out_dir / f"{cid}.jpg"
        sheet.save(out, quality=88)
        shutil.rmtree(tmp, ignore_errors=True)
        print(f"sheet: {out}")


def cmd_next() -> None:
    deliveries = load_deliveries()
    for c in CLIPS:
        if c["id"] in deliveries:
            continue
        rp = ref_path(c)
        if not rp.exists():
            print(f"WAIT {c['id']}: reference {rp.name} missing")
            continue
        print(f"NEXT {c['id']}\nref: {rp}\nprompt: {c['prompt']}")
        return
    print("nothing left to generate")


def main() -> None:
    ap = argparse.ArgumentParser()
    sub = ap.add_subparsers(dest="cmd", required=True)
    sub.add_parser("specials")
    sub.add_parser("list")
    sub.add_parser("next")
    p = sub.add_parser("collect"); p.add_argument("clip"); p.add_argument("task", nargs="?")
    p = sub.add_parser("clipref"); p.add_argument("clip"); p.add_argument("t", nargs="?", type=float)
    p = sub.add_parser("sheet"); p.add_argument("clips", nargs="+"); p.add_argument("--count", type=int, default=12)
    p = sub.add_parser("lastframe"); p.add_argument("clip"); p.add_argument("t", type=float); p.add_argument("out")
    args = ap.parse_args()
    if args.cmd == "specials":
        from special_refs import main as special_main
        special_main()
    elif args.cmd == "list":
        from muse_plan import main as plan_main
        sys.argv = [sys.argv[0]]
        plan_main()
    elif args.cmd == "next":
        cmd_next()
    elif args.cmd == "collect":
        cmd_collect(args.clip)
    elif args.cmd == "clipref":
        cmd_clipref(args.clip, args.t)
    elif args.cmd == "sheet":
        cmd_sheet(args.clips, args.count)
    elif args.cmd == "lastframe":
        src = RAW_DIR / f"{args.clip}.mp4"
        extract_frame(src, args.t, Path(args.out))
        print(f"wrote {args.out}")


if __name__ == "__main__":
    main()
