# Asset credits and provenance — Duel on Huarong Road

All game content in this repository was produced for this project on 2026-12-14.
No third-party art, sprite packs, audio samples, music or fonts are bundled.

## Original designs and direction

* Game concept and requirements: `requirements.md` (owner: xmiao76).
* Visual direction: live-action historical-war realism with the depth-movement
  duel rhythm of side-scrolling beat-'em-ups; Guan Yu (Green Dragon crescent blade)
  and Lü Bu (sky-piercer halberd) as public-domain historical/literary figures,
  rendered here as original, AI-assisted costume and character designs.

## Master images — `gpt-image-2` (ChatGPT subscription)

Generated through the harness native `image_generate` tool on 2026-12-14. The
exact prompts, dimensions and SHA-256 checksums are in `masters.json`.

| File | Subject |
| --- | --- |
| `masters/guan-yu-master.png` | Guan Yu full-body production master on flat `#FF00FF` |
| `masters/lu-bu-master.png` | Lü Bu full-body production master on flat `#00FF00` |
| `masters/clearing-background-master.png` | Empty Huarong Road woodland clearing background |

## Motion clips — Muse image-to-video (muse.ai)

Every animation of both fighters is now derived from a Muse image-to-video clip: **39
original MP4 files** in `clips/raw/muse/`. Each clip carries its own prompt (one action
per clip), account, task ID and checksum in `clips.json`; the reference images used as
first frames are archived in `clips/refs/` (with `ref-times.json` for frames extracted
from earlier clips).

| Account (free-plan weekly quota) | Clips kept | Notes |
| --- | --- | --- |
| `xmiao08@gmail.com` | 2 | First session: Guan Yu `dragon_burst`, Lü Bu `broad_swing`; quota 98 % used. |
| `xmiao76@gmail.com` (second account, per owner instruction) | 29 | All remaining actions for Guan Yu except two, plus Lü Bu's idle, walk, guard, rush windup, grab windup, spin windup, hit, knockdown, phase shift, victory and defeat; quota 78 % used after the last one. |
| `xmiao76@hotmail.com` | 8 | Chained Lü Bu actions (rush move/recover, grab hold/recover/throw, spin active/recover, get-up) once the gmail account was close to its limit, plus 5 retry generations; quota 25 % used. |

* Generation ran through the harness `muse_draw_video` tool after the dsh-muse-media
  plugin's v1.4.12 fix; during the earlier timeout bug, two clips were recovered from
  the Muse thread lightbox and two were generated through the plugin's own logged-in
  browser profile. Details and the timeout cause are recorded in
  `VIDEO_PROVIDER_PROBE.md`.
* Prompt texts, account labels, task IDs, thread URLs, byte counts and SHA-256 for all
  39 clips are in `clips.json`; the 37 prompts for the newly generated actions are in
  `processing/muse_plan.py`.
* No credits, upgrades, purchases or billing changes were made. Grok Imagine Video was
  probed twice and rejected with HTTP 403 `personal-team-blocked:spending-limit`
  (see `VIDEO_PROVIDER_PROBE.md`).

## Rig, timing tables, reference sheets, atlases, audio

* Layer extraction, inpainting, rig poses, the animation timing/event tables, the
  rig-pose reference images and all frame processing: original work produced by the
  scripts in `processing/` (Pillow, numpy, scipy, imageio-ffmpeg).
* Chained actions use frames extracted from earlier Muse clips (get-up from the lying
  end of a knockdown; Lü Bu's rush recovery from his run; spin recovery from the spin;
  grab recover from the extended reach before that source was replaced by a rig-pose
  reference). Timestamps are in `clips/refs/ref-times.json`.
* Sound effects and score (`src/game/audio.ts`): 100 % procedural Web Audio
  synthesis written for this project; no recordings or samples.
* Interface fonts: system font stacks only (Palatino Linotype/Georgia serif and
  Segoe UI/system sans); nothing downloaded or embedded.

## Software

Phaser 3.90.0 (MIT), Vite 8, TypeScript 5.9, Vitest 5, Playwright-core 1.66 (tests
only); Python pipeline with Pillow, numpy, scipy and imageio-ffmpeg (pins in
`processing/requirements-lock.txt`), plus Playwright-core for the fallback Muse driver
(`muse_drive.mjs`). Their licences belong to their respective authors.
