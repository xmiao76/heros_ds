# Duel on Huarong Road

> This is an experimental project developed by DeepSeek superAgent + DeepSeek 4.1 Flash 1214 model.

A single-player desktop browser game. You are **Guan Yu** on foot against **Lü Bu**, the sole computer-controlled boss, in one continuous duel in a woodland clearing on Huarong Road.

Built with **TypeScript, Vite and Phaser 3**. The shipped game is completely static: local assets, procedural Web Audio sound and music, no backend, no accounts and no runtime AI calls.

**Play it live:** <https://heros-ds.pages.dev/>

![Duel on Huarong Road — start screen](docs/screenshots/01-start-screen-1280x720.jpg)

## Run it

Requires Node.js 20.19+ (verified on Node 26) and npm.

```powershell
npm install
npm run dev        # development server at http://127.0.0.1:5173
npm run build      # type-check + production build into dist/
npm run preview    # serves dist/ at http://127.0.0.1:4173
```

`dist/` is a self-contained static site with relative asset paths and can be uploaded to any static host or sub-path. Open the page, press **Enter** and fight.

Append `?renderer=canvas` to the URL if WebGL is unavailable or software rendering is too slow; Phaser then uses its Canvas renderer.

## Controls

| Input | Action |
| --- | --- |
| **WASD** or **arrow keys** | Move horizontally and in depth. Horizontal movement sets Guan Yu's facing. |
| Double-tap **←** / **→** | Dash in that direction. |
| **J** during a dash | Shoulder Rush (guandao-led lunge, hits once). |
| **J** | Four-hit chain (5, 5, 6, 10 damage). The 4th hit knocks Lü Bu down. A miss or block breaks the chain. Press J during an attack to queue the next hit, or shortly after a confirmed hit to continue. |
| **K**, then **J** | Jump, then perform a stationary or moving jump kick (9 damage). |
| **J + K** (pressed together) | Dragon Burst: a briefly protected spinning strike (16 damage, knocks down). A landed hit costs Guan Yu 5 HP once and never drops him below 1 HP; a miss or block costs nothing. |
| **Enter** | Start · resume · retry. |
| **P** or **Esc** | Pause / resume. The pause overlay shows controls and a Restart duel option (**R** or button). |
| **M** | Toggle sound (all SFX and music; persisted locally). |

The interface, overlays, warnings and prompts are English.

## How the duel works

* **Opening:** the page opens directly on Guan Yu (left) and Lü Bu (right) just outside attack range, with both health bars, Lü Bu's 60 % and 30 % phase threshold markers, a short control guide and *Press Enter to fight*. Elapsed time, current combo and phase chips sit in the top HUD, clear of the action.
* **Arena:** one fixed, slightly elevated side view of the Huarong Road clearing (1280×720 logical canvas, 16:9, whole arena always in view). Fighters move in depth (`y` 500–644) with depth-sorted sprites, grounded shadows that shrink with jump height, dust and sparks. No other characters, mounts, waves, hazards, pickups, cutscenes or stages.
* **Simulation:** the fight runs on a strict 60 Hz fixed-timestep simulation (`FixedStepper`), independent of rendering frame rate. `DuelScene` measures real elapsed time and feeds it to the accumulator. Each attack window is a single tick (or a lingering window that can still only hit once) so damage lands once, on the tick of visible contact; the animation contact markers match those ticks.
* **Ground depth and jump height are checked separately:** attacks require overlapping depth lanes; jumps can clear ground-level moves (Rolling Rush, Grab, Spinning Breakaway and Broad Swing all have height limits).
* **Wake-up protection:** after a knockdown/get-up, the recovering fighter is invulnerable for 36 ticks; Dragon Burst also grants brief protection at the start of the spin. Protection is shown by a pale ring under the fighter.
* **Guan Yu's chain:** a hit confirms the next step; a miss or a block resets the chain. Hits 1–3 stagger a neutral Lü Bu, but Lü Bu's own attacks, guard and phase-shift stance have super armor against light hits — only the 4th chain hit and Dragon Burst knock him out of a move. Attacking Lü Bu's **guard from behind** bypasses it.
* **Lü Bu's three phases** (one continuous health bar, 240 HP; thresholds are remaining-HP ratios, triggered once each):
  * **Phase I (> 60 %):** approaches, uses *Broad Swing*, briefly *Guard*s, or commits to a straight *Rolling Rush*.
  * **Phase II (> 30 % up to 60 %):** adds *Grab and Throw* against a vulnerable, grounded Guan Yu at close range.
  * **Phase III (> 0 % up to 30 %):** adds *Spinning Breakaway* under pressure (recent hit, Guan Yu attacking/close for a while) and shortens idle gaps (24–40 ticks vs 54–84 in phase I).
  * Each threshold fires exactly once, changing stance (30-tick phase shift, queued behind hit-stun/knockdown when necessary) and raising the music intensity layer. Phase I moves always remain available.
  * Lü Bu never uses the same move three times in a row.
