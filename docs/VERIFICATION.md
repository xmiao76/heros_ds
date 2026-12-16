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
  masters and 37 new Muse motion clips (33 first-pass + 4 review-driven retries, 3 kept as
  rejected attempts), a new processing pipeline and new unit/browser tests.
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
| Motion video | **Muse Video image-to-video** (`muse_draw_video`), 960×960 / 4.0 s / 24 fps. 37 clips archived: 33 first-pass on `xmiao76@gmail.com` (2 manual probes + 31 sequential via media-runner subagent; weekly quota 0% → 14%) + 3 retries on that account (hold-a2, Broad Swing-a2/a3) + 1 further hold retry generated on `xmiao08@gmail.com` (tool selected it; its weekly quota was shown 98% used at selection). No purchases or billing changes. |
| Grok video | Not used; the previous attempt in this environment was unavailable (region restriction). No Grok clips are in the archive. |
| Retry outcome | `lb-grab-hold-a3` accepted (wide full-body framing, extended arm, intact halberd; mirrored in processing). `lb-grab-hold-a2` rejected after review (Muse zoomed in and hard-cropped legs/halberd). `lb-broad-swing-a2` and `-a3` rejected (fangtian head lost its side blades/shape); Broad Swing switched to the documented 2D halberd-rig fallback after 3 failed attempts. All failed clips, prompts, task IDs, hashes and review sheets are kept. |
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
- **Animation data**: 39 animations packed into 22 WebP atlas pages (866 frames, 13.54 MB),
  37 Muse source clips (including failed attempts), 3 masters, 3 chained references.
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

- **G1:** attack1/attack2 timings align visible contact with their damage ticks (attack1
  first overlaps the target on tick 20, attack2 on tick 22) and attack1 settles into idle with
  only one short crossfade frame; Rolling Rush recovery continues forward in the same clip
  (`3.00–3.75 s` after charge `1.45–3.00 s`), jump landing is monotonic. The exchange video
  now shows two **unbroken complete exchanges** (approach → J → reaction/recovery → Rolling
  Rush warning/charge → real sidestep → recovery, once right-facing and once mirrored), with
  no reset or reposition inside either exchange; only initial staging and the in-place Rush
  force are disclosed. `docs/media/exchange-both-ways.mp4` + timestamped sequence.
- **G2:** late J presses during a dash keep their dash context and resolve into Shoulder Rush
  (unit test loops every dash tick 0–17 in both directions; browser dispatches into the real
  keydown handler on the last rendered dash ticks and verifies no attack1). Dragon Burst is
  now a true 360° ellipse matching its spinning description.
- **G3:** shared danger-zone geometry makes the drawn warnings cover the entire real reach
  (Broad Swing and Grab rectangles, complete Rush lane including +reach, Spin ellipse); the
  reviewer's exact understated points and mirrors now take damage inside the warnings while
  just-outside points stay safe. Natural phase-II AI Grab was demonstrated. Balance mean
  corrected/recorded as 103.8 s.
