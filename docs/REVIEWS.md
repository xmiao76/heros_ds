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

_Pending._ (Verdicts and reviewer session continuity will be recorded here.)

## G5 and G6

_Not started; only after independent PASS of the retrospective G1–G4 gates._
