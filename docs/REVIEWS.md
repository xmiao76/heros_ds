# Independent review ledger — ticket `xmiao76/heros_ds#4`

Reviewer: **GPT-6.3-Astra**, provider `codex`, model `gpt-6.3-astra`, reasoning effort `high`,
subagent `astra-g0-g4-reviewer` (DSH session `14e9c21a-edf4-4c50-8f49-5493017b7d67`).
The reviewer is a separate subagent, not the Eval/router session. The Executor never
self-approves; every gate verdict below comes from the reviewer.

Owner instructions:
- trigger `8e54f3256541199e0c0f61e9e3af876f` (issue #4 comment 7766511824): preserve all work,
  pause further development/assets until independent retrospective G0–G4 review, do not
  self-approve, do not deploy Live.
- trigger `6fb8401436a6ba071d9d621cdfb7abee` (comment 7766938993): cross-model subagent
  selection enabled, resume preserved implementation, run retrospective G0–G4 with
  `provider="codex"`, `model="gpt-6.3-astra"`, `reasoning_effort="high"`, resolve REWORK
  findings, obtain independent approval before G5/G6, never substitute another reviewer.

The earlier BLOCKED state (only `deepseek-official` selectable) is superseded: after the
owner enabled cross-model selection, `list_subagent_models` listed `codex — ChatGPT (Codex)`
and `codex/gpt-6.3-astra` with reasoning efforts `low/medium/high/xhigh/max/persistent`.

## Round 1 — retrospective G0–G4

Candidate: commits `ea6bf6d` + `bcf361a` (baseline `dd4d33d`).

| Gate | Verdict | Classification | Summary of independent findings |
| --- | --- | --- | --- |
| G0 · Baseline and scope | **PASS** | KEEP | Both old (`dd4d33d`) and new builds run; plan approved; 293-file candidate diff; reviewer independently reran typecheck and 132/132 tests in 9 files. Noted that `docs/REVIEW_STATUS.md` misstated the file/test count and bot average. |
| G1 · Playable exchange | **REWORK** | REPAIR | Live real-key exchange right-facing worked. Findings: no continuous game-size visual exchange both ways; `attack1` sheet ended in an over-shoulder pose instead of ready; `rush` source clock stepped backward (~0.35 s) at charge→recovery. |
| G2 · Controls and duel | **REWORK** | REPAIR | Draw/retry, focus pause, mute persistence, Burst cost/guard/depth, 60 Hz independence traced; same-tick draw and retry verified. Finding: late J presses during the last 3 dash ticks resolved into normal attack instead of Shoulder Rush. Non-blocking: Burst described as radial but same-depth target behind missed. Saved report only covered full-playthrough. |
| G3 · Boss and pacing | **REWORK** | REPAIR | Thresholds at 366/360 and 186/180, phaseShift once, grab/throw timing, anti-repeat, corners passed. Exact 12 balance seeds averaged **103.78 s** (not 101.9 s). Finding: warning boundaries understated reachable damage — Broad Swing at (600,625), Grab at (675,615), Rush at (350,585) took damage outside the drawn shapes. No natural grab occurred in those bot runs. |
| G4 · Full presentation | **REWORK** | REPAIR | Jump kick/controls/HUD/result clear; attack4 contact contradiction confirmed: at local t36 the blade was extended backward; Grab hold torso/head occlusion, unclear hand attachment; landing head still behind boss; Broad Swing t0 double crescent became a single curved blade by t78–96; actual damage at t40 used broadSwing_013. |
| G5 · Local candidate | Not reviewed | — | Pending after G1–G4 approval. |
| G6 · Preview delivery | Not reviewed | — | No deployment; Live untouched. |

The reviewer's opening instruction for every request was:
“Act only as the quality reviewer. Read `requirements.md` in this checkout, including the role
rules, §8 and the sections for the requested gate. Check only this gate and its regression
risks. Do not edit files or deploy. Return the §8 verdict with evidence.”

## Repairs after Round 1 (for Round 2 review)

### G1 repairs
- `attack1` was retimed (`anchors [[0,1.25],[20,2.27],[50,3.4]]`; contact frame now shows the
  blade/haft extended forward) and gets a `settle` crossfade over ticks 40–50 into the idle
  ready pose, so the sheet ends where the idle loop begins. Clear recovery sheet:
  `production-archive/reference-sheets/player/attack1.png`.
- `rushRecover` source clock is now strictly forward of `rushCharge`: charge window
  `1.45–3.00 s`, recovery `3.00–3.75 s` (same clip, no time reversal). `land` after `jump`
  is also monotonic (`2.72–3.40 s`) and attack4/burst use forward-only windows.
- Normal-speed evidence both ways: `docs/media/exchange-both-ways.mp4` with timestamped
  sequence `docs/media/exchange-both-ways-sequence.md` / `.json`:
  title → Enter, right-facing approach (real ArrowRight) → attack1 → hitstun → full
  recovery/idle seam, forced Rolling Rush warning → charge → recovery with a real S depth
  sidestep, Grab → arm-extended hold → throw → clear landing → getup, mirrored left-facing
  approach → attack1 hit → idle, and Broad Swing contact with depth sidestep. The sequence
  records every state/tick/HP change, markers and wall-vs-sim seconds.
- Full normal-speed AI-driven duel with phase cues, audio cue counts and mute checks:
  `docs/media/full-duel.mp4`, `docs/media/full-duel-sequence.md` / `.json`.

### G2 repairs
- `PlayerController.press(code, tick, { dashActive })` records dash context at the moment of
  the J press; if the chord resolves after the dash ended, the command is `rush` (not
  `attack`). `App` supplies `{ dashActive: sim.player.state === 'dash' }` on keydown;
  `DuelSimulation` accepts the late `rush` in idle/walk. J+K still resolves to Burst first;
  a J pressed after the dash is still a normal attack. A unit loop covers every dash tick
  0–17 in both directions (`tests/specials.test.ts`). In the browser scenario an in-page
  frame watcher dispatches the J DOM `keydown` into the real window/`App.onKeyDown` path on
  the first rendered dash `stateTick >= 15` in both directions (headless rendering may
  present every other tick; the observed tick is recorded in the check details), then
  verifies Shoulder Rush; a real-key post-dash J confirms it becomes a normal `attack1`.
  J+K during a dash remains Burst in unit tests.
- Dragon Burst footprint is now a true 360° ellipse (`(dx/164)² + (dy/68)² ≤ 1`); it hits
  behind and both sides at the same depth and is blocked by Guard only from the guarded
  side, matching the “spinning strike” description. Unit cases cover behind/front/side and
  just outside the ellipse.

### G3 repairs
- New shared module `src/game/combatZones.ts` defines the danger zones used by both damage
  resolution and the ground warnings. Broad Swing and Grab are drawn as the full reachable
  rectangle; Rolling Rush is drawn across the whole lane (max travel 392 + front reach 96 +
  behind lip 18, lane depth ±40); Spinning Breakaway uses the same ellipse in warning and
  active spin. The reviewer points (600,625), (675,615), (350,585) and mirrored right-facing
  points are inside the new warnings and still take damage; points just outside the real
  reach stay safe. `tests/zones.test.ts` sweeps edges/corners in both facings and compares
  each with a real forced move; `e2e/run-e2e.mjs` scenario `warning-zones` replays the
  reviewer's points in Chrome, captures `18-warning-*` screenshots and checks outside-safe
  points.
- Boss balance: the repaired suite's 12 scripted seeds (101…1212, step 101) again give
  12/12 victories, mean **103.8 s**, range 100.0–106.2 s, all phases and phases' moves seen
  (`npx vitest run tests/balance.test.ts --reporter=verbose --disable-console-intercept`).
  The earlier 101.9 s claim is withdrawn; the Round 1 reviewer independently measured
  103.78 s on candidate `ea6bf6d`, matching this rerun. Test counts in this ledger come
  from the final `npm test` run.
- Natural grab: `tests/lubu.test.ts` now lets the ordinary phase-II candidate pool act with
  no forced move (passive Guan Yu at dx=100); seed 1 naturally selects Grab, and the test
  checks capture → hold 26 + release 12 → flight 24 → landing 15 timing. Browser scenario
  `natural-grab` stages the same seed/phase through `sim.reset(1)` (no `forceBossMove`),
  captures `19-natural-ai-grab-hold-chrome-1280x720.png` and
  `19b-natural-ai-throw-landing-chrome-1280x720.png`, and checks HP 100→85 and the 444 px
  landing separation.

### G4 repairs
- `attack1` and `attack2` were retimed with forward contact poses (attack1 contact at
  2.27 s, attack2 contact at 2.10 s); `attack4` puts contact tick 36 on the forward sweep
  (`anchors [[0,1.0],[36,1.70],[48,1.78],[64,2.9],[76,3.65]]`, holding the clearly
  forward-extended blade through ticks 36–48). Check
  `production-archive/reference-sheets/player/{attack1,attack2,attack4}.png`: the
  `CONTACT` frames show the blade extended forward toward the target; attack1 ends in the
  idle ready pose.
- Grab/Throw: Grab Hold uses the accepted retry `lb-grab-hold-a2`, whose left arm extends
  horizontally at shoulder height from 1.67 s and holds; Guan Yu is held at that hand
  (`holdOffset` 204 px, `grabbed` offset `[0,-10]`, drawn in front of Lü Bu while seized).
  Throw flight is 240 px beyond the hold at 600 px/s, so landing separation is 444 px — the
  landed body is clear of Lü Bu. `tests/chain.test.ts`, `tests/lubu.test.ts`, `e2e` checks
  verify separation and wake-up protection.
- Broad Swing: after three unsuitable Muse attempts (`lb-broad-swing`, `-a2`, `-a3`), the
  documented textured-rig fallback replaces the failed weapon region while keeping the
  first clip's body/cape/plume motion. The rig extracts the clean fangtian head + shaft from
  the same clip's intact first frame, removes the malformed weapon with a morphological
  mask plus hand-keyed erasers for the residual wing/shaft on recovery ticks 60–72, and
  re-projects the intact halberd per frame using hand-keyed grip/angle keys
  (`processing/rigs/broadswing.json`, `processing/postprocess.py`). Failed attempts,
  prompts/task IDs and review sheets are preserved (`reference-sheets/rig-fallback/`,
  `clips.json`). New sheet: `production-archive/reference-sheets/boss/broadSwing.png`
  (the fangtian head is present in every frame; contact frame 13 at tick 39 is the
  forward-up sweep and the recovery frames 21–32 hold it upright).
- Attack1/2/4, Burst and grab/hold were retimed so contact and recovery poses are readable;
  Burst also gets a settle into idle. Normal-speed full duel plus the scripted exchange
  videos above are the audiovisual/sequence evidence (audio itself is procedural Web Audio;
  the video has no audio track, while cue counts, mute checks and the full-playthrough cue
  state are recorded in the sequences and e2e report).

### Validation run on the repaired candidate (before Round 2 submission)
- `npm test`: **10 test files, 142/142 tests passed**. `npx tsc --noEmit` clean;
  `npm run build` succeeded (static bundle in `dist/`).
- Balance command above: 12/12 wins, mean 103.8 s, range 100.0–106.2 s; every run saw
  phases 1,2,3 and broadSwing/guard/rush/spin.
- Affected browser scenarios on the final built assets (Chrome 1280×720, real keys except
  the noted in-page keydown dispatch): `combat-showcase` 40 checks pass (includes the three
  late-dash J dispatches both directions, frozen contact-tick contact check, chain finisher,
  Burst, jump kick, grab/hold/land, warnings, phase stances); `warning-zones` 13 checks pass
  (six reviewer/mirror points take damage inside the new warnings; three outside points stay
  safe); `natural-grab` 6 checks pass (AI-selected grab, hold, landing 15 damage, 444 px
  separation at landing).
  `title-controls` passed 40 checks after the gameplay/control repairs (before the final
  non-control asset retime); the complete G5 suite is still pending review approval.
- Footage: `docs/media/exchange-both-ways.mp4` (15.4 s wall / 12.4 simulated s across five
  scripted scenes, raw real-time capture; forward blade at contact, attack1 settles to idle,
  rush recovery clock forward, grab hold at arm's length, 444 px clear landing, left-facing
  mirror, Broad Swing rig) and `docs/media/full-duel.mp4` (complete AI duel: mode result,
  6491 ticks = 108.2 sim s, 44/0 HP, best combo 6, phases 1–3, rush/guard/broadSwing/spin
  warnings, mute toggled false→true→false at start/phase II/phase III, Enter retry; raw wall
  126.26 s, MP4 time-compressed by wall/sim = 1.166 to the 60 Hz simulation clock → 110.8 s
  playback; raw WebM retained in `e2e/.artifacts/footage/full-duel.webm`; sequence rows keep
  raw wall times). Timestamped JSON/Markdown sequences record markers, HP/tick/state rows,
  wall-vs-simulated seconds, audio cue counts and mute toggles.

### Review-driven evidence rules
- Counts in this ledger are the ones actually printed by the final commands; stale claims
  from the removed `REVIEW_STATUS.md` are superseded by this file.
- Round 2 submission will include the repaired commit and the same reviewer session
  (or a successor with the same provider/model if the session ends).

## Round 2 — G1–G4 re-review

Reviewer `astra-g0-g4-reviewer`, model `codex/gpt-6.3-astra`, same session
`14e9c21a-edf4-4c50-8f49-5493017b7d67`, checked candidate `54d1a12` against `ea6bf6d`
(clean worktree; `npm test` 142/142 in 10 files, `npm run typecheck` passed).

| Gate | Verdict | Summary of findings |
| --- | --- | --- |
| G0 | (previously PASS) | Candidate retained. |
| G1 | **REWORK** | Exchanges were separate staged scenes (A then a reset/teleport for B; mirrored D stopped at attack1; E did not show the mirrored rush), masking hit-recovery→rush transitions and not meeting §5's two complete exchanges. Attack1 sheet showed double-exposed weapons during its settle tail. Visible attack1/attack4/Burst contact timing deferred to G4. |
| G2 | **PASS** | Late-dash J → Shoulder Rush both directions, J+K precedence, Burst ellipse, draw/retry, fixed-step and earlier focus/storage/results evidence hold. |
| G3 | **PASS** | Independent both-facing probes matched the warned/damage zones (Broad Swing 200/40 vs 207/0, Grab 125/30 vs 129/0, Rush 450/0 vs 450/41, Spin 160/0 vs 161/0); damage ticks, natural selection, balance mean 103.8 s and corner/interruption/anti-three tests hold. Throw presentation stayed under G4. |
| G4 | **REWORK** | Visible contact timing: attack1 overlapped the target from tick 18 but damaged at 20; attack4 first overlapped at 30/32/34 but damaged at 36; Burst overlapped at 12–16, was clear at damage tick 18 and its weapon pointed behind. Trace evidence lacked tick-by-tick pre/contact/post frames for all windows (Shoulder Rush, Spin, attack3, Rolling Rush, kicks). Hold art (a2) used a clip that zoomed in and hard-truncated legs/halberd; landing clipped at the viewport edge. Full duel had no audio track. Broad Swing was shown only as a miss. |

Limitations reviewer noted: FFmpeg 449 frames=17.96 s video vs 15.41 s trace interval; 25 fps is
not tick proof; they inspected frame sequences and telemetry rather than continuous playback
or audio listening.

## Round 3 repairs (submitted for G1 + G4 re-review; G2/G3 unchanged unless retest says otherwise)

- **G1 complete exchanges:** `e2e/capture-footage.mjs exchange` now records two unbroken
  exchanges. Exchange 1: right-facing ArrowRight approach → real J attack1 → hit reaction →
  full recovery to idle → Rolling Rush forced in place (disclosed) → warning → charge → real
  S sidestep → forward recovery; sequence tick runs 1→225 with no reset/reposition. Exchange 2
  is the same mirrored left-facing (1→210). Resets happen only between these two exchanges.
  The attack1 settle was shortened (fromTick 46→50; the tick-46 sample is skipped at w=0 and
  only tick 48 is a 50 % crossfade sample before idle at 50) so the contact sheet has one
  short transition frame into idle. `docs/media/exchange-both-ways.mp4`
  is now 7 scenes: the two complete exchanges, centered Grab both facings, two corner throws
  (landing clamp), and a confirmed Broad Swing hit (HP 100→86 once).
- **G4 contact timing (final values in Round 4 addendum below):** attack1 anchors
  `[0,1.25],[22,2.27],[50,3.4]` put first target overlap at tick 20 (damage 20); attack4's
  first overlap/extensions were iterated until the first visible frame is tick 36 (damage
  36); Burst was anchored so its first non-zero overlap is the forward sweep at tick 18
  (damage 18); jumpKick was anchored so the tucked-leg pre-pose holds through tick 6 and the
  extended kick first appears at tick 8 (damage 8); Spin is resampled at 2-tick steps and
  its final mapping/offset places the halberd across the target at the active tick 2.
  Attack3's first overlap is tick 24 vs damage 25 (within one tick). Reference sheets
  regenerated.
- **G4 traces:** `e2e/capture-contact-traces.mjs` (new `npm run capture:traces`) holds the
  clock and advances one normal fixed step at a time (`__duel.hold(true)` +
  `__duel.stepTicks(1)`, real key events), capturing exact-tick pre/contact/post 1280×720
  screenshots for all 11 damaging windows and pairing them with HP once-checks and manifest
  frame/atlas/clip coordinates. Output: `docs/CONTACT_TRACES.md`,
  `docs/contact-traces.json`, `docs/screenshots/contact/` (33 frames). Contact ticks:
  attack1 20, attack2 22, attack3 25, attack4 36, jump kick 8, Burst 18 (also −5 self cost
  once), Shoulder Rush 6, Broad Swing 40, Spin 2, Rolling Rush 35, Grab landing (throw tick
  36). Every `once` check passes.
- **G4 hold art:** attempt 3 `lb-grab-hold-a3` was generated with a wide full-body prompt
  (Muse selected account `xmiao08@gmail.com`; 48 s) and accepted: sampled bbox y108–886,
  x250–744 of 960, so boots, plumes and the full halberd stay in frame; the free arm is
  extended and steady. Pipeline now supports `"mirror": true` (anchor mirrored, frames
  flipped after keying) so the boss's base facing reaches screen-left. `grabHold` uses a3
  mirrored with anchors `[0,1.8],[8,2.2],[26,3.6]`; sheets show full body and intact fangtian
  in all 14 frames. a2 (zoom/crop) and a1 are archived rejected; clip log/provenance updated
  (37 clips, 4 review-driven retries).
- **G4 landing edges:** thrown flight x is clamped to `[232,1048]` (central throws keep
  444 px separation; corner throws land at 232/1048, 268 px from Lü Bu and fully in frame);
  downed/getup/defeat/hit sprites are also visually clamped to state-appropriate margins.
  Verified in the exchange both facings at center and corners plus the natural-grab browser
  scenario (centered landing 444 px). Unit chain test updated for the clamp.
- **G4 audio:** `AudioEngine` now exposes a verification tap from master → compressor →
  MediaStreamDestination; `capture:footage full` records that post-compressor mix with
  MediaRecorder while the bot plays, holds mute 1 s at the start and 300 ms at phase II/III,
  and muxes normalized audio (atempo) into `full-duel.mp4` (AAC stereo 48 kHz). Raw audio is
  retained. Analysis in `docs/audio-capture-analysis.json`: overall peak 0.567, start-mute
  plateau 0.20–0.75 s peak 3e-5 / rms 3e-6, initial cue peak 0.022 before mute and signal
  after unmute peak 0.224. The final capture: mode result, 6352 ticks (105.9 sim s), HP
  72/0, best combo 6, phases 1–3, warnings rush/broadSwing/guard/spin, mute checks
  false→true→false at start/phase II/phase III, Enter retry; raw wall 114.25 s vs sim 106.0 s,
  MP4 time-compressed ×1.078 (109.2 s) with the audio offset/aligned (2.08 s lead-in).

Validation for the Round 3 candidate is recorded in `docs/VERIFICATION.md`: `npm test`
142/142 in 10 files, `tsc` clean, build clean; balance 12/12 wins, mean 103.8 s, range
100.0–106.2 s; exchange and full-duel recaptured; contact traces 11 actions / 33 frames /
all once-checks; browser scenarios combat-showcase 40, warning-zones 13, natural-grab 6,
corner-escapes 40 and full-playthrough 12 checks passed. G2/G3 passing checks were reused
where behavior was unchanged (animation retimes, landing clamp and verification hooks do
not alter controls, warning geometry or boss selection; the full unit suite and affected
browser scenarios were rerun).

## Round 4 repairs (while the Round 3 request was open)

The reviewer's live probes while Round 3 was in progress found further G4 presentation
issues; all were fixed before the final G1/G4 submission:

- **No state-only warps / no throw snapping.** The previous throw flight clamp and
  DuelScene state-based edge offsets could jump a sprite at walls (e.g. release x92 → x232
  in one tick, landing under the boss; hitstun x92→232→92). Both clamps were removed:
  render x always equals logical x. Instead the simulation withholds a Grab when its
  computed 444 px throw landing would fall outside the 232..1048 screen-safe band (for the
  locked facing, with the held position clamped at the arena edge), both in AI candidate
  eligibility and in `forceBossMove`. Player trapped between boss and wall: no warning, no
  throw, no position change. Boss at a wall facing into the arena: grab works and lands
  fully on-screen with the full 444 px separation (x=536 left / 744 right). Tests updated:
  136 unit tests (the 8 corner grab parameterizations expecting a throw toward the wall
  were replaced by explicit wall-trap/withheld + inward-throw tests both sides), new
  e2e corner checks, and the exchange now records the exact reviewer extremes (px92/bx212
  and mirror -> withheld) plus inward extreme throws both sides.
- **Broad Swing visible contact.** Rig keyframes at contact now swing the fangtian halberd
  head down-left into the target core: tick 36 stays out of the target, keyframe 39 is
  grip (260,290) angle −105°, 42 is (262,295) −102° (spear tip ~canonical (115,329),
  target core 96–144 × 288–368), 45 transitions back, 48 returns to the existing recovery
  track. Tick-39 frame now has 2124 pixels in the target core (was only cape contact) and
  the contact screenshot shows the halberd across Guan Yu's torso.
- **Spin visible contact.** Spin is resampled at step 2 with anchors
  `[0,2.31],[2,2.551],[6,2.65],[84,3.7]` and a +16 px vertical sprite offset, so active
  tick 2 shows the horizontal halberd sweep across the target's torso core at dx=140
  (damage 2); the contact screenshot confirms the shaft crosses Guan Yu's upper body
  rather than passing above his head. Feet shift 16 px; no frame touches the canvas edge.
- **Trace bookkeeping.** `CONTACT_TRACES.md` relative links now drop the `docs/` prefix;
  the grab-landing row maps the actually displayed player clip (gy-downedThrow, since
  `downedThrow` is selected for throw knockdowns) plus the boss throw frame
  (`throw_018`, throw stateTick 36), instead of the boss's knockdown sheet; all 33 frames
  and once-checks regenerated on the final build.
- Final local numbers for this build: 136 unit tests / 10 files; tsc/build clean; contact
  traces 11 actions, all once checks passed; browser checks rerun: combat-showcase 40,
  warning-zones 13, natural-grab 6, corner-escapes 43, full-playthrough 12 all passed;
  balance 12/12 mean 103.8 s. Exchange and full-duel videos were recaptured on the final
  assets.

## Final G1–G4 verdicts (after Round 4, candidate `928aa21`)

Reviewer `astra-g0-g4-reviewer`, `codex/gpt-6.3-astra`, same session
`14e9c21a-edf4-4c50-8f49-5493017b7d67`:

- **G1 PASS** (candidate `928aa21`): final exchange markers finish at tick 226/214 (the
  annotated 225/210 values were the pre-final tick count by one, corrected in this ledger
  context); independently replayed real-key approach → J → −6/reaction → both idle →
  forced-in-place Rush → real S sidestep → both idle in live Chrome; no internal reset or
  reposition; real video-derived attack/charge/recovery atlas frames, readable mirrored
  staging; 767 frames decode at 1280×720. No blocking G1 defect. Limitations: staged boss
  choice (not organic AI), frame/live-automation evidence, no human viewing/input-latency
  test. (The ledger's earlier "1→225/1→210" wording should be read as continuous with no
  reset; exact end ticks are 226/214.)
- **G4 PASS** (candidate `928aa21`): 136/136 unit tests rerun; all 11 window traces and live
  fixed-step damage checks pass in both facings at near-reach torso: J1 20/20, J2 22/22,
  J3 24/25, J4 36/36, Burst 18/18; Broad Swing cape overlaps early but the rig reaches at
  t39/40 and Swing/Spin visibly cross the upper body; kick tucked t4, leg extension/−12 t8;
  Shoulder 6, Spin 2, Rolling Rush 35, throw landing 36 each debited once through recovery;
  original/rejected rig attempts and hold replacement inspected. G3 delta independently
  checked: px92/bx212 and mirror withheld; inward wall throws x536/744 gap444 once; exact
  x232/1048 allowed vs 231/1049 withheld; max logical/sprite x discrepancy zero including
  prior hit warps. Full-duel markers phases I–III, victory 6169 HP58/0 retry; decoded 2647
  frames 105.88 s, AAC stereo 48 kHz 105.877 s, peak −5.6 dB, mute plateau 1.804–2.438 s
  at −60 dB; audio transients average within −10/−50 ms of HP-bar drops across thirds.
  No blocking finding. Nonblocking polish: J3 t25 blade tip ends flat at x≈722; J3/J4
  floating numbers can stack over contact; retain disclosed rig t69–72 seam, edge halos,
  headless timing, conditional Grab and short phase-II/III mute caveats; verification's
  "no re-timed" applies only to raw capture (clarified).
- G2 PASS and G3 PASS from Round 2 remain in force (G3 delta rechecked above).
- Limitations the reviewer records: contact sampled per damaging window, not every
  spacing; no human audition; no claim of watching continuous playback; no G5/G6 review.

## G5 and G6

Independent G1–G4 PASS was received on `928aa21`; G5 (full browser/viewport suite, Before/
After captures, build manifest, docs) and PR #5 were then completed. G6 preview/Live
deployment was **not** performed by the agent under the ticket's no-deploy constraint; a
human should merge the PR and publish the static build (see `docs/VERIFICATION.md` §9).
PR #5 was subsequently rejected by the owner for a new rule; see the follow-up below.

## Owner follow-up after PR rejection — mutual facing

Owner comment on issue #4 (2026-12-16T18:01:50Z, trigger
`3dae007833969afc88f8ab976026ef47`): *"PR rejected, When two characters are fighting, they
always need to face each other. Please redo the relevant work and have GPT-6.3 Astra review
after all related change."* This supersedes the controls-table reading "horizontal movement
sets facing".

