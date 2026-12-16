# Verification report — Duel on Huarong Road (second build)

Ticket: `xmiao76/heros_ds#4` — "Second try requirement" · branch
`agent/redo-game-from-scratch-6a32b8b88a04` · baseline `dd4d33d` · reviewed base candidate
`928aa21` (earlier G1–G4 PASS) followed by the owner-requested mutual-facing and Broad
Swing facing fixes; the final code candidate is `67d2bfc` (gate-by-gate GPT-6.3 Astra
verdicts and any later docs-only evidence commits in `docs/REVIEWS.md`) · **live at
<https://heros-ds.pages.dev/>** (deployed 2026-12-16 on the owner's instruction; see §9).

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
  independent G1–G4 PASS on `928aa21`, G5 (this report, full browser matrix, before/after
  captures, build manifest, PR) was completed. G6 preview/Live delivery was not performed
  under the game-build ticket's no-deploy constraint; both were executed later on explicit
  owner instructions (see §9).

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

### Owner follow-up after G5 — mutual facing (PR #5 rejected)

The owner rejected PR #5 with: *"When two characters are fighting, they always need to face
each other."* This supersedes the earlier reading of the controls table ("horizontal
movement sets facing"). Implemented in `DuelSimulation`:

- `faceEachOther()` runs at the end of every fight step (after movement, boss state
  updates and strikes, including the tick a result is set). If Guan Yu is left of Lü Bu,
  `player.facing=1, boss.facing=-1`; if right, `player.facing=-1, boss.facing=1`; if exactly
  overlapping, facings are kept opposite. Temporary facing writes in walk/dash/jump code are
  never exposed after a tick. This applies through idle, walk away, crossing sides, dash,
  jump, attacks, Burst, guard, grab/hold/throw, hit/knockdown/getup, every boss move and the
  result tick.
- Locked mechanics are decoupled from the turning sprite: `BossFighter.attackDir` is set at
  every `startBossMove` and drives Broad Swing zone/damage, Guard's guarded side, Grab zone
  and hold/throw offset, Spin knockback and the Grab miss; Rolling Rush keeps its existing
  `rushDir`; telegraph drawing keeps `telegraph.facing`. `PlayerFighter.rushDir` is locked at
  Shoulder Rush start and drives rush movement/hit/knockback; Dash keeps `dashDir`; jump
  kick keeps its input lunge. All other player hits use the current mutual facing. So both
  sprites always look at each other, while warnings, Rush lanes and guard sides stay fixed
  to the direction chosen when the move started.
