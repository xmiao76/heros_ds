# Production archive — Duel on Huarong Road (second build)

This folder preserves everything needed to audit and regenerate the shipped visuals:
master images, original Muse motion clips, extracted chained references, review sheets,
reference sheets, processing scripts, generation prompts and checksums. **Nothing in this
folder is copied into `dist/`** — the game ships only processed WebP atlases, the graded
arena background and procedural audio code.

## Layout

| Path | Contents |
| --- | --- |
| `masters/` | Full-resolution `gpt-image-2` masters: Guan Yu (flat magenta), Lü Bu (flat green) and the empty Huarong Road clearing. `masters.json` records prompts, model, dimensions, byte size and SHA-256. |
| `clips/raw/muse/` | 33 original 960×960, 4 s MP4 clips from Muse image-to-video (`muse_draw_video`), one per generated action. `clips.json` records account, task ID, prompt, reference, generation time, bytes and SHA-256 for every clip. |
| `clips/refs/` | First-frame references extracted from this build's own clips for the three chained actions (`gy-getup`, `gy-thrown`, `lb-getup`). |
| `CLIP_BRIEF.md` | Exact prompts and archiving rules for the 30 delegated actions. The extra `lb-rush-charge` prompt is stored in its clip log. |
| `reference-sheets/<fighter>/<action>.png` | Numbered contact sheets of the final playable frames with tick offsets, clip times and contact/active/release markers. |
| `processing/` | Reproducible Python pipeline (see below), `animation_config.json`, and pinned package versions. |
| `work/` | Intermediates (git-ignored): `refs/` reference plates, `clip-log/` per-clip metadata, `clip-review/` raw-clip review sheets, `pipeline/final-frames/` canonical frames. |
| `VIDEO_PROVIDER_PROBE.md` | Media provider notes: what was verified, which account was used and how quota moved. |
| `ASSET_CREDITS.md` | Credits, licences and provenance summary. |
| `asset-build.json`, `masters.json`, `clips.json` | Machine-readable provenance for the final build. |

## Regenerating the shipped assets

Use the game-tools Python 3.12 environment (pins in `processing/requirements-lock.txt`:
Pillow 13, NumPy 2.5, SciPy 1.18, imageio-ffmpeg 0.8.1). Run from the repository root:

```powershell
$py = 'C:/Users/qiyu0/AppData/Local/DeepSeekSuperagent/game-tools/.venv/Scripts/python.exe'
& $py production-archive/processing/prep_refs.py        # masters -> cutouts, reference plates, graded arena, cast check
& $py production-archive/processing/build_assets.py     # clips -> canonical frames -> WebP atlases + manifest + sheets
& $py production-archive/processing/write_provenance.py # masters.json + clips.json checksums
```

Helper scripts: `review_clips.py` (fast raw-clip review sheets), `last_frame.py` (chained
reference extraction), `assetlib.py` (chroma key, premultiplied resize, canvas placement).
Raw clips are generated outside the Python pipeline with `muse_draw_video`; they are
archived under `clips/raw/muse/` and are the reproducible inputs.

### 1. Masters → cutouts and reference plates (`prep_refs.py`)

- Masters are keyed with a channel-dominance flood fill: background-coloured regions
  connected to the canvas border become transparent, while closed key-coloured holes inside
  the subject are removed separately by an "almost pure key" threshold. This preserves thin
  blade highlights and motion-blurred armour that a global colour threshold would punch
  through. Edge pixels are colour-unmixed and despilled.
- Reference plates place each cutout on its flat key colour at 80 % height with generous
  margins (Guan Yu on `#FF00FF`, Lü Bu on `#00FF00`).
- The clearing master is cropped to exact 16:9, graded with a subtle contrast lift and
  vignette, and exported as `clearing-1280.webp` and `clearing-1920.webp`.
- `work/cast-check-1280.png` shows both keyed masters at game scale over the graded arena.

### 2. Clips → playable frames (`build_assets.py`, `animation_config.json`)

- **33 clips → 39 playable animations** (20 Guan Yu, 19 Lü Bu). Some clips are sampled twice
  for different phases of an action: `lb-rush-charge` → charge + recovery, `lb-grab-windup` →
  reach + whiff recovery, `lb-knockdown` → knockdown + defeat, `gy-knockdown` → knockdown +
  defeat, `gy-getup` → getup, `gy-thrown` → flight + lying-after-throw, `gy-jump` → jump + landing.
- Every clip is keyed per frame in chroma space (same keyer as the masters), downscaled
  before keying to the canonical size, and placed on a fixed transparent canvas using one
  calibration per clip (scale and offset computed from its reference-like calibration frame,
  or inherited from the source clip for chained actions). Per-animation anchors map clip
  time to simulation ticks, so contact poses line up with the simulation's hit ticks.
- Frames are sampled onto the 60 Hz combat timeline (`step` ticks, duplicate source frames
  collapsed), packed into transparent WebP atlas pages (≤ 4096 px), and written with Phaser
  atlas JSON and per-frame timings/pivots/event markers into
  `src/game/generated/animations.json`.
- Reference sheets in `reference-sheets/` show every final frame with tick, clip time and
  contact / active / release markers.

## Motion clip generation

All clips were generated in this build with `muse_draw_video`, account
`xmiao76@gmail.com` (Power plan; free weekly quota went from 0 % to 12 %). Two probe clips
(`gy-idle`, `gy-attack1`) were generated first manually; the remaining 30 prompts in
`CLIP_BRIEF.md` plus the extra `lb-rush-charge` were generated sequentially by a media runner
subagent. Every action succeeded on its first attempt (no retries, no `_failures.json`); all
returned 960×960 / 4.0 s. The log for every clip is in `work/clip-log/<clipId>.json` and is
merged into `clips.json` with recomputed checksums.

## Known limitations

- Muse image-to-video is not a strictly locked camera: several clips slowly zoom or re-frame
  the subject, and the model redraws costume and weapon details slightly differently from
  the master and from clip to clip. Per-clip calibration normalises the starting frame;
  residual in-clip drift and small seam changes between chained states remain.
- Clip windows are time-compressed to fit readable 0.3–1.6 s combat timings; the fastest
  actions (dash, hit reactions, knockdowns, jump kick) are noticeably faster than the
  source video.
- Fast motions contain motion blur (weapon sweeps, falls) which can read as soft/haloed
  edges after keying.
- `lb-getup` starts from the last frame of `lb-knockdown` in which Lü Bu's halberd lies mostly
  outside the plate; his get-up therefore brings the halberd back into frame rather than
  starting with the entire weapon visible.
- The generated `gy-victory`, `lb-victory`, `lb-phase-shift`, `lb-spin` and `lb-spin-windup`
  clips zoom closer to the character than their starting frames; they were calibrated on a
  later frame so the main pose stays at canonical size, and the victory/phase-shift clips
  start after their zoomed framing settles.
- Audio is synthesised and was verified for playback/mute/cue scheduling, not judged by ear
  in this environment.