Changes (implementation details, test evidence and facing screenshots in
`docs/VERIFICATION.md` §4 "Owner follow-up after G5 — mutual facing" and
`docs/facing-evidence.json` / `docs/screenshots/facing/`):

- `faceEachOther()` runs at the end of every fight step; facing is always derived from the
  fighters' relative positions (both flip when someone crosses; overlapping pivots keep
  opposite facings).
- Locked mechanical directions are decoupled: boss `attackDir` (set at each move start) for
  Broad Swing zone/damage, Guard side, Grab zone/hold/throw, Spin knockback; existing
  `rushDir` for Rolling Rush; `telegraph.facing` for drawings; player `rushDir` for
  Shoulder Rush and `dashDir` for Dash. All other player hits use the current mutual facing.
- New `tests/facing.test.ts` and updated `tests/sim-basics.test.ts`; unit total 146/146 in
  11 files; balance unchanged 12/12, mean 103.8 s. title-controls e2e now 46 checks;
  affected e2e subset 134 checks passed. Facing evidence captures all report `mutual:
  true`; guard backstab still lands with both sprites facing; Broad Swing crossed warning
  stays locked left and deals no damage (HP100).
- Independent review by `astra-g0-g4-reviewer` (`codex/gpt-6.3-astra`, same session
  `14e9c21a-edf4-4c50-8f49-5493017b7d67`) on commit 0d4651c returned **REWORK** despite
  the state assertions passing:
  1. Guard screenshot showed both characters looking left (player x920, boss x760). Lü Bu's
     guard sheet faces RIGHT from tick 2–58, but fighter-wide `baseFacing=-1` flipped it
     wrong in both directions. Fix: per-clip `baseFacing` overrides (`boss.guard=+1`,
     `player.victory=−1` — the only other reversed sheet found in the audit), manifest
     support and `DuelScene` flip-by-clip; rebuilt assets; `tests/anim.test.ts` asserts
     exactly those two overrides; screenshots 04/05/07 refreshed.
  2. `startRush` locked the auto-facing at chord resolution, so double-tapping away and
     pressing J during the dash reversed the Rush and hit Lü Bu; crossing during the chord
     window also reversed it (and the generic −18 px back-reach could hit the passed boss).
     Fix: lock `rushDir` from `player.dashDir` (J press during the dash, including late
     buffered J), use it for rush motion/hit/knockback and set Rush's behind-reach to 0;
     facing still tracks the opponent. Added real-`PlayerController` tests (dash-away both
     directions, early tick 3 and late tick 19; crossing during the chord window both
     directions), e2e real-keyboard dash-away checks both directions (title-controls 46)
     and unit/anim coverage (146 tests/11 files). Balance rechecked 12/12, 103.8 s.