* **Lü Bu's moves** — every move has a distinct warning (label, ground telegraph, stance and sound) and a reachable escape, including at the arena corners:
  * *Broad Swing* — 42-tick warning, frontal 190 px arc, 14 damage. Escape: step out in depth, move out of reach/behind, or jump.
  * *Rolling Rush* — 40-tick warning, direction locked at warning start, 560 px/s straight rush up to 336 px (or the wall), 13 damage, 46-tick recovery. Escape: sidestep the depth lane (or jump); punish the recovery.
  * *Grab and Throw* — 36-tick warning, close range, 15 damage applied only once on landing. Escapes: step out of reach/depth, jump, be protected (Dragon Burst), or have Lü Bu knocked down. A missed grab leaves Guan Yu free to move and attack during the whiff recovery.
  * *Spinning Breakaway* — 34-tick warning, radial spin (150×62 ellipse), 14 damage and knockdown, 56-tick recovery (long punish window), 80-tick cooldown. Escape: leave the ellipse in depth or horizontally, or jump.
  * *Guard* — raises for 6 ticks, blocks frontal attacks for ticks 6–47, lowers until 62, then a 90-tick cooldown. Blocked hits deal no damage and break Guan Yu's chain/combo.
* **End and records:** the duel ends the moment either fighter reaches 0 HP; a same-tick double knockout is a **draw**. The results overlay shows the result, elapsed time, best combo, fastest victory, longest combo and **Enter to retry**. Retry restarts immediately in the same clearing with full health and all combat state reset. Fastest victory, longest combo and mute preference are saved in `localStorage`; when storage is unavailable (private mode, quota, throwing getters) the game keeps working with in-memory records.
* **Pause and focus:** `P`/`Esc` or window blur/visibility loss pauses the fight, clears held inputs, shows controls and a restart option, and requires an explicit resume (Enter, Esc/P or the Resume button). Timer and simulation stay frozen while paused.
* **Combo counter:** consecutive damaging hits by Guan Yu. It resets when an attack misses or is blocked, when Guan Yu is hit/grabbed/thrown, or after 3 s without a hit.
* **Audio:** all sounds are synthesised at runtime — distinct footsteps, dash, jump/land, light/heavy hits, blocks, grab/release/landing, a unique warning sound for each Lü Bu move, phase gong/horn, and victory/defeat stings. Music is a procedural war-drum/plucked-string score whose layers (bass pulse, denser percussion, cymbal wash, faster tempo) follow Lü Bu's phase. Audio starts on the first key gesture and never blocks gameplay if Web Audio is missing.

## Project layout

```
index.html                 stage + HUD + overlay DOM (authored in a 1280×720 space)
src/main.ts                Phaser bootstrap, stage scaling, debug hook
src/style.css              interface, HUD, overlays
src/game/constants.ts      tuning constants and move timings (60 Hz ticks)
src/game/sim/              pure deterministic simulation (no DOM, no Phaser)
  DuelSimulation.ts        state machines, hit resolution, AI, phases, events
  moves.ts                 Guan Yu chain frame data and move summaries
  PlayerController.ts      key sampling, J+K chord priority, double-tap dash
  FixedStepper.ts          60 Hz accumulator (render-rate independent)
  rng.ts, types.ts
src/game/render/animTypes.ts   animation manifest types + pure frame selection
src/game/generated/animations.json   built animation manifest (frames, ticks, events, pivots)
src/game/scene/DuelScene.ts      Phaser rendering, telegraphs, VFX, camera feedback
src/game/app.ts            mode state machine, keyboard, HUD/overlays, records
src/game/audio.ts          procedural Web Audio SFX and layered score
src/game/storage.ts        localStorage wrapper with in-memory fallback
public/assets/arena/       cleared arena background (WebP, vignette baked in)
public/assets/fighters/    transparent WebP sprite atlases + Phaser atlas JSON
tests/                     Vitest unit tests (simulation, controller, storage, balance)
e2e/                       Playwright browser verification suite
docs/                      verification report and captured screenshots
production-archive/        masters, Muse clips, reference sheets, processing scripts, credits, provenance
```

## Assets and animation production

All art, animation and audio were produced for this project; details, prompts,
task IDs and checksums are in [`production-archive/`](production-archive/README.md) and
[`ASSET_CREDITS.md`](production-archive/ASSET_CREDITS.md).