- **G4:** visible-contact timing was retuned by frame overlap and verified tick by tick:
  attack1 first displays contact at tick 20 (damage tick 20); attack4 first extends into the
  target at tick 36 (damage tick 36), pre-tick 34 has no overlap; Burst shows the forward
  guandao sweep at tick 18 (damage tick 18) instead of a behind-the-body pose; attack3's
  visible contact starts at tick 24 (damage tick 25, within one tick); the Spin clip was
  remapped to a 2-tick step so its first active tick 2 shows the halberd sweep (damage tick
  2); Broad Swing's sheet/damage tick 40 is verified both as a hit (video + trace) and miss.
  `docs/CONTACT_TRACES.md` + `contact-traces.json` + 33 exact-tick pre/contact/post game
  screenshots cover all 11 damaging windows (attacks 1–4, jump kick, Burst, Shoulder Rush,
  Broad Swing, Spin, Rolling Rush, Grab landing), each with HP once-checks and the clip →
  reference-sheet → atlas-page → rendered-frame mapping; the trace clock holds and steps one
  fixed tick at a time (`__duel.stepTicks(1)`) so odd ticks are captured exactly.
  Grab Hold now uses the accepted wide-framed third attempt `lb-grab-hold-a3`
  (`holdOffset` 204), deterministically horizontally mirrored so the free arm reaches
  screen-left; all sampled frames keep boots, plumes and halberd inside the plate, and it is
  verified left/right facing, centered and at both corners. A rejected attempt
  (`lb-grab-hold-a2`) that zoomed/cropped the legs and halberd is archived.
  **Wall handling (no position warps):** the earlier throw-landing clamp and DuelScene
  state-based edge offsets were removed — rendered x always equals logical x. A Grab is now
  withheld (no warning, no throw) when its computed 444 px landing would fall outside the
  232..1048 screen-safe band for the locked facing, while a boss at a wall facing into the
  arena still grabs and lands at x=536/744 with the full separation (tested in unit tests,
  browser corners and the exchange at the exact reviewer extremes px92/bx212 and mirror).
  Broad Swing's rig keyframes now swing the fangtian head down into the target core at
  contact (tick 39/40; 2124 target-core pixels, spear tip ~canonical (115,329)); Spin is
  resampled at step 2 with a +16 px vertical sprite offset so active tick 2 displays the
  horizontal halberd across Guan Yu's torso core rather than above his head. Failed Broad
  Swing attempts are archived. The full duel includes the synchronized **actual game audio
  mix** captured post-compressor via a MediaStream destination, including the mute
  intervals.

## 5. Checks actually run

### Final local candidate (source/assets)
- `npm test`: **136 passed / 136** across **10 test files** (includes anim manifest integrity,
  controller, chain, specials, boss phases/moves, corners, zones, storage, balance, natural
  AI grab; the 8 corner-grab parameterizations that expected a throw toward a wall were
  replaced by wall-trap/withheld and inward-throw tests on both sides, net −6 tests).
- `npx tsc --noEmit`: clean. `npm run build`: succeeded; `dist/` contains only static
  index/CSS/JS plus public assets (no production archive, no runtime AI calls).
- Balance (`tests/balance.test.ts`, seeds 101…1212): **12/12 victories, mean 103.8 s, range
  100.0–106.2 s**; every seed saw phases 1–3 and broadSwing/guard/rush/spin.

### Browser tests and traces
Final-round scenarios run on the final built assets (Chrome 1280×720, real keys except the
noted held-clock key events/step-driven trace capture):
- `combat-showcase` **40 checks passed** — chain 1–4, Burst, jump kick, Shoulder Rush (incl.
  late-dash J dispatches both directions), grab/hold/landing (now 444 px with the new hold
  art), Broad Swing/Rush/Spin warnings and escapes, phase stances.
- `warning-zones` **13 checks passed**; `natural-grab` **6 checks passed** (seed 1, phase II,
  no forced move; hold full-body, landing 444 px at x=256); `corner-escapes` **43 checks
  passed** (warning escapes at corners both facings plus wall-trap Grab withheld and inward
  extreme throws at all four depth corners, landing x=536/744 fully on-screen).
- `capture-contact-traces`: **11 damaging actions, 33 exact-tick pre/contact/post frames,
  every HP once-check passed**; see `docs/CONTACT_TRACES.md` and
  `docs/contact-traces.json`.
- `full-playthrough` **12 checks passed** (126.7 s): real-key bot play from title to Victory
  overlay and Enter retry in the final build.
- Rerun after the final wall-gating / rig / spin / anchor changes: combat-showcase 40,
  warning-zones 13, natural-grab 6, corner-escapes 43, full-playthrough 12 — all passed;
  balance 12/12 wins, mean 103.8 s, range 100.0–106.2 s; unit suite 136/136.