- **Final facing verdict: PASS** on `279a59e` / evidence `934ce50` (GPT-6.3 Astra reviewer
  `astra-facing-reviewer`, after the original reviewer session hit repeated TRANSPORT
  failures and a fresh-reviewer attempt was stopped before reporting): *"PASS — 279a59e /
  934ce50. No blocking findings. All 146 tests passed, including the nine facing tests and
  both-direction Shoulder Rush regressions. Guard and victory screenshots visibly confirm
  corrected orientation. Independent live Chrome replay was not completed."* Limitation
  recorded: the final reviewer verified code, tests and screenshots but did not finish its
  own live Chrome replay; live browser evidence is the agent's real-keyboard e2e suite
  (251/251 on 279a59e) and captures, which the reviewer had previously probed live in the
  rework pass. Fresh G5 artifacts for the final facing build (After captures, contact
  traces, exchange/full-duel footage/audio, build manifest, full browser suite) are
  refreshed and listed in `docs/VERIFICATION.md`.

## Owner follow-up 2 — still not facing; redo every gate review

Owner comment on issue #4 (2026-12-16T19:33:13Z, trigger
`7b2f4b2c2bd099d543de55b3aff0ed04`): *"The characters doesn't face each other when
fighting, and it is still not totally resolved. Besides this, please review every step in
the original requirements.md, and ensure the review model GPT-6.3 Astra did the review
after every step. If you are not sure, please redo all the review work, and then redo all
the problems identified after the review, including the issue of characters not facing
each other when fighting."*

