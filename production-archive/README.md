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
| `clips/raw/muse/` | 37 original 960×960, 4 s MP4 clips from Muse image-to-video (`muse_draw_video`): the 33-clip first pass plus four review-driven retries (`lb-grab-hold-a2`, `lb-broad-swing-a2`, `lb-broad-swing-a3`, `lb-grab-hold-a3`). `clips.json` records account, task ID, prompt, reference, generation time, outcome, bytes and SHA-256 for every clip, including rejected attempts. |
| `clips/refs/` | First-frame references extracted from this build's own clips for the three chained actions (`gy-getup`, `gy-thrown`, `lb-getup`). |
| `CLIP_BRIEF.md` | Exact prompts and archiving rules for the 30 delegated actions. The extra `lb-rush-charge` prompt is stored in its clip log. |
| `reference-sheets/<fighter>/<action>.png` | Numbered contact sheets of the final playable frames with tick offsets, clip times and contact/active/release markers. |
| `reference-sheets/rig-fallback/` | Review sheets of the failed Broad Swing and Grab Hold generation attempts kept for the rig-fallback audit trail. |
| `processing/` | Reproducible Python pipeline (see below), `animation_config.json`, `postprocess.py` (settle blends + halberd rig fallback), `rigs/broadswing.json` (rig keys/erasers), and pinned package versions. |
| `work/` | Intermediates (git-ignored): `refs/` reference plates, `clip-log/` per-clip metadata, `clip-review/` raw-clip review sheets, `pipeline/final-frames/` canonical frames. |
| `VIDEO_PROVIDER_PROBE.md` | Media provider notes: what was verified, which account was used and how quota moved. |
| `ASSET_CREDITS.md` | Credits, licences and provenance summary. |
| `asset-build.json`, `masters.json`, `clips.json` | Machine-readable provenance for the final build, including per-animation post-processing (`settle`, `rigWeapon`) and the failed retry clips. |

## Regenerating the shipped assets

Use the game-tools Python 3.12 environment (pins in `processing/requirements-lock.txt`:
Pillow 13, NumPy 2.5, SciPy 1.18, imageio-ffmpeg 0.8.1). Run from the repository root:

```powershell
$py = 'C:/Users/qiyu0/AppData/Local/DeepSeekSuperagent/game-tools/.venv/Scripts/python.exe'
& $py production-archive/processing/prep_refs.py        # masters -> cutouts, reference plates, graded arena, cast check
& $py production-archive/processing/build_assets.py     # clips -> canonical frames -> post-process -> WebP atlases + manifest + sheets
& $py production-archive/processing/write_provenance.py # masters.json + clips.json checksums
```

Helper scripts: `review_clips.py` (fast raw-clip review sheets), `last_frame.py` (chained
reference extraction), `assetlib.py` (chroma key, premultiplied resize, canvas placement),
`postprocess.py` (settle blends and the Broad Swing halberd-rig fallback). Raw clips are
generated outside the Python pipeline with `muse_draw_video`; they are archived under
`clips/raw/muse/` and are the reproducible inputs.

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

- **33 first-pass clips → 39 playable animations** (20 Guan Yu, 19 Lü Bu); after review,
  `lb-grab-hold-a3` replaced the grab-hold clip and the three earlier retry attempts
  (hold-a2, Broad Swing-a2/a3) were archived as rejected, for 37 Muse clips in
  `clips/raw/muse/` in total. Some clips are sampled twice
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
- **Post-processing (`postprocess.py`).** After clip frames are keyed and calibrated:
  - `settle` crossfades the last ticks of the four-attack recovery (and Dragon Burst)
    into the `idle` ready pose, so one-shot actions end where the idle loop starts.
  - `rigWeapon` is the documented textured-rig fallback for **Broad Swing** after three
    unsuitable Muse attempts. Three clips (`lb-broad-swing`, `-a2`, `-a3`) preserved
    body motion but lost the fangtian huaji's spear tip/two crescent blades during the
    swing. The body, cape and plumes of the first clip are kept; a morphological body mask
    plus hand-keyed erasers for the residual swing/recovery pixels (ticks 60–72) removes the
    malformed weapon, and a single clean fangtian halberd cutout from the clip's intact first frame is
    re-projected on every frame around its grip notch using the hand-keyed keyframes in
    `processing/rigs/broadswing.json`. The rig also sets `mirrorBody`: the source clip's
    body/cape/plume performance was generated facing right while the boss base faces left,
    so only the masked body layer is mirrored about the canvas centre; the hand-keyed
    fangtian layer keeps its original contact coordinates and still sweeps left into the
    target. After a G1 review, the windup/recovery grip keys were re-keyed to the mirrored
    body's hand positions (early keys at ticks 6/9/12/15 and recovery keys from tick 69 to
    96; contact keys 36–48 unchanged) so the halberd stays held throughout, not just at
    contact. A second G1 review found the source cutout's hand-occlusion gap split the
    head from the shaft in recovery; `_repair_weapon_gap` now interpolates the missing
    lower-shaft rows inside the shaft column band so the rig is one continuous halberd,
    and the recovery anchors follow the actual mirrored hands (t72–96) so its lower shaft
    covers the original pole remnant; a mirrored-polyline eraser (`erasePolylinesMirrored`,
    ticks 84–96) removes that leftover original pole from the body layer so only the rig
    halberd remains. No generated character art is redrawn; the failed weapon region is replaced by
    the rig and the body is reflected for facing. Failed attempts and review sheets are
    preserved under `clips/raw/muse/*-a2/a3.mp4` and `reference-sheets/rig-fallback/`.