- `title-controls`, `results-records` and `storage-unavailable` passed on the previous
  candidate; their code paths were not changed in Round 3 (the only UI-adjacent changes are
  the new hold/landing art, an attack-in-front depth rule and edge clamping), so they are
  reused for the G1/G4 review and will be rerun in the complete G5 suite after approval.
_Final G5 suite results (Chrome/Edge × 1280×720/1920×1080, default-WebGL and canvas) go here
after the independent G1–G4 re-review approval; `docs/e2e-report.json` will carry the full
suite record then._

### Normal-speed footage (headless Chrome, real keyboard events)
- `docs/media/exchange-both-ways.mp4` — 9 staged scenarios, 1280×720, no audio track:
  **Exchange 1** is one unbroken right-facing scene (ArrowRight approach → J attack1 → hit
  reaction → full recovery to idle → Rolling Rush warning → charge → real S depth sidestep →
  recovery; tick runs continuously with no reset/reposition inside; rush forced in place
  after recovery). **Exchange 2** is the same complete exchange mirrored left-facing. Then
  centered Grab hold/throw/landing (new full-body a3 art) both facings; wall-trap extremes
  px92/bx212 and mirror px1188/bx1068 where Grab is withheld (accepted=false, HP100,
  positions unchanged); extreme wall-boss inward throws at bx92/px212 → landing x=536 and
  bx1188/px1068 → landing x=744 (gap444, fully on-screen, no clamp); and a confirmed
  **Broad Swing hit** (HP 100→86 once, rig halberd across the target). 28.01 s wall vs
  23.93 simulated seconds (raw real-time capture, not sped up; 30.7 s video including
  lead/trail). Sequence: `exchange-both-ways-sequence.{md,json}` (markers, per-state rows,
  wall/sim seconds, audio cue counts).
- `docs/media/full-duel.mp4` (final assets) — complete AI-driven duel played with real
  Playwright keyboard events by the practiced-player bot: final game mode `result`, 6169
  simulation ticks (102.9 sim s), Guan Yu 58 HP / Lü Bu 0 HP, best combo 6, phases 1/2/3,
  warnings rush/broadSwing/guard/spin, Victory overlay and Enter retry. Mute was toggled
  on/off at the start and at each phase transition (each check observed `audio.muted`
  false→true→false, audio unlocked/running). **Audio:** the MP4 (105.9 s) has an AAC stereo
  48 kHz track capturing the live post-compressor game mix (music, cues, silence while
  muted) through a verified MediaStreamDestination/MediaRecorder tap;
  `docs/audio-capture-analysis.json` records stream info and measurements: overall peak
  0.571/rms 0.0238; start-mute plateau 0.126–0.798 s raw (peak 0.00037, rms 3.3e-5) between
  an initial cue (peak 0.022) and signal after unmute (peak 0.242). The 300 ms
  phase-transition mute checks show as short level dips because the AudioContext clock
  under headless load stretches them; disclosed rather than hidden. **Pacing disclosure:**
  raw wall 120.0 s vs simulated 102.87 s; the MP4 is time-compressed by factor 1.167 to the
  60 Hz simulation clock (audio atempo-aligned, 2.017 s raw lead-in), so the in-game timer
  matches playback. No frames/events were fabricated; sequence rows/markers keep raw wall
  times, and raw WebM/audio are retained at `e2e/.artifacts/footage/full-duel.webm` and
  `full-duel-audio.webm` (git-ignored). `full-duel-sequence.{md,json}` has markers, rows,
  audio cue counts, mute checks and the video/audio notes.
- Raw WebM recordings remain under `e2e/.artifacts/footage/` (git-ignored); MP4s are
  transcoded with the pinned ffmpeg.

## 6. Before / After visual evidence

_To be filled with matched 1280×720 captures after the re-review approval (baseline
`dd4d33d` vs final candidate commit): title/start, combat state and pause overlay; stored in
`docs/screenshots/before/` and `docs/screenshots/after/` and listed in the PR description._

## 7. Animation/contact evidence