- **Clip-specific intrinsic facing (reviewer rework):** the first facing pass exposed that
  two source clips are drawn the opposite way to their fighter base: Lü Bu's **guard** sheet
  faces right from tick 2–58 (fighter base −1), and Guan Yu's **victory** stance is drawn
  facing left (fighter base +1). `animation_config.json` now carries per-animation
  `baseFacing` overrides (`boss.guard=+1`, `player.victory=−1`), `build_assets.py` writes
  them into the manifest, `animTypes.ManifestClip` types them, and `DuelScene.drawFighter`
  flips against `clip.baseFacing ?? fighter.baseFacing`. The other 37 clips keep the
  fighter base (the later in-game gallery caught Broad Swing's body layer, handled by the
  rig mirror below). `tests/anim.test.ts` asserts
  exactly these two overrides. Evidence: `docs/screenshots/facing/04-guard-behind.jpg`
  (Lü Bu guard now faces right toward Guan Yu), `05-guard-backstab-lands.jpg` (locked-side
  bypass still lands 6 with sprites facing), `07-victory-pose.jpg` (result overlay hidden
  for the capture only; Guan Yu's victory stance faces the fallen Lü Bu).
- **Owner follow-up 2 — Broad Swing body still faced the wrong way:** after the first
  facing fix, the owner reported the fighters still did not always face each other. A full
  in-game, all-animation facing gallery (39 frozen clips; `e2e/capture-facing-gallery.mjs`,
  `docs/facing-gallery.json`, `docs/screenshots/facing-gallery/` incl. summary contact
  sheets `summary-player.jpg` and `summary-boss.jpg`) showed that **Broad
  Swing's body/cape/plume footage still faced right (away from Guan Yu)** while the
  hand-keyed rig weapon swept left. The guard and victory clips were already fixed; the
  other 36 clips faced the opponent correctly in the gallery. Fix: `postprocess.apply_rig_weapon`
  now supports `mirrorBody`; `rigs/broadswing.json` sets it, mirroring only the masked
  body/cape layer about the canvas centre after malformed-weapon removal. The hand-keyed
  fangtian layer keeps its original coordinates, so contact geometry is unchanged while
  Lü Bu now lunges/faces left toward his target (and flips correctly when Guan Yu is on
  the right). The reference sheet, contact trace frames, exchange/full-duel footage, After
  captures and facing captures were regenerated; the Broad Swing contact screenshot now
  shows body and weapon both facing Guan Yu. A first G1 re-review then caught that mirroring
  only the body left the rig weapon out of the hands during windup/recovery (ticks 6–15
  and 72–96). The rig grip keys for those phases were re-keyed to the mirrored hand
  positions (ticks 6/9/12/15 on the right-hand grip; ticks 69–96 following the left-side
  recovery hands) while contact keys 36–48 stay unchanged; the reference sheet was
  regenerated and reviewed. A second G1 re-review (`494282c`) then found the source
  weapon cutout's hand-occlusion gap still split the rig head from its shaft during
  recovery, while a leftover original pole stayed in the body layer at ticks 84/96. Fix:
  `_repair_weapon_gap` in `postprocess.py` interpolates the missing shaft rows inside the
  lower-shaft column band (cutout is now one continuous halberd), and recovery grip keys
  were re-keyed to the actual mirrored hands (ticks 72/78/84/90/96) with a slight tilt so
  the rig's lower shaft covers the source pole; a mirrored-polyline eraser
  (`erasePolylinesMirrored`, ticks 84–96, 12 px wide along the recovery shaft line) removes
  the leftover original pole from the body layer so only the rig halberd remains. Windup
  keys and contact keys 36–48 are unchanged. The reference sheet and both-facing in-game
  recovery samples show one continuous held halberd through recovery.
  FaceEachOther/locked-direction behaviour and all prior facing evidence remain in force.
- **Shoulder Rush direction (reviewer rework):** `startRush()` now takes the locked
  direction from `player.dashDir` (the dash that the J press landed during), not from the
  auto-facing. It therefore continues the dash direction when J is pressed at any dash tick
  (including the last chord-buffered ticks after the dash ended) and when Guan Yu crosses
  Lü Bu during the chord window; `resolvePlayerStrike` also uses `rushDir` and requires the
  target to be ahead (`backReach=0` for Rush only), so a boss already passed is not hit.
  Facing keeps tracking the opponent (so a dash-away Rush visually backpedals toward him
  while moving away). Added real-`PlayerController` tests for dash-away double-tap + J
  (early tick 3 and late tick 19, both directions) and crossing during the chord window;
  `title-controls` e2e adds real-keyboard double-tap-away + J both directions and verifies
  `rushDir == dashDir`, further-away movement, no damage and mutual facing.
- Tests: `tests/facing.test.ts` now has 9 tests (walk toward/past/back per-tick, walking
  away/depth, jump across, dash across, every boss move with player teleported behind,
  guard visual turn + locked-side backstab, controller dash-away Rush early/late both
  directions, controller chord-window crossing both directions, edge-bounce sweep) plus
  updated `tests/sim-basics.test.ts`, the manifest override check and new
  `tests/stepper.test.ts` (144/60/30/20/12.5 fps fixed-step traces, background-gap clamp);
  total **149/149 tests in 12 files**. Balance unchanged: 12/12 wins, mean 103.8 s
  (100.0–106.2 s).
  `title-controls` e2e is 46 checks. Final G5 suite on the final facing/Broad Swing build:
  10/10 scenarios, 251 checks (see §5). `docs/facing-evidence.json`
  + `docs/screenshots/facing/` (8 captures) show walk-away, walked-past, jump-over,
  guard-behind (backstab still lands), Broad-Swing-crossed (warning locked left, HP100) and
  the victory pose; all entries report `mutual: true`. **Independent GPT-6.3 Astra review
  verdict: PASS** on `279a59e` / `934ce50` (no blocking findings; 146 tests rerun by the
  reviewer including the nine facing tests and Shoulder Rush regressions; guard/victory
  screenshots confirmed; the reviewer did not finish an independent live Chrome replay —
  live-browser evidence is the agent's 251-check suite and captures). The first facing pass
  was sent back for the guard clip orientation and Rush direction, both fixed above and
  re-submitted; details in `docs/REVIEWS.md`.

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
- `npm test`: **149 passed / 149** across **12 test files** (includes anim manifest integrity,
  controller, chain, specials, boss phases/moves, corners, zones, storage, balance, natural
  AI grab and the new mutual-facing suite; the 8 corner-grab parameterizations that expected
  a throw toward a wall were replaced by wall-trap/withheld and inward-throw tests on both
  sides, and the facing rule added 7 tests).
- `npx tsc --noEmit`: clean. `npm run build`: succeeded; `dist/` contains only static
  index/CSS/JS plus public assets (no production archive, no runtime AI calls).
- Balance (`tests/balance.test.ts`, seeds 101…1212): **12/12 victories, mean 103.8 s, range
  100.0–106.2 s**; every seed saw phases 1–3 and broadSwing/guard/rush/spin.

### Browser tests and traces
**G5 complete suite** — `npm run e2e` against the final built `dist/` (Chrome + Edge; canvas
and default-WebGL; 1280×720 and 1920×1080): **10/10 scenarios, 251/251 checks passed,
325.2 s** on the final facing build (mutual-facing + Broad Swing body-mirror, grip and
halberd-continuity fixes); started 2026-12-16T20:38:59Z, finished 20:44:24Z; full record
in `docs/e2e-report.json`. Scenario breakdown:

| Scenario | Checks | Result / coverage |
| --- | ---: | --- |
| `title-controls` | 46 | title/HUD/audio gesture, Enter start, movement + mutual-facing checks (walking away/crossing through Lü Bu flips both), real-keyboard double-tap-away + J both directions (Shoulder Rush keeps dashDir, moves further away, no damage, mutual facing), P/Esc pause & resume, focus-loss auto-pause + held-input clearing, restart, mute persistence across reload, no console/page/request errors. |
| `combat-showcase` | 40 | 4-hit chain, Burst (20 once, −5 cost once), stationary + moving jump kick, dash→Shoulder Rush, late-dash J real-keydown path both directions, guard front/back (clip-specific guard facing), phase II/III banners/music/pools, phase stances, Broad/Rush/Spin escapes, grab→hold→444 px landing, grab whiff. |
| `warning-zones` | 13 | six reviewer/mirror points inside warnings take the exact once damage; three outside points safe. |
| `natural-grab` | 6 | seed-1 phase-II AI chooses Grab naturally (no forced move), hold, landing 15 once, 444 px clear (x=256). |
| `results-records` | 20 | Victory/Defeat/Draw overlays, timer, fastest/best-combo persistence, slower run does not overwrite, Enter retry, reload records, draw no-record. |
| `corner-escapes` | 43 | warning escapes with depth-away keys at all four depth corners both facings; standing damage for Broad/Rush/Spin; wall-trap Grab withheld at four corners; inward wall-boss throws land x=536/744, gap444, fully on-screen. |
| `storage-unavailable` | 11 | starts clean, victory/records/mute in memory, retry, reload no crash. |
| `full-playthrough` | 12 | real-key bot duel to Victory overlay + retry: phases 1–3, warnings rush/broadSwing/guard/spin, 104.6 sim s, HP72, best combo 6, records saved. |
| `renderer-default` | 4 | default URL boots WebGL (renderer type 2, 21 textures) in Chrome and a real-key exchange lands; no console/page/request errors. |
| `matrix` | 56 | **Chrome and Edge × 1280×720 and 1920×1080** (14 checks each): stage fills viewport, 1280×720 canvas backing store scaled, title/controls/start on-screen, stage-scaled title box, real-key two-hit chain, pause overlay fits, mute on/off, Victory overlay fits + retry, no console/page/request errors. |

Additional exact-tick evidence: `capture-contact-traces` — **11 damaging actions, 33
pre/contact/post game frames, every HP once-check passed**; see `docs/CONTACT_TRACES.md`
and `docs/contact-traces.json` (regenerated on the final facing build; all 11 once checks
pass). Unit suite: 149/149 in 12 files (including `tests/stepper.test.ts` render-rate
traces); tsc/build clean; balance 12/12 wins, mean 103.8 s, range 100.0–106.2 s
(seeds 101…1212).
The suite is headless; it does not measure input latency or perform human listening.

**Static build:** `dist/` contains 48 files, 15,596,402 bytes — `index.html`, one bundled
JS + CSS asset, favicon and the `assets/` images/atlases/audio-free data. It contains no
`production-archive/`, no credentials, no runtime AI or backend calls. A SHA-256 manifest
of every dist file is in [`docs/build-manifest.sha256`](build-manifest.sha256).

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
  **Broad Swing hit** (HP 100→86 once, rig halberd and body across the target). 26.25 s
  wall vs 23.55 simulated seconds on the final facing build (raw real-time capture, not
  sped up; 28.92 s video including lead/trail). Sequence: `exchange-both-ways-sequence.{md,json}`
  (markers, per-state rows, wall/sim seconds, audio cue counts). A nine-tile
  `docs/media/exchange-contact-sheet.jpg` samples the final-video sequence (approach/contact,
  Rolling Rush warning/charge/recovery, mirrored exchange, Grab hold/landing, Broad Swing
  hit with body and rig facing the target).
- `docs/media/full-duel.mp4` (final facing/Broad Swing continuity build) — complete
  AI-driven duel played with real Playwright keyboard events by the practiced-player bot:
  final game mode `result`, 6138 simulation ticks (102.3 sim s), Guan Yu 44 HP / Lü Bu 0 HP,
  best combo 6, phases 1/2/3, warnings rush/guard/broadSwing/spin, Victory overlay and
  Enter retry. Mute was toggled on/off at the start and at each phase transition (each
  check observed `audio.muted` false→true→false, audio unlocked/running). **Audio:** the MP4
  (105.2 s) has an AAC stereo 48 kHz track capturing the live post-compressor game mix
  (music, cues, silence while muted) through a verified
  MediaStreamDestination/MediaRecorder tap; `docs/audio-capture-analysis.json` records
  stream info and measurements: overall peak 0.653/rms 0.0248; start-mute plateau
  0.126–0.961 s raw (peak 0.00034, rms 2.9e-5) between an initial cue (peak 0.022) and
  signal after unmute (peak 0.230). The 300 ms phase-transition mute checks show as short
  level dips because the AudioContext clock under headless load stretches them; disclosed
  rather than hidden. **Pacing disclosure:** raw wall 113.76 s vs simulated 102.43 s; the MP4
  is time-compressed by factor 1.111 to the 60 Hz simulation clock (audio atempo-aligned,
  2.049 s raw lead-in), so the in-game timer matches playback. No frames/events were
  fabricated; sequence rows/markers keep raw wall times, and raw WebM/audio are retained at
  `e2e/.artifacts/footage/full-duel.webm` and `full-duel-audio.webm` (git-ignored).
  `full-duel-sequence.{md,json}` has markers, rows, audio cue counts, mute checks and the
  video/audio notes.
- Raw WebM recordings remain under `e2e/.artifacts/footage/` (git-ignored); MP4s are
  transcoded with the pinned ffmpeg.

## 6. Before / After visual evidence

Matched captures, all **headless Chrome, 1280×720, canvas renderer, dark theme, device scale 1**,
captured with the same scripted real-key scenario:
`Enter` (start) → hold `ArrowRight` 1050 ms → tap `J` → 420 ms → combat shot → 700 ms →
`P` (pause) → 450 ms → pause shot. The **Before** build is the previous runnable game at
baseline commit **`dd4d33d`** served from its own worktree on port 4174; the **After** build
is the final candidate `dist/` served on 4173 (screenshots captured by
`e2e/capture-before.mjs` and `e2e/capture-after.mjs`). The two games deliberately use
different character art, HUD values and rules (e.g. baseline 240/240 HP vs After 100/600
HP), so the comparison documents the visual rewrite rather than identical values.

| State | Before (`dd4d33d`) | After (`67d2bfc`) |
| --- | --- | --- |
| Title / start overlay, both fighters, control guide | [before/01-start](screenshots/before/01-start-chrome-1280x720.jpg) | [after/01-start](screenshots/after/01-start-chrome-1280x720.jpg) |
| Combat after approach + `J` | [before/02-combat](screenshots/before/02-combat-chrome-1280x720.jpg) | [after/02-combat](screenshots/after/02-combat-chrome-1280x720.jpg) |
| Pause overlay (`P`) | [before/03-pause](screenshots/before/03-pause-chrome-1280x720.jpg) | [after/03-pause](screenshots/after/03-pause-chrome-1280x720.jpg) |

The automated baseline scenario did not reach a Victory overlay (it ended by timeout at the
scripted victory attempt), so no fresh matched Before victory capture is claimed.
Supplementary, **not a matched pair**: [baseline committed victory capture
`12-victory-results.jpg`](screenshots/before/04-victory-results-baseline.jpg) (from
`dd4d33d`) and the [After results overlay](screenshots/after/04-victory-results-after.jpg)
captured by the final `results-records` e2e run. After-only gameplay/contact frames are in
`docs/screenshots/contact/` and the e2e artifacts referenced below.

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
- **Mutual facing:** both fighters always face each other (owner rule), while locked attack
  directions stay fixed. Backing away therefore uses the forward walk/backpedal cycle facing
  the opponent (no reverse-walk clip exists), and if a player crosses a committed move the
  sprite turns to face the player while the warning/guard/grab/rush direction remains locked
  to where it began. When pivots overlap exactly, facings are kept opposite (not both the
  same way). Both behaviours are covered by `tests/facing.test.ts` and the facing captures.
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
  raw wall and simulated seconds; no frames/events were fabricated. The **delivered
  full-duel MP4 is time-compressed ×1.111 to the 60 Hz simulation clock** (audio atempo
  with it); the exchange MP4 is an unnormalized real-time capture. This applies only to
  the capture/transcode step, not to gameplay code.
- **G5/G6:** G5 is complete (full browser/viewport suite, contact traces, footage, build
  manifest, Before/After captures, review ledger). G6 preview/Live delivery was not
  performed during the game-build ticket, which had a no-deploy constraint; both were
  executed later on explicit owner instructions (see §9). Human review of the game and
  human audio audition remain manual steps.
- **Scope defaults:** the real-key full playthrough is an automated bot, not a human
  playtest; the "practiced player 90–150 s" target is supported by the bot mean (103.8 s)
  and the full-playthrough game clock, not claimed as a human result.

## 9. Deployment

G6 preview and Live delivery were not performed during the game-build ticket, which had a
no-deploy constraint. Both were executed later on explicit owner instructions:

- **Version-specific preview (2026-12-16):** <https://440fa09d.duel-on-huarong-road.pages.dev/>
  — Cloudflare Pages project `duel-on-huarong-road`, Environment Preview, branch
  `preview-merged-8aea185`, deployment `440fa09d-6895-4abd-bd7d-986a45d59a3d`, source `main`
  at `8aea185`. That project has no production deployment (production alias 404).
- **Live release (2026-12-16):** <https://heros-ds.pages.dev/> — project `heros-ds`,
  Production, branch `main`, deployment `79aa3b81-0ab2-47d2-b323-082dc31d7972`
  (<https://79aa3b81.heros-ds.pages.dev>), source `main` at `8aea185` (merge of PR #5). The
  previous production deployment `b07b9b7e-74c3-4685-858c-0954505fc465` (source `874453f`,
  `assets/index-B-iY8kXx.js`) was replaced at the live alias and remains reachable at its
  immutable deployment URL.
- Both deployments uploaded the same tested `dist/` (48 files) and match
  [`build-manifest.sha256`](build-manifest.sha256) 48/48.

Verification actually run against the Live URL after the release:

- All 48 deployed files fetched from <https://heros-ds.pages.dev/> match the manifest
  SHA-256; `index.html` SHA-256 `06c2dac1…` equals the tested build, serving
  `assets/index-DGkzw4Fc.js` and `assets/index-DsjaahVo.css`.
- Browser smoke (Chrome and Edge at 1280×720 and 1920×1080, canvas renderer; Chrome
  1280×720 default URL): title/resources load, real-keyboard exchange lands a hit
  (600 → 594 HP), `P` pauses with frozen tick, `Enter` resumes, Victory overlay (boss set
  to 1 HP via the debug hook, final real `J` hit) saves a record, `Enter` retry resets to
  100/600 HP phase 1; zero console, page, request or HTTP errors.
- A real-key full playthrough on the Live URL passed 12/12 browser checks (Victory at
  01:44.7 / 104.8 s simulated play, Guan Yu 58 HP, best combo ×6, phases 1–3 with
  rush/broadSwing/guard/spin warnings seen, overlay/records/retry, zero errors).
- Matched live Before/After captures (Chrome 1280×720 canvas: title, approach+`J` combat,
  pause) are in [`docs/screenshots/live/`](screenshots/live): Before = Production
  `b07b9b7e` / `874453f`, After = Production `79aa3b81` / `8aea185`.
- No Cloudflare credentials or runtime secrets live in this repository.
