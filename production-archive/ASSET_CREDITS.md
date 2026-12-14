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

## Motion clips — Muse image-to-video (`muse_draw_video`, muse.ai)

Generated on 2026-12-14 from the padded references `work/refs/guan-yu-ref.png` and
`work/refs/lu-bu-ref.png` (derived from the masters). Settings: 960×960, 4.0 s.
Task identifiers and prompts are in `clips.json` and `clips/raw/muse/`.

| File | Task | Used for |
| --- | --- | --- |
| `clips/raw/muse/guan-yu-slash-01.mp4` | `muse-mxnqdm69-3va7wf` | Guan Yu `dragon_burst` (41 video frames) |
| `clips/raw/muse/lu-bu-swing-01.mp4` | `muse-mxnqft06-5e8xq0` | Lü Bu `broad_swing` (38 video frames) |

Muse free-plan weekly quota was used (the quota panel showed 93 % used before the
second clip, and each generated clip consumed the account's weekly allowance); no
purchases or billing changes were made. Grok Imagine Video was probed twice and rejected
with HTTP 403 `personal-team-blocked:spending-limit` (see `VIDEO_PROVIDER_PROBE.md`).

## Rig layers, animations, atlases, audio

* Layer extraction, inpainting, 2D rig animation, frame sampling, atlasing and
  reference sheets: original work produced by the scripts in `processing/`.
* Sound effects and score (`src/game/audio.ts`): 100 % procedural Web Audio
  synthesis written for this project; no recordings or samples.
* Interface fonts: system font stacks only (Palatino Linotype/Georgia serif and
  Segoe UI/system sans); nothing downloaded or embedded.

## Software

Phaser 3.90.0 (MIT), Vite 8, TypeScript 5.9, Vitest 5, Playwright-core 1.66 (tests
only); Python pipeline with Pillow, numpy, scipy and imageio-ffmpeg (pins in
`processing/requirements-lock.txt`). Their licences belong to their respective
authors.