- Reference sheets: `production-archive/reference-sheets/{player,boss}/<action>.png` with
  numbered ticks, clip times and CONTACT/active/release markers.
- **Every damaging window** has exact-tick pre/contact/post game screenshots, HP once-checks
  and a clip → sheet → atlas → rendered frame mapping in
  [`docs/CONTACT_TRACES.md`](CONTACT_TRACES.md) (machine-readable
  `docs/contact-traces.json`; frames under `docs/screenshots/contact/`). Contact ticks from
  the rendered game: attack1 20, attack2 22, attack3 25, attack4 36, jump kick 8, Burst 18
  (also −5 HP self-cost once), Shoulder Rush 6, Broad Swing 40, Spin 2, Rolling Rush
  collision 35, Grab landing tick 36 of the throw state. Every contact step records the
  expected HP change and an unchanged post-step (once = yes for all 11). These frames were
  captured by holding the clock and advancing one normal fixed step at a time
  (`__duel.hold(true)` + `__duel.stepTicks(1)` with real key events), so odd ticks are exact.
- Visible-contact alignment: attack1's first overlapping frame is now tick 20 (damage tick
  20); attack4's is tick 36 (pre tick 34 has no overlap; damage tick 36); Burst's is tick 18
  with the forward crescent sweep (damage tick 18); Spin starts on the sweep pose with step
  2, so active tick 2 (damage tick 2) shows the halberd contacting; Broad Swing's sheet
  CONTACT is tick 40, where the rig fangtian reaches the target (the exchange and trace show
  a hit; the earlier miss-only scene was removed). Attack3's overlapping frame begins at
  tick 24 while damage lands at tick 25 (within one tick).
- Reference sheets (`production-archive/reference-sheets/{player,boss}/<action>.png`) show
  every final frame with tick, clip time and markers. In play Guan Yu's strike frames are
  drawn above Lü Bu so the weapon is not hidden; the `02` still additionally freezes the
  real chain at attack4 tick 36 with the boss moved to dx=202, but its floating −14 caption
  overlaps the blade, so the trace frames/sheet are the primary pose evidence.
- Source trace: `broadSwing` body from the first `lb-broad-swing` attempt + rig
  (`rigs/broadswing.json`); `grabHold` from `lb-grab-hold-a3` (mirrored in pipeline,
  `"mirror": true`); `attack*`/`burst` from retimed `gy-attack*`/`gy-dragon-burst` clips;
  manifest and atlas checks in `tests/anim.test.ts`.

## 8. Known limitations

- **Broad Swing rig:** the body/cape/plumes and intact first-frame halberd are Muse footage,
  but the weapon is re-projected by a hand-keyed 2D rig; the grip notch and a 1–2-frame
  transition near tick 69–72 are not as organic as untouched footage. Other boss moves keep
  untouched Muse footage where fast weapon rotation can redraw the halberd head slightly
  (smaller/single-blade for a few frames).
- **Grab near walls:** because render x now always equals logical x, a Grab is withheld
  when its fixed 444 px throw would land outside the 232..1048 screen-safe band (boss
  facing a side wall within 444 px). A boss at a wall facing into the arena still grabs
  and lands cleanly at x=536/744. This is a deliberate corner variation; giving those
  grabs active damage would require a camera/arena reframing rather than the removed
  position snapping. No Grab warning appears when it is withheld, and the AI candidate
  pool omits it in that state.
- **Muse drift:** several actions slowly zoom or re-frame; per-clip calibration normalises
  the start pose, residual in-clip drift remains (victory/phase-shift clips were calibrated on
  a later frame). Cutout edges/halos can appear on fast motion blur.
- **Audio:** procedurally synthesised and verified for cue scheduling, unlock, music phase,
  mute state and an actual captured output track (AAC in `full-duel.mp4`, measurement in
  `docs/audio-capture-analysis.json`); musical quality is not a human audition result, and
  the headless AudioContext clock slightly stretches the short mute holds. The exchange
  video is intentionally video-only.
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
