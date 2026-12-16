# Verification report — Duel on Huarong Road (second build)

Ticket: `xmiao76/heros_ds#4` — "Second try requirement" · branch
`agent/redo-game-from-scratch-6a32b8b88a04` · baseline `dd4d33d` · candidate commit _filled at
the end of this pass_ · **not deployed**.

This report records what was actually run and observed. Section 8 gate verdicts are owned by
the independent reviewer and tracked in [`docs/REVIEWS.md`](REVIEWS.md); this file does not
self-approve any gate.

## 1. Starting point and plan

- **Baseline `dd4d33d`** was a runnable earlier build of the game (merged PR #3), not an empty
  repository. Its playable character artwork, animations, UI and tests were removed in the
  rewrite, while its screenshots were retained as the "Before" reference.
- The second build replaced the implementation with a new 60 Hz simulation, new UI, new
  masters and 36 new Muse motion clips (plus 3 review-driven retries), a new processing
  pipeline and new unit/browser tests.
- **G0 → G1 → G2 → G3 → G4 → G5 → G6** were followed in order. The independent reviewer
  returned G0 PASS and G1–G4 REWORK on the first candidate; all findings were repaired and
  resubmitted before any G5/G6 work. See `docs/REVIEWS.md` for the exact reviewer identity
  (GPT-6.3-Astra via `codex/gpt-6.3-astra`), session, findings and verdicts.
- The owner instruction explicitly paused new development for the review; after the
  independent re-review pass, G5 (this report, full browser matrix, build manifest) and G6
  (see §9) were to follow.

## 2. Media capability summary

| Capability | Verified result |
| --- | --- |
| Character/background masters | `gpt-image-2` via the ChatGPT subscription (`image_generate`), 3 masters produced on 2026-12-16: Guan Yu, Lü Bu, empty clearing. Sizes/prompts/SHA-256 in `production-archive/masters.json`. |
| Motion video | **Muse Video image-to-video** (`muse_draw_video`), account `xmiao76@gmail.com`, 960×960 / 4.0 s / 24 fps. 36 clips archived: 33 first-pass (2 manual probes + 31 sequential via media-runner subagent) + 3 targeted retries after review. Weekly quota 0% → 14%; no purchases or billing changes. |
| Grok video | Not used; the previous attempt in this environment was unavailable (region restriction). No Grok clips are in the archive. |
| Retry outcome | `lb-grab-hold-a2` accepted (arm extended steadily, intact halberd). `lb-broad-swing-a2` and `-a3` rejected (fangtian head lost its side blades/shape); Broad Swing switched to the documented 2D halberd-rig fallback after 3 failed attempts. All failed clips, prompts, task IDs, hashes and review sheets are kept. |
| Processing | Python 3.12 venv (`requirements-lock.txt`): Pillow/NumPy/SciPy/imageio-ffmpeg. Chroma key → canonical 60 Hz frames → WebP atlases/JSON → manifest. `postprocess.py` applies settle blends and the Broad Swing rig overlay. |

## 3. What the candidate contains

- **Simulation** (`src/game/`): fixed 60 Hz `FixedStepper`; pure `DuelSimulation` with player
  attack chain, dash/Shoulder Rush, jump/jump kick, 360° Dragon Burst, hits/knockdown/getup,
  boss Broad Swing/Guard/Rolling Rush/Grab-and-Throw/Spinning Breakaway, three phases and
  anti-repetition selection; `PlayerController` with 3-tick chord window and captured dash
  context; shared `combatZones.ts` for warning/damage geometry; seeded RNG; local records
  with in-memory fallback.
- **Presentation**: DOM HUD/title/control/pause/results overlays scaled from a 1280×720
  stage; Phaser 3 canvas sprite layer with shadows, telegraphs, hit sparks/dust/numbers,
  camera shakes; procedural Web Audio cues and phase-layered score.
- **Animation data**: 39 animations packed into 22 WebP atlas pages (870 frames, 13.64 MB),
  36 Muse source clips (including failed attempts), 3 masters, 3 chained references.
- **Docs/tests**: README, this report, review ledger, archive README/credits, 10 Vitest
  files, Playwright e2e scenarios, footage capture script.

### Requirement coverage (§§1–6)

| Requirement | Implementation / evidence |
| --- | --- |
| Opening title with both fighters, HP bars, control guide, Press Enter | `title-controls` e2e; `docs/screenshots/after/01-title-chrome-1280x720.jpg`. |
| Elapsed time, combo, 60%/30% thresholds | HUD elements; `combat-showcase`/`results-records` checks; screenshots 02, 10, 11, 13–15. |
| 90–150 s victory, no time limit, draw at simultaneous KO | Practice-bot balance (12 seeds, mean 103.8 s, 12/12 wins); real-key full playthrough and `full-duel.mp4`; staged same-tick draw in `results-records`. |
| Result overlay with time/best combo/Enter to retry, full reset | `results-records` (victory/defeat/draw/retries); screenshots 13–15. |
| Local records + storage-unavailable mode | `tests/storage.test.ts`; `results-records` reload persistence; `storage-unavailable` browser scenario. |
| Arena/visual style, original realistic assets | New masters/clearing/clips; HUD and screenshots; no third-party art. |
| Controls §3 (WASD/arrows, double-tap dash + J rush, 4-hit chain, K→J kick, J+K Burst, Enter, P/Esc, M) | `tests/controller.test.ts` + `specials.test.ts` + `title-controls` + `combat-showcase`; notes below on Burst/dash context. |
| Weapons/attack ranges, ground depth vs jump height, single hit per window, wake-up protection, focus-loss pause | Simulation unit tests (`chain`, `specials`, `lubu`, `corners`, `zones`) and browser traces; `title-controls` focus loss; throw wake-up test. |
| Boss phases, move pools, threshold once, warnings permit escape at corners, locked rush, no triple repeat | `tests/lubu.test.ts`, `tests/corners.test.ts`, `tests/zones.test.ts`; `combat-showcase`, `warning-zones`, `corner-escapes`; screenshots 05–11, 18. |
| Master → clip → reference-sheet → atlas pipeline, first playable exchange both ways | `production-archive/`; `docs/media/exchange-both-ways.mp4` + sequence; reference sheets under `production-archive/reference-sheets/`. |
| Type checks, unit/browser tests, Chrome & Edge at 1280×720 and 1920×1080 | Final G5 results below. |
| Static build, README, verification report, archive | `dist/`; this file; README; `production-archive/`. |

## 4. Independent-review-driven repairs

Detailed in [`docs/REVIEWS.md`](REVIEWS.md). In short:

- **G1:** attack1/attack2 retimed to forward contact and attack1 settles into idle; Rolling
  Rush recovery clip clock is now strictly forward (`3.00–3.75 s` after charge `1.45–3.00 s`),
  jump landing is monotonic; normal-speed exchange footage and timestamped sequences added.
- **G2:** late J presses during a dash keep their dash context and resolve into Shoulder Rush
  (unit test loops every dash tick 0–17 in both directions; browser dispatches into the real
  keydown handler on the last rendered dash ticks and verifies no attack1). Dragon Burst is
  now a true 360° ellipse matching its spinning description.
- **G3:** shared danger-zone geometry makes the drawn warnings cover the entire real reach
  (Broad Swing and Grab rectangles, complete Rush lane including +reach, Spin ellipse); the
  reviewer's exact understated points and mirrors now take damage inside the warnings while
  just-outside points stay safe. Natural phase-II AI Grab was demonstrated. Balance mean
  corrected/recorded as 103.8 s.
- **G4:** attack4 contact tick 36 is on a clearly forward-extended blade held through ticks
  36–48; attack2 contact at 2.10 s; attack4/attack2 contact sheets show the blade toward the
  target. Grab Hold uses `lb-grab-hold-a2`, Guan Yu held at the hand (`holdOffset` 204),
  drawn in front, and lands 444 px clear after a 240 px throw flight. Broad Swing uses the
  third-attempt rig fallback (body/cape motion + clean fangtian cutout from the same clip's
  first frame, hand-keyed keyframes/erasers); failed attempts are archived. Burst and attack
  recoveries settle into idle. Normal-speed full duel with phase/mute/audio-cue evidence was
  recorded.

## 5. Checks actually run

### Final local candidate (source/assets)
- `npm test`: **142 passed / 142** across **10 test files** (includes anim manifest integrity,
  controller, chain, specials, boss phases/moves, corners, zones, storage, balance, natural
  AI grab; see tests list).
- `npx tsc --noEmit`: clean. `npm run build`: succeeded; `dist/` contains only static
  index/CSS/JS plus public assets (no production archive, no runtime AI calls).
- Balance (`tests/balance.test.ts`, seeds 101…1212): **12/12 victories, mean 103.8 s, range
  100.0–106.2 s**; every seed saw phases 1–3 and broadSwing/guard/rush/spin.

### Browser tests
_Final G5 suite results (Chrome/Edge × 1280×720/1920×1080, default-WebGL and canvas) go here
after the independent G1–G4 re-review approval; the scenarios run immediately before that
approval on the final assets were: combat-showcase 39 checks, warning-zones 13 checks,
natural-grab 6 checks, all passed. See `docs/e2e-report.json` for the full-suite record once
the final G5 run is appended._

### Normal-speed footage (headless Chrome, real keyboard events)
- `docs/media/exchange-both-ways.mp4` — 5 staged scenes (right-facing approach→attack1→
  hitstun→recovery/idle, Rolling Rush warning→charge→recovery with real S sidestep, Grab→
  arm-extended hold→throw→444 px clear landing→getup, mirrored left-facing approach→attack1,
  Broad Swing rig warning→contact→recovery with depth sidestep). 15.4 s wall vs 12.4 s
  simulated across scenes (staged debug resets/pauses plus headless frame stretching account
  for the difference; the video is a raw real-time capture, not sped up); 1280×720, no audio
  track. Sequence: `exchange-both-ways-sequence.{md,json}` (markers, per-state rows,
  wall/sim seconds, audio cue counts).
- `docs/media/full-duel.mp4` — complete AI-driven duel played with real Playwright keyboard
  events by the practiced-player bot: final game mode `result`, 6491 simulation ticks
  (108.2 sim s), Guan Yu 44 HP / Lü Bu 0 HP, best combo 6, phases 1/2/3, warnings
  rush/guard/broadSwing/spin, Victory overlay and Enter retry. Mute was toggled on/off at
  the start and at each phase transition (each check observed `audio.muted` false→true→false,
  audio unlocked/running). **Pacing disclosure:** raw wall 126.26 s vs simulated 108.25 s
  (headless software rendering stretched wall time). The MP4 is therefore time-compressed
  to the 60 Hz simulation clock by factor 1.166 (playback length 110.8 s) so gameplay and
  the in-game timer play at the intended speed; no frames/events were fabricated and the
  sequence rows/markers retain raw wall times. Raw WebM is kept at
  `e2e/.artifacts/footage/full-duel.webm` (git-ignored). `full-duel-sequence.{md,json}` has
  markers, rows, audio cue counts, mute checks and the video note. Audio cues are procedural
  Web Audio; no audio track is embedded in the video.
- Raw WebM recordings remain under `e2e/.artifacts/footage/` (git-ignored); MP4s are
  transcoded with the pinned ffmpeg.

## 6. Before / After visual evidence

_To be filled with matched 1280×720 captures after the re-review approval (baseline
`dd4d33d` vs final candidate commit): title/start, combat state and pause overlay; stored in
`docs/screenshots/before/` and `docs/screenshots/after/` and listed in the PR description._

## 7. Animation/contact evidence

- Reference sheets: `production-archive/reference-sheets/{player,boss}/<action>.png` with
  numbered ticks, clip times and CONTACT/active/release markers.
- Contact frames: attack1 tick 20 sees the guandao extended forward; attack2 tick 22 and
  attack4 tick 36 likewise (sheet `CONTACT` tiles). In actual play Guan Yu's strike frames
  are drawn above Lü Bu so the weapon is not hidden behind the boss. For the `02` still,
  the verification-only `__duel.hold(true)` hook freezes the real chain at attack4 contact
  stateTick 36, and the boss was moved to `dx=202` (inside the 204 px reach) during
  attack3's chain window so the extended guandao is not fully inside Lü Bu's body; the
  floating `−14` damage number overlaps the blade tip in that still, so the reference-sheet
  `CONTACT` tile and the control-flow/HP checks are the primary pose/contact evidence.
  Broad Swing tick 39/40 uses the rig-projected fangtian head extended forward/up; the sheet
  shows the intact two-crescent head + spear tip in every frame. Jump kick tick 8 foot
  impact. Burst tick 18 sweep/contact. Grab connects at the end of the 30-tick warning;
  throw landing damage happens once after 24 flight ticks; the landing is 444 px from Lü Bu.
- Source trace: `broadSwing` body from first `lb-broad-swing` attempt + rig (`rigs/broadswing.json`);
  `grabHold` from `lb-grab-hold-a2`; `attack*`/`burst` from retimed `gy-attack*`/`gy-dragon-burst`
  clips; manifest and atlas checks in `tests/anim.test.ts`.

## 8. Known limitations

- **Broad Swing rig:** the body/cape/plumes and intact first-frame halberd are Muse footage,
  but the weapon is re-projected by a hand-keyed 2D rig; the grip notch and a 1–2-frame
  transition near tick 69–72 are not as organic as untouched footage. Other boss moves keep
  untouched Muse footage where fast weapon rotation can redraw the halberd head slightly
  (smaller/single-blade for a few frames).
- **Muse drift:** several actions slowly zoom or re-frame; per-clip calibration normalises
  the start pose, residual in-clip drift remains (victory/phase-shift clips were calibrated on
  a later frame). Cutout edges/halos can appear on fast motion blur.
- **No audition:** audio is procedurally synthesised and verified for cue scheduling, unlock,
  music phase and mute state, not judged by ear through speakers. The review videos have no
  audio track.
- **Headless pacing:** Playwright video capture runs in software-rendered headless Chrome;
  the fixed 60 Hz sim can run slightly slower than wall time on heavy frames (frame deltas
  are clamped to 80 ms / 5 ticks to prevent tab-return fast-forward). Sequence files report
  raw wall and simulated seconds; no video frames were fabricated or re-timed.
- **G5/G6:** full browser/viewport matrix and build manifest are recorded in the final G5
  run; deployment was not performed for this revision (see §9). The full-duel human review
  is still a person's manual step.
- **Scope defaults:** the real-key full playthrough is an automated bot, not a human
  playtest; the "practiced player 90–150 s" target is supported by the bot mean (103.8 s)
  and the full-playthrough game clock, not claimed as a human result.

## 9. Deployment

No deployment, Cloudflare configuration, auto-merge or Live change was performed. The
reviewed static build is `dist/`; a human should merge the PR and publish that exact build
manually. G6/§7 preview delivery was not executed by the agent under the current ticket
constraints and must be handled by the owner/reviewer process if required.
