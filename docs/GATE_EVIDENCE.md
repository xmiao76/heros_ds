# Gate re-review evidence digest (final candidate)

Ticket: xmiao76/heros_ds#4 · PR #5 · branch `agent/redo-game-from-scratch-6a32b8b88a04`
Final code candidate: **`67d2bfc`** · baseline: **`dd4d33d`** (previous runnable game, PR #3)

Owner request (issue #4, 2026-12-16T19:33:13Z): fix the remaining "characters don't face each
other when fighting" issue, then review every step in `requirements.md` again and ensure
GPT-6.3 Astra reviewed each gate; redo all review work where unsure, fix findings.

## What changed since the earlier G0–G4 PASS on `928aa21`

Code diff `928aa21..67d2bfc` touches only facing/rush plus tests:
`src/game/animTypes.ts` (per-clip baseFacing), `src/game/scene/DuelScene.ts` (flip by clip
facing), `src/game/sim/DuelSimulation.ts` (faceEachOther; boss attackDir locks; player
rushDir from dashDir; Rush backReach 0), generated manifest (two baseFacing overrides) and
tests (`facing.test.ts`, `stepper.test.ts`, `sim-basics.test.ts`, `anim.test.ts`).
Assets: per-clip facing for Boss guard (+1) and Player victory (−1); Broad Swing rig now
mirrors only the body layer (`mirrorBody`), repairs the cutout's grip-occlusion gap
(`_repair_weapon_gap`), re-keys windup/recovery grips to the mirrored hands and erases the
leftover original pole (ticks 84–96). Production-archive code: `postprocess.py`,
`rigs/broadswing.json`; manifest/all atlases rebuilt. No boss AI, damage, controls,
scoring, camera, clips or pipeline input changed otherwise.

Gate log (reviews on final candidate): **G0 PASS** (`astra-g0-recheck`), **G1 PASS**
(`astra-g1-r5`, final bounded recovery/windup-contact sheets), **G2 PASS** (`astra-g2-r2`,
bounded delta review incl. stepper tests), **G3 PASS redo** (`astra-g3-redo`, 64/64
targeted tests rerun, 12/12 scripted victories), **G4 PASS** (`astra-g4-recheck`, bounded
facing/Broad Swing recovery and exchange sheet review), **G5 PASS** (`astra-g5-r3`,
bounded evidence check on merged `8aea185` / code `67d2bfc`), **G6 BLOCKED**
(`astra-g6-status`: no authorized preview deployment; no deploy permitted here — human
deploy/smoke/resubmit). The earlier G0–G4 passes on `928aa21` remain in `docs/REVIEWS.md`;
the final gate rows are recorded there.

## G2 · Controls and duel

Evidence:
- `npx vitest run` on `67d2bfc`: **149/149 tests, 12 files** (includes render-rate tests).
- Tests by requirement: `tests/controller.test.ts` (J+K priority both orders/same tick,
  held J, K→J jump then separate J, double-tap dash, WASD/arrows/opposites/diagonals,
  reset clears held/chords/dash buffers); `tests/specials.test.ts` (dash, Rush single hit,
  controller late-J dash context, J on every dash tick both directions, J after dash is
  attack, J+K during dash is Burst, guard blocks Rush, jump/jumpKick moving/stationary,
  Burst single 20/self-cost 5 once/HP floor 1, 360° footprint, miss costs 0, guarded Burst
  costs 0, protection startup/active, missed Rush resets); `tests/chain.test.ts` (4-hit
  chain, one hit/window held, miss breaks chain, late-J grace, queued input on miss, front
  guard block, behind bypass, wake-up protection both sides); `tests/sim-basics.test.ts`
  (60 Hz elapsed, ground depth vs horizontal range, jump height separate, victory/defeat,
  same-tick draw, combo expiry, reset); `tests/storage.test.ts` (fastest/longest/mute
  persistence, corrupt data, absent/throwing storage, in-memory, formatting);
  `tests/facing.test.ts` (mutual facing every tick incl. walking away, crossing,
  jump/dash, boss moves with locked attackDir, guard visual/backstab, real PlayerController
  dash-away Rush early/late both directions, chord-window crossing, edge bounce);
  `tests/stepper.test.ts` (2 s at 144/60/30/20/12.5 fps = 119–120 ticks; 60 s gap clamped
  to 4 ticks; identical 90-tick simulation trace across all five render rates);
  `tests/anim.test.ts` (clip facing overrides and manifest integrity).
- Browser suite `docs/e2e-report.json` on `67d2bfc`: **10/10 scenarios, 251/251 checks**,
  started 2026-12-16T20:38:59Z, finished 20:44:24Z, 325.2 s. `title-controls` 46 (title,
  audio gesture, start, movement + mutual facing, real-keyboard dash-away Rush both
  directions, pause/resume, focus-loss auto-pause + held-input clearing, restart, mute
  persistence), `combat-showcase` 40, `results-records` 20 (Victory/Defeat/Draw, records,
  retry), `storage-unavailable` 11, `matrix` 56 (Chrome+Edge × 1280×720/1920×1080),
  `renderer-default` 4, `full-playthrough` 12 (real-key bot to Victory + retry).
- Owner override recorded: §3's "Horizontal movement sets facing" is superseded by the
  owner's explicit "both characters always need to face each other while fighting";
  movement still moves, facing always follows the opponent; locked move directions
  (Rush lane, warnings, guard side) remain locked.

## G3 · Boss and pacing (redo)

Evidence:
- Targeted unit run on `67d2bfc`: `npx vitest run tests/lubu.test.ts tests/corners.test.ts
  tests/zones.test.ts tests/balance.test.ts` → **64/64 passed**. Covers thresholds 60%/30%
  exactly, once-only triggers, queued stance behind hit/move/knockdown without freezing,
  phase pools (I: Broad/Guard/Rush; II adds Grab; III adds Spin under pressure with
  cooldown, earlier moves kept), shortened Phase-III idle gaps, never three consecutive
  same moves across seeds, each move's warning/hit/once/escape (Broad depth/behind/leave;
  Rush locked direction, lane, wall stop, corner escape, misses crossed target; Grab
  warning→hold→release→landing 15 once, lock/return control, natural Phase-II AI Grab,
  miss leaves free; Spin once 14 + knockdown, depth/jump escape, long recovery), guard
  raises 7 ticks/lowers 46/cooldown, armor on light hits, whiff recovery never hits twice,
  no attacks while down/getting up; `corners.test.ts` all four depth-corner escapes and
  wall Grab withholding/inward throws; `zones.test.ts` drawn zone = hit geometry both
  facings (previously understated points, arena edges/corners); `balance.test.ts`.
- Balance (unit run): **12/12 victories, avg 103.8 s, range 100.0–106.2 s**, every seed
  (101…1212) visits phases 1,2,3 and moves broadSwing/guard/rush/spin; it is a bot result,
  not a human pacing claim (90–150 s target, no timeout).
- Browser: `warning-zones` 13 (reviewer/mirror points inside take exact once damage;
  outside safe), `natural-grab` 6 (seed-1 phase-II AI Grab chosen naturally, hold, landing
  15 once, 444 px clear), `corner-escapes` 43 (all corners warning escapes both facings;
  Broad/Rush/Spin standing damage; wall-trap Grab withheld; inward wall throws land
  x=536/744 gap 444 fully on-screen), `combat-showcase` 40 (phases II/III banners/music/
  pools, stances, all moves/warnings), `full-playthrough` 12 (phases 1–3, warnings
  rush/broadSwing/guard/spin, 104.6 sim s, HP72, best combo 6, Victory + retry).
- Regression from `928aa21`: boss thresholds/pools/zones/corners/AI unchanged (diff only
  facing/Rush/rig as above); guard facing fix and Broad Swing body/grip/continuity fix are
  visual; player Rush keeps dash direction and only hits ahead. Old G3 PASS on `928aa21`
  reused for unchanged items; this is the redo on `67d2bfc`.

## G4 · Full presentation

Evidence:
- Contact traces (`docs/CONTACT_TRACES.md`, `docs/contact-traces.json`,
  `docs/screenshots/contact/`): **11 damaging actions, 33 pre/contact/post frames, every
  HP once-check passes** (J1 20, J2 22, J3 24, J4 36, jump kick 8, Burst 18, Shoulder Rush
  6, Broad Swing 40, Spin 2, Rolling Rush 35, Grab landing 36); clip→reference sheet→
  atlas page→rendered frame mapping in the report. Broad Swing contact screenshot now
  shows body and rig facing Guan Yu, continuous held halberd; recovery samples
  `docs/screenshots/facing-gallery/broadswing-recovery.jpg` (ticks 54/66/72/84/96, both
  facings) and windup/contact (`broadswing-windup-contact.jpg`).
- Facing evidence: `docs/screenshots/facing/01..07` + `docs/facing-evidence.json` (8
  captures; all mutual:true; Guard behind/backstab, Broad Swing crossed locked warning,
  victory pose) and the 39-animation in-game gallery
  (`docs/screenshots/facing-gallery/summary-player.jpg`, `summary-boss.jpg`).
- Media: `docs/media/exchange-both-ways.mp4` (26.25 s wall / 23.55 sim; two unbroken
  exchanges, centered/wall-trap/inward grabs, Broad Swing hit −14; contact sheet
  `docs/media/exchange-contact-sheet.jpg`); `docs/media/full-duel.mp4` (6138 ticks,
  102.3 sim s, HP 44/0, best combo 6, phases I–III, mute checks, Victory/retry; 105.2 s,
  normalized ×1.111; AAC stereo 48 kHz); `docs/audio-capture-analysis.json` (overall peak
  0.653/rms 0.0248; start-mute plateau 0.126–0.961 s raw, peak 0.00034/rms 2.9e-5; cue
  0.022 before mute; signal 0.230 after).
- Provenance: 37 Muse clips incl. 4 retries and rejected attempts archived;
  `production-archive/reference-sheets/rig-fallback/`; `clips/raw/muse/lb-broad-swing-a2/a3`
  and `lb-grab-hold-a2`; `clips.json`, `masters.json`, `asset-build.json`; Broad Swing
  rig fallback (body mirrored, gap-repaired weapon, grip keys, pole eraser) documented in
  `production-archive/README.md`/`ASSET_CREDITS.md`/`rigs/broadswing.json`.
- Prior G4 PASS on `928aa21` covered contact timings/audio/mute/HUD; the facing/G1 fixes
  changed Broad Swing visuals (and guard/victory facing) only; current evidence above is
  regenerated on `67d2bfc`.

## G5 · Local candidate

Evidence:
- `npx tsc --noEmit` clean; `npm test` **149/149** in **12 files**; `npm run build` clean.
- `docs/e2e-report.json`: 10/10 scenarios, **251/251 checks**, 325.2 s, started
  2026-12-16T20:38:59Z, finished 20:44:24Z; matrix 56 covers Chrome+Edge × 1280×720 and
  1920×1080; renderer-default 4 (default WebGL); full-playthrough 12.
- `dist/`: 48 files, 15,596,402 bytes; SHA-256 manifest `docs/build-manifest.sha256`;
  no `production-archive/`; static local assets, no AI service/backend/accounts. Preview
  server `http://127.0.0.1:4173` serves this `dist/`.
- README and `docs/VERIFICATION.md` describe final behavior and known limitations
  (Grab withheld when throw cannot land screen-safe; backpedal walk cycle; locked attack
  side while sprites face; headless captures/time normalization; no human playtest/audio
  audition).
- G6 preview delivery: **not performed** (no deployment/Cloudflare permitted here); human
  review/merge and manual publishing of the tested `dist/` are required.