* **Masters:** full-body production images of Guan Yu and Lü Bu plus the empty clearing were generated with `gpt-image-2` (ChatGPT subscription, native `image_generate`), reviewed, and archived under `production-archive/masters/`.
* **Video-derived actions (all 39):** every animation of both fighters now comes from its own **Muse image-to-video** clip — 39 original MP4s archived in `production-archive/clips/raw/muse/` (one action per clip). Clips were generated from the padded master references, from rig-pose references for jump/land/grab poses, or from a frame of the preceding clip for chained actions (get-up after a knockdown, rush recovery after the run, spin recovery after the spin). Each clip is decoded with FFmpeg, chroma-keyed, calibrated against its reference, aligned to the canonical sprite canvas and sampled onto the combat tick timeline, with the visible contact aligned to the simulation's hit tick where applicable. Guan Yu's `dragon_burst` (41 frames, 46 ticks) and Lü Bu's `broad_swing` (38 frames, 84 ticks) come from the first session; the other 37 clips were generated afterwards on the second Muse account and, for the last chained Lü Bu actions and retries, the third account.
* **Rig:** the textured rig built from the same master cutouts is no longer rendered into the shipped atlases; it supplies the authoritative animation timing/event tables and the rig-pose reference images.
* **Atlases:** transparent WebP atlas pages (`gy-*`, `lb-*`), each with Phaser atlas JSON; `animations.json` holds per-frame timing, pivots and event markers.
* **Grok probe:** Grok Imagine Video rejected both attempts with HTTP 403 `personal-team-blocked:spending-limit` before Muse became available; the record (and the later Muse account switch + plugin timeout fix) is kept in `production-archive/VIDEO_PROVIDER_PROBE.md`.

## Checks and verification

```powershell
npm run typecheck                    # TypeScript strict check
npm test                             # Vitest unit / simulation tests
npm run build                        # type-check + production build
npm run preview                      # serve dist/ (keep running)
# in a second terminal:
node e2e/run-e2e.mjs                 # Chrome + Edge browser suite at 1280×720 and 1920×1080
node e2e/run-e2e.mjs --only=matrix   # subset: e.g. only the browser/viewport matrix
```

The current results, what each layer of testing proves, captured screenshots and
known limitations are recorded in [`docs/VERIFICATION.md`](docs/VERIFICATION.md).
Browser verification uses system Chrome and Edge through Playwright. This build
sandbox has no GPU acceleration, so the browser runs use software rendering and
reach roughly 20–30 rendered frames per second; the 60 Hz simulation therefore runs
slower than wall-clock there, while on a normal GPU-backed browser it tracks real
time. Unit tests verify the fixed-step logic directly at 60 Hz.

## Deployment

* **Live site:** <https://heros-ds.pages.dev/> — Cloudflare Pages project `heros-ds`, production branch `main`, account `a54824d70e220d541705c4aee789b08a`. The current production deployment is `b07b9b7e-74c3-4685-858c-0954505fc465` (<https://b07b9b7e.heros-ds.pages.dev>), built from `main` at commit `874453f` (merge of PR #2; its tree is identical to the tested commit `8c89ab4`). It was published on the owner's explicit instruction on 2026-12-15.
* **Earlier review preview (non-production):** <https://18a68c41.duel-on-huarong-road.pages.dev/> — a Preview deployment of the same build in the `duel-on-huarong-road` project (branch `preview-merged-8c89ab4`); that project has no production deployment.
* `npm run build` emits the static site to `dist/` (40 files, ~15 MB). To publish a new revision: build it, run the checks in [`docs/VERIFICATION.md`](docs/VERIFICATION.md), then deploy with Wrangler — `npx wrangler pages deploy dist --project-name=heros-ds --branch=main --commit-hash=<sha> --commit-message="..."` for production, or a non-`main` `--branch` for a version-specific preview URL. No environment variables, secrets, Functions or server code are needed.
* The live site was verified in real Chrome after deployment: load and assets, Enter start with audio, a real-keyboard exchange, pause/resume, the Victory overlay and Enter retry (14/14 checks; see [`docs/VERIFICATION.md`](docs/VERIFICATION.md)).
* Do not commit credentials, tokens or private content; none are required or present.

## Known limitations

* All 39 animations are video-derived; Muse image-to-video is not strictly camera-locked, so several clips slowly zoom/re-frame the character, and costume/weapon details are redrawn slightly differently from clip to clip (and from the masters). Very fast falls (knockdown clips) contain motion smear / a ghosted double exposure on a few frames.
* The 37 new clips are time-compressed (roughly 1.5–7×) to fit the simulation durations, so fast attacks read as fast; a few clips originally rendered as 10 s (victory poses, Lü Bu's spinning clip) are trimmed by their tick windows.
* Chained actions assembled from different generations can differ slightly in costume rendering at the state seam even though poses line up.
* Rig-pose references (jump, land, grabbed, grab hold/recover, throw recover) are upsampled rig renders; Muse redraws them, so their artifacts mostly disappear in the output.
* Browser verification in this sandbox ran under software rendering (no GPU); real-time feel at 60 fps was not observed in a GPU-backed browser here, although the simulation itself is tick-based and covered by unit tests.
* The live site is published manually from a local build (`dist/`) with Wrangler; the repository has no CI/CD workflows, so pushes to `main` do not trigger an automatic deployment.
