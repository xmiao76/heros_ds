# Production archive — Duel on Huarong Road

This folder keeps the production sources behind the shipped static game: master
images, the original Muse image-to-video clips, reference sheets, processing
scripts, generation prompts and asset credits. **Nothing in this folder is
copied into `dist/`** — the game only ships the processed WebP atlases, the
graded arena image and procedural audio.

## Layout

| Path | Contents |
| --- | --- |
| `masters/` | Original full-resolution productions from `gpt-image-2` (Guan Yu, Lü Bu, empty clearing). `masters.json` records prompts, dimensions and SHA-256. |
| `clips/raw/muse/` | Original 4 s, 960×960 MP4 clips generated with Muse image-to-video (`clips.json` records task IDs, prompts and settings). |
| `reference-sheets/<fighter>/<action>.png` | Numbered reference sheets (one per animation) built from the final playable frames, with tick offsets and frame durations. Video-derived actions show the keyed clip frames. |
| `processing/` | Reproducible pipeline scripts (see below). |
| `VIDEO_PROVIDER_PROBE.md` | Record of the Grok video provider probe (HTTP 403 spending limit) and the pivot to Muse. |
| `ASSET_CREDITS.md` | Credits, licences and provenance. |
| `work/` | Intermediates (extracted frames, keyed frames, rig layers, JSON metadata). Git-ignored; recreated by the scripts. |

## Processing pipeline (order matters)

Environment used: Python 3.12 from `C:/Users/qiyu0/AppData/Local/DeepSeekSuperagent/game-tools/.venv`
(pins in `processing/requirements-lock.txt`: Pillow 13, numpy 2.5, scipy 1.18,
imageio-ffmpeg 0.8.1). Run from the repository root:

```powershell
$py = 'C:/Users/qiyu0/AppData/Local/DeepSeekSuperagent/game-tools/.venv/Scripts/python.exe'
& $py production-archive/processing/prep_refs.py      # masters -> cutouts, padded square video refs, graded arena -> public/assets/arena
& $py production-archive/processing/rig_layers.py     # cutouts -> layered textured rigs -> work/rig/<fighter>/*.png + layers.json
& $py production-archive/processing/video_clips.py    # Muse MP4 -> keyed, anchored animation frames -> work/clips/*-anim/
& $py production-archive/processing/build_assets.py   # rigs + video frames -> WebP atlases, Phaser atlas JSON, src/game/generated/animations.json, reference sheets
```

### 1. Masters → video references and arena (`prep_refs.py`, `keyutil.py`)

* Chroma-key masters (magenta `#FF00FF` for Guan Yu, green `#00FF00` for Lü Bu)
  with a channel-dominance keyness metric, soft alpha, colour unmixing and despill.
* Cutouts are re-composed onto flat key backgrounds with an 80 % height / 88 %
  width safe area to give the image-to-video model room for weapon swings.
* The arena master (1672×941) is resized to 1280×720 and 1920×1080, graded with a
  baked cinematic vignette and saved as WebP (q86 / q84). Baking the vignette avoids
  a full-screen CSS gradient composited over the canvas every frame.

### 2. Textured rigs (`rig_layers.py`, `rig_render.py`, `rig_animations.py`)

The accepted master cutouts are split with hand-authored polygons into layers:

* Guan Yu (frame 580×520, anchor 290,475, scale 0.27): `cape`, `leg_back`, `leg_front`, `torso`, `head`, `weapon_arms`.
* Lü Bu (frame 660×560, anchor 330,522, scale 0.33): `cape`, `leg_back`, `leg_front`, `torso`, `free_arm`, `head`, `weapon_arm`.

Pixels hidden under a foreground layer at rest are inpainted in the under-layer
(push-pull pyramid fill) so moving a limb never reveals a ghost copy; the rest
pose stays pixel-exact because only actually occluded pixels are filled.
Layers are composited with premultiplied-alpha affine transforms (bicubic) around
per-layer pivots. `rig_animations.py` holds the rig pose functions for all 39 actions
(every attack, hit reaction, knockdown, recovery, victory and defeat pose), their frame
sampling and event markers (`contact`, `whoosh`, `warn`, `land`, …). Every animation's
duration equals the combat simulation's state duration so hit ticks line up with
contact frames. `build_assets.py` substitutes the Muse-derived frames for
`dragon_burst` and `broad_swing`; the other 37 actions ship the rig frames.

### 3. Muse video clips → playable frames (`video_clips.py`)

The two Muse clips were decoded at 12 fps with FFmpeg (imageio-ffmpeg), keyed,
scaled and anchored onto the same canonical frame canvases as the rigs, then
resampled onto the simulation's tick timeline using the time anchors in
`video_clips.CLIPS`. Result:

| Fighter | Animation | Clip | Frames | Clip time → ticks |
| --- | --- | --- | --- | --- |
| Guan Yu | `dragon_burst` (46 ticks) | `guan-yu-slash-01.mp4` | 41 | 0.30 s → 0, 1.50 s → 17, 1.75 s → 21 (contact at tick 18), 3.75 s → 46 |
| Lü Bu | `broad_swing` (84 ticks) | `lu-bu-swing-01.mp4` | 38 | 0.70 s → 0, 1.95 s → 40, 2.08 s → 42 (contact tick 42), 3.85 s → 84 |

Keying for clips uses `low=0.12`, `high=0.34` and removes isolated key-noise islands
(< 48 px). Anchor/scale values are recorded in `work/clips/<fighter>-anim/anim-<anim>.json`
and mirrored in `build_assets.py` output. All other actions are rig-rendered.

### 4. Atlases and manifests (`build_assets.py`)

* Frames of every animation are packed unchanged (fixed canvas, pivot preserved)
  into transparent WebP atlas pages (q82): Guan Yu `gy-0..3.webp` (4060×3640 for the
  full pages, 4060×1040 for the last one), Lü Bu `lb-0..3.webp` (3960×3920 each), all
  under the WebGL 4096 px limit.
* Each page gets a Phaser atlas JSON (`frames`, `animations`, `meta`).
* `src/game/generated/animations.json` records for every animation: loop flag,
  total ticks, source (`rig` or `muse-video`), per-frame keys with tick offsets and
  durations, frame→atlas map, pivot (anchor) and event markers with frame index and ms.
* Reference sheets are written to `production-archive/reference-sheets/`.

## Gameplay timing data lives in code, not in the archive

Combat timings, ranges, hit ticks and AI parameters are in `src/game/constants.ts`
and `src/game/sim/moves.ts`; the animation tables in `rig_animations.py` mirror
their state durations (unit tests verify hit ticks on the simulation side, and the
atlas manifests carry the matching contact markers).

## Known limitations

* Image-to-video was unavailable on Grok (HTTP 403, no credits); Muse produced two
  clips from the remaining weekly quota. Only `dragon_burst` and `broad_swing` are
  video-derived; every other action uses the matching textured rig built from the
  same masters. No video-derived walk, jump, hit, knockdown or end-pose clips exist.
* Video-derived clips are compressed to fit the simulation durations (~3–5.5×
  real-time), which reads as fast, weighty attacks; frames include baked motion
  blur on the fastest smear frames.
* Rig rotations can expose the inpainted torso region briefly on the largest
  weapon swings; it reads as a dark cloth/armour shadow at game scale.
