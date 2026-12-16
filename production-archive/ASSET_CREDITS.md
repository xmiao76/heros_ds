# Asset credits and provenance — Duel on Huarong Road (second build)

Everything shipped in `dist/` was produced for this project. No third-party artwork, sprite
packs, sound effects, music recordings, fonts or video footage are included, and no runtime
AI or network service is used by the game.

## Visual masters

| File | Subject | Model / provider | Record |
| --- | --- | --- | --- |
| `masters/guan-yu-master.png` | Guan Yu full-body plate on flat `#FF00FF` | `gpt-image-2` via the ChatGPT subscription (`image_generate`) | `masters.json` |
| `masters/lu-bu-master.png` | Lü Bu full-body plate on flat `#00FF00` | `gpt-image-2` via the ChatGPT subscription (`image_generate`) | `masters.json` |
| `masters/clearing-background-master.png` | Empty Huarong Road woodland clearing (16:9) | `gpt-image-2` via the ChatGPT subscription (`image_generate`) | `masters.json` |

Prompts, dimensions and SHA-256 checksums are archived in `masters.json`.

## Motion clips

- **33 original clips** (`clips/raw/muse/*.mp4`, 960×960, 4.0 s, 24 fps) were generated with
  **Muse Video image-to-video** (`muse.ai`) through the `muse_draw_video` tool using the
  account `xmiao76@gmail.com` (Power plan, free weekly quota; usage went from 0 % to 12 % over
  the 31 delegated clips plus two earlier probe clips). No purchases, upgrades, other
  providers or billing changes were made.
- Each clip shows one action, starting from the archived character reference plate
  (`work/refs/guan-yu-ref.png` or `lu-bu-ref.png`). Three chained clips start from a frame
  extracted from another clip of this same build: `gy-getup` from `gy-knockdown`, `gy-thrown`
  from `gy-grabbed`, and `lb-getup` from `lb-knockdown` (`clips/refs/`).
- Per-clip prompts, accounts, task IDs, generation times, byte sizes and SHA-256 checksums are
  recorded in `clips.json` and `work/clip-log/<clipId>.json`; the 30 prompts of the delegated
  batch are in `CLIP_BRIEF.md` and the extra `lb-rush-charge` prompt is in its clip log.
- **No third-party video or film footage is used.** *Stage 9 of Warriors of Fate* and the
  *Red Cliffs Ablaze* production work are cited in `requirements.md` only as setting, camera
  and tone references; no frames, audio or designs were copied from them.

## Audio

All sound effects and music are original and **synthesised at runtime with the Web Audio
API** in `src/game/audio.ts` (oscillators, filtered noise, a small procedural war-drum /
plucked-string score). No audio files, samples or recordings are shipped.

## Fonts

The interface uses system fonts already installed on the player's machine (primarily
Palatino Linotype / Book Antiqua / Georgia for display text and Bahnschrift / Segoe UI for
labels). No font files are bundled.

## Software

- **Phaser 3.90.0** (MIT) — rendering; **Vite** (MIT) — build; **TypeScript** (Apache-2.0).
- **Vitest** (MIT) and **Playwright-core** (Apache-2.0) — tests only.
- Processing pipeline only (not shipped): Pillow, NumPy, SciPy, imageio-ffmpeg (FFmpeg
  binary). Reproducibility pins are in `processing/requirements-lock.txt`.

## Production

Design, code, prompts, tests, verification and documentation were produced for the ticket
`xmiao76/heros_ds#4` ("Second try requirement — redo from scratch") by an automated
DeepSeek Superagent worker (`xmiao08`). The production archive is not copied into the game
build.