- `grabHold` uses the accepted third attempt `lb-grab-hold-a3`: a wide full-body shot in
  which Lü Bu's boots, plumes and the whole fangtian halberd stay inside the frame while his
  free arm extends horizontally and holds. It is deterministically **mirrored**
  (`"mirror": true`) after keying so the free arm reaches toward the boss's base facing
  (screen-left); the calibration anchor is expressed in mirrored coordinates. The previous
  `lb-grab-hold-a2` was rejected after review because Muse zoomed in and cropped the legs and
  halberd at the source-frame bottom; it is kept only as an archived attempt. The simulation
  holds Guan Yu at the hand's 204 px reach.
- Reference sheets in `reference-sheets/` show every final frame with tick, clip time and
  contact / active / release markers (after post-processing).

## Motion clip generation

All clips were generated in this build with `muse_draw_video`, account
`xmiao76@gmail.com` (Power plan; free weekly quota went from 0 % to 14 %). Two probe clips
(`gy-idle`, `gy-attack1`) were generated first manually; the remaining 30 prompts in
`CLIP_BRIEF.md` plus the extra `lb-rush-charge` were generated sequentially by a media runner
subagent. All 33 returned 960×960 / 4.0 s. After the independent review, three targeted
retries were generated on the same account: `lb-grab-hold-a2` (later rejected: Muse zoomed
in and cropped legs/halberd), `lb-broad-swing-a2` + `lb-broad-swing-a3` (both rejected for
weapon continuity, which triggered the Broad Swing rig fallback above), and a third
grab-hold attempt `lb-grab-hold-a3` (accepted: static wide framing, arm held out, intact
halberd). `muse_draw_video` selected account `xmiao08@gmail.com` for the last attempt (its
weekly quota was nearly exhausted at 98 %; no purchase was made). The log
for every clip is in `work/clip-log/<clipId>.json` and is merged into `clips.json` with
recomputed checksums and `usedFor` mappings (rejected attempts have empty `usedFor`).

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
- **Broad Swing weapon is a rig fallback.** The body/cape motion and intact first-frame
  fangtian cutout are from the Muse clip, but the halberd head, shaft registration and
  hand-keyed erasers are a 2D rig (`rigs/broadswing.json`) because Muse lost the
  three-pronged halberd head in all three attempts. The weapon can look slightly more
  "pasted" than in untouched footage (notably the grip-notch gap and the 60→72 recovery
  swing), and the rig keys are hand-keyed at 3-tick intervals. Other boss actions
  (Rolling Rush, Spinning Breakaway, phase shift) still use untouched Muse footage where
  fast rotations can redraw the halberd head smaller/differently for a few frames; this is
  a known residual limitation of the video source, not a rig.
- `lb-grab-hold-a3` stays wide-framed and fully in-frame for all sampled frames
  (bbox y108–886, x250–744 of 960) and holds the extended arm from about 1.8 s; it is
  mirrored in processing. The two earlier hold attempts are archived rejected artifacts
  (a1 never fully extended; a2 was zoomed/cropped).
- `lb-getup` starts from the last frame of `lb-knockdown` in which Lü Bu's halberd lies mostly
  outside the plate; his get-up therefore brings the halberd back into frame rather than
  starting with the entire weapon visible.
- The generated `gy-victory`, `lb-victory`, `lb-phase-shift`, `lb-spin` and `lb-spin-windup`
  clips zoom closer to the character than their starting frames; they were calibrated on a
  later frame so the main pose stays at canonical size, and the victory/phase-shift clips
  start after their zoomed framing settles.
- Audio is synthesised and was verified for playback/mute/cue scheduling, not judged by ear
  in this environment.