- **Root cause found with a new in-game all-animation gallery** (39 frozen clips both at
  their normal bases): Broad Swing's source body/cape/plume footage still faced **right**,
  away from Guan Yu, while the rig weapon swept left; guard and victory were already fixed
  and the other 36 clips faced correctly. Fixed in `postprocess.apply_rig_weapon` via
  `mirrorBody` (rigs/broadswing.json): only the body layer is mirrored about the canvas
  centre; the hand-keyed weapon layer keeps its contact coordinates. Rebuilt assets,
  reference sheet, contact traces, footage, After captures and facing evidence all show
  body and weapon now facing the target.
- **Redo of the review campaign:** because the prior G0–G4 PASS verdicts were issued on
  `928aa21` (before the facing rework) and the later facing PASS covered only the facing
  change, every gate in `requirements.md` §8 is being re-reviewed on the final build by
  fresh GPT-6.3 Astra subagents (explicit `provider=codex, model=gpt-6.3-astra`), one
  verdict per gate, in order G0 → G1 → G2 → G3 → G4 → G5. Any REWORK findings are fixed
  and the gate resubmitted before advancing. Gate verdict log (the reviewer instruction
  from `requirements.md` §8 is included in each request):

  | Gate | Candidate | GPT-6.3 Astra verdict | Notes |
  | --- | --- | --- | --- |
  | G0 | `67d2bfc` (checked as `c4013a0` + Broad Swing `mirrorBody` working tree; later commits add facing/grip/continuity fixes and evidence only) | **PASS** | Reviewer `astra-g0-recheck`: baseline PR #3/`dd4d33d` spot-checked against git and its worktree; plan covers #4, facing override, reuse/regressions; no blocker. Action for G5: reconcile VERIFICATION counts (143→146) and stale candidate labels; done before G1. G6 remains BLOCKED (no deploy). |
  | G1 | `38ebee6` → `494282c` | **REWORK** (two verdicts) | `astra-g1-final` on `38ebee6`: windup (ticks 6–15) weapon far left of hands and recovery (72–96) weapon floating right. First fix re-keyed grip keys. `astra-g1-r2` on `494282c`: gross side mismatch fixed, but recovery still showed the rig halberd's head disconnected from its shaft (weapon cutout had a hand-occlusion gap in the source frame0) and a leftover original pole still held by the hand (ticks 84/96, frames 28–32; t40/−14 good). Second fix: `_repair_weapon_gap` fills the grip-occlusion gap inside the lower-shaft columns, and recovery anchors are re-keyed to the actual mirrored hand (t72 [256,278,−8], t78 [252,286,−6], t84/90/96 ≈[262,318→263,320,−9]) so the rig's lower shaft overlays the source pole; reference sheet regenerated. Resubmitted after full rebuild/evidence refresh. |
  | G1 (final) | 67d2bfc | **PASS** | Reviewer stra-g1-r5 (bounded two-sheet check after transport/stop failures): recovery shows one continuous held halberd at ticks 54, 66, 72, 84, 96 in both facings — the head joins the upright shaft through the grip, no second pole or detached head; windup stays held and the t39 blade reaches the torso-edge target both ways. Historical G1 exchange/Grab/provenance evidence unchanged and reused; no video playback, browser or test reruns in this bounded check. |
  | G2 | `67d2bfc` | **PASS** | Reviewer `astra-g2-r2` (bounded delta review after one earlier G2 reviewer run was stopped at 10 min): inspected `docs/GATE_EVIDENCE.md` G2 digest, `tests/stepper.test.ts` (90-tick traces at 144/60/30/20/12.5 fps; 2 s = 119–120 ticks; 60 s gap clamp = 4 ticks) and `docs/screenshots/facing/01-walk-away-left.jpg` (both sprites visibly face inward); relied on the prior `928aa21` G2 PASS for unchanged bindings/flows; digest reports 149/149 unit, 251/251 browser checks covering J+K priority, chain/guard, Burst cost/floor, depth/height, wake-up, single hit, draw, pause/focus clear, records/storage, outcomes/retries and real-keyboard Rush/facing. No G2 regression; no tests/browser rerun in this bounded check; limitation: strict allowlist excluded a fresh read of requirements.md. |
  | G3 | `67d2bfc` (HEAD `295cc01` docs-only) | **PASS** (redo) | Reviewer `astra-g3-redo`: read role rules, §§1/4/8 + G3 evidence/history; reran `vitest` targeted command once → 64/64 passed across lubu/corners/zones/balance. Verified thresholds 366→360 and 186→180, once-only queued stances without freezing, retained I Broad/Guard/Rush, II grounded-vulnerable close Grab, III pressure Spin/cooldown + shorter gaps, no triples, warning geometry both ways, locked Rush, depth/jump/behind/range escapes, all four corners and unsafe wall-grab withholding; missed grabs leave control; hold/release/landing deals 15 once; lethal test + simulation guard support no post-KO attacks; 12/12 scripted victories mean 103.8 s (100.0–106.2), all phases and all four moves each seed; 90–150 s is a target not a timeout/human claim. e2e report records warning-zones 13, natural-grab 6, corner-escapes 43, combat-showcase 40, full-playthrough 12 (bot victory 104.6 sim s, HP72, combo6; natural AI grab tick 89/137 HP85 gap444). Findings: no G3 defect. Noted 928aa21→67d2bfc is not literally visual-only: boss mechanics now use locked `attackDir` for guard/swing/grab/spin fallback independently of tracked facing; boss Rush still locks at warning; AI/thresholds/damage/pacing unchanged; player Rush follows dash and hits ahead. Limitations: no human playtest, audio/video playback or browser rerun; reused prior unchanged evidence; balance seeds did not exercise Grab (covered separately). |
  | G4 | `67d2bfc` | **PASS** | Reviewer `astra-g4-recheck` (bounded): read requirements §§2–5/8 and G4 evidence/history; inspected `docs/screenshots/facing-gallery/broadswing-recovery.jpg` (both facings, ticks 54/66/72/84/96: Lü Bu faces Guan Yu, one continuous held halberd, no detached head/leftover shaft/cutout hole) and `docs/media/exchange-contact-sheet.jpg` (consistent identity/scale/lighting, readable Rolling Rush warning/charge/sidestep/recovery, Grab hold + −15 landing, Broad Swing recovery at 86 HP, clear HUD). Contact checks (11 actions/33 frames, single damage within windows), phase cues, audio/mute and provenance relied on the supplied digest + prior accepted evidence; no blocking presentation regression. Limitations: bounded frame-sequence review, no video playback/audio audition/browser/tests, exchange sheet does not isolate Broad Swing tick 40; Muse drift/halos, backpedal sliding and between-sample transitions remain non-blocking risks. |
  | G5 | `67d2bfc`, merged `8aea185` | **PASS** | Reviewer `astra-g5-r3` (ultra-bounded, evidence-only after two earlier G5 runs were stopped): read `docs/GATE_EVIDENCE.md` candidate status + G5 section; confirmed evidence of clean TypeScript/build, 149/149 tests in 12 files, 10/10 browser scenarios / 251/251 checks incl. Chrome+Edge resolution matrix, default WebGL and full playthrough, `dist/` 48 files (15,596,402 bytes) with SHA-256 manifest, no production archive or runtime backend/AI dependencies, local preview and documented limitations. No missing/inconsistent G5 evidence; G6 remains BLOCKED separately. Limitations: did not rerun tests/build/browser or independently verify artifacts; no deployment. |
  | G6 | `67d2bfc` | **BLOCKED** | Reviewer `astra-g6-status`: no authorized preview deployment exists — 127.0.0.1:4173 is local dist, not Cloudflare Pages; the ticket prohibits agent deployment/Cloudflare configuration, so no immutable deployment URL, deployed build ID, confirmed preview environment, production before/after or remote smoke results. Requirements §§7–8 make G6 mandatory; local checks cannot pass it. Human action: deploy the exact G5-tested dist for `67d2bfc` against its manifest to a verified non-production Pages project/branch, record project/branch/environment=preview/production unchanged/hash URL/build ID, verify build identity/assets, play an exchange and retry, then resubmit G6. Live is separate and not authorized. |

  (G6 is not executable by the agent under the ticket/system no-deploy constraint; it is
  recorded honestly rather than claimed.)
