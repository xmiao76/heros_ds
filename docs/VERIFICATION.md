# Verification report — Duel on Huarong Road

Date: 2026-12-14. Environment: Windows, Node.js 26.13.1, npm 11.18.0, TypeScript 5.9.3,
Vite 8.4.3, Phaser 3.90.0, Vitest 5.1.2, Playwright-core 1.66.0 driving system
Google Chrome 158.0.8127.108 and Microsoft Edge 159.0.4402.55. The machine has no GPU
acceleration available to the browser, so browser rendering ran in software
(~15–30 rendered fps; the 60 Hz simulation consequently advances slower than wall-clock
time there).

## 1. Baseline and deliverable

* **Baseline commit:** `8c9c394` ("Initial requirement"; parent `152a0f3` "Initial commit").
* **Baseline contents:** `.gitattributes` and `requirements.md` only (see `git ls-tree -r 8c9c394`).
* **Before:** **No runnable game existed.** No baseline game capture could be taken because the repository contained no application, so no before screenshot is presented or fabricated.
* **After:** this pull request (`agent/implement-game-requirements-8f4e37384632`): a complete static game, tests, documentation, screenshots and production archive.
* The production build (`npm run build`) emits 40 files / ~15.3 MB into `dist/`, which is generated (git-ignored) and can be reproduced from source with `npm ci && npm run build`. Merging is manual (each change is delivered as a pull request). Deployment status is recorded under Revision 4 below.
* **Revision 3 — full-video animation pass:** after the owner noted that the second Muse account had quota and asked for every non-video animation to be redone with video, all 37 remaining actions were regenerated as Muse image-to-video clips (37 new clips; 3 of them re-generated once after review) and the atlases, reference sheets and manifests were rebuilt so that **all 39 actions are video-derived**. Accounts used: `xmiao76@gmail.com` (29 clips), `xmiao76@hotmail.com` (8 clips + 5 retries) and the original `xmiao08@gmail.com` (2 clips). Details in `production-archive/VIDEO_PROVIDER_PROBE.md` and `clips.json`. The final full-suite run in §2.2/§2.3 was re-executed on this revision.
* **Revision 4 — live release and README:** on the owner's explicit instruction the merged build was published to Cloudflare Pages as the live site **https://heros-ds.pages.dev/** (project `heros-ds`, production branch `main`, deployment ID `b07b9b7e-74c3-4685-858c-0954505fc465`, source commit `874453f` = merge of PR #2, whose tree is identical to the tested commit `8c89ab4`). The live URL was verified in real Chrome (14/14 checks; see §2). The README now carries the experimental-project description ("developed by DeepSeek superAgent + DeepSeek 4.1 Flash 1214 model") and the live URL. The earlier non-production Preview of the same build remains at https://18a68c41.duel-on-huarong-road.pages.dev/ (project `duel-on-huarong-road`, Environment Preview, branch `preview-merged-8c89ab4`; that project has no production deployment).

## 2. Automated checks actually run

| Layer | Command | Result |
| --- | --- | --- |
| Type check | `npm run typecheck` (`tsc --noEmit`, strict) | Passed, no diagnostics |
| Unit tests | `npm test` (`vitest run`) | **111 / 111 passed** in 8 files (see below) |
| Production build | `npm run build` | Passed; `dist/` = 40 files / ~15.3 MB: `index.html`, hashed JS/CSS, arena + 17 WebP atlas pages (13.33 MB) + JSON |
| Browser suite | `node e2e/run-e2e.mjs` against `vite preview` of `dist/` | See §2.2 |
| Live deployment check | real Chrome 158, 1280×720, against **https://heros-ds.pages.dev/** | **14 / 14 checks passed**: page, JS bundle and atlas assets HTTP 200 (58 responses, none ≥ 400); no console/page errors or failed requests; start overlay, title/CTA/9-control guide, 1280×720 canvas, both fighters and all 17 atlas textures; audio waits for the gesture then runs after Enter; Enter starts the duel; a real-keyboard exchange (ArrowRight walk + J) landed a hit (Lü Bu 240 → 235 HP); P paused with the timer frozen and Enter resumed; finishing Lü Bu showed the Victory overlay; Enter retry reset to 100/240 HP and phase 1 |
| Balance simulation | part of unit tests (`tests/balance.test.ts`) | 12 / 12 seeds won, average 100.8 s (93.2–113.9 s), all three phases, 0 hits taken |

### 2.1 Unit / simulation tests (Vitest)

| File | Tests | Covers |
| --- | --- | --- |
| `tests/sim-basics.test.ts` | 11 | Opening state (Guan Yu left, Lü Bu right, outside both attack reaches), ready/start, full reset, movement + facing + arena clamp, ground-depth vs jump-height separation, victory/defeat, simultaneous-KO draw, combo timeout |
| `tests/controller-and-stepper.test.ts` | 21 | J+K chord priority in every order and window, J/K single-action expiry, double-tap dash window/consumption, reset semantics, controller→simulation integration (burst, jump kick, dash→rush), fixed-step 60 Hz equivalence across 30/60/75/120/144/240 Hz and irregular frame deltas, catch-up clamp, identical duel outcome at 60 Hz vs 144 Hz pacing |
| `tests/chain.test.ts` | 10 | Exact hit ticks and damage of the four-hit chain (22/24/28/38-tick attacks, hit ticks 6/7/9/13, damage 5/5/6/10), single damage per window, miss/block chain break, grace-window continuation and expiry, frontal guard block, back-attack bypass, depth miss, knockdown + 36-tick wake-up invulnerability, super armor during Lü Bu attacks, 4th-hit interrupt |
| `tests/specials.test.ts` | 17 | Dash timing/direction, Shoulder Rush hit/whiff/block and timing, jump arc/air time/landing, stationary and moving jump kick, whiff/block handling, jumping over Broad Swing, Dragon Burst single hit/cost/HP floor (5→1, 4→1, …)/no cost on miss or block, protection window, protection expiry before recovery ends |
| `tests/lubu.test.ts` | 24 | Phase move pools (I: Broad/Guard/Rush; II adds Grab; III adds Spin under pressure with cooldown), no three consecutive uses, shortened idle gaps, Broad Swing telegraph/hit/escapes, Rolling Rush direction lock at warning, wall stop, recovery punish, one-hit-only, Grab tick/hold/release/landing timing, no damage before landing, missed grab freedom, air/protection escape, Spinning Breakaway timing/radius/jump escape/recovery, phase thresholds once each (60 % / 30 %), both-at-once crossing, cancellation/queueing around hit-stun and knockdown, guard state timing and cooldown |
| `tests/corners.test.ts` | 20 | Real key samples (`PlayerController`) at all four arena corners: standing still takes the documented damage from each of the four moves, while holding the depth-away key escapes Broad Swing, Rolling Rush, Grab (plus jump escape) and Spinning Breakaway at every corner |
| `tests/storage.test.ts` | 7 | Defaults, persist/reload, fastest-victory replacement, longest-combo tracking across runs, draw/defeat not setting fastest time, corrupt/partial JSON tolerance, null store, throwing reads, throwing writes (quota) |
| `tests/balance.test.ts` | 1 | Scripted "practiced player" bot (reads visible duel state, plays through `PlayerController`) across 12 seeds: 12 wins, average 100.8 s, each reaching all phases; asserts ≥ 11 wins and 80–150 s average |

### 2.2 Browser tests (Playwright driving `vite preview` of the built site)

System Chrome and system Edge, viewports 1280×720 and 1920×1080. Every interaction
check sends real keyboard events and polls the live duel state; a few scenarios
stage deterministic positions/HP by setting simulation fields directly (stated
below). Raw results are in `e2e/.artifacts/report.json`, and the final full-suite run
is copied to [`docs/e2e-report.json`](e2e-report.json).

| Scenario | Checks | What it verified |
| --- | --- | --- |
| Start screen & real-keyboard controls (Chrome 1280×720) | 31 | Opening state, title/kicker/CTA copy, 9-control guide, HUD names/bars/markers/chips, timer & combo, 1280×720 stage & canvas, two fighters rendered, audio waits for gesture; Enter starts and unlocks audio; WASD/arrow movement + facing + depth; P pause freezes timer and shows controls + restart; Enter resumes; Esc pauses and Resume button resumes; window blur pauses with focus note, clears held input (no drift after resume); R restarts; M toggles mute (state/audio/label/localStorage), persists across reload and unmutes; zero console/page errors and failed requests |
| Combat showcase (Chrome 1280×720) | 20 | Real J presses: 4-hit chain → 26 damage, combo 4, knockdown; J+K chord → Dragon Burst (16 damage, −5 HP once); K then J → jump kick (9); double-tap dash + J → Shoulder Rush (8); active guard blocks frontal chain (0 damage, combo 0); hit from behind bypasses guard (5 damage, stagger); Grab connects/lifts without damage, throw release deals none, landing deals 15 once, down state; Broad Swing warning then 14 damage; Rolling Rush warning with real-key depth sidestep (no damage, Lü Bu carried to wall); Spinning Breakaway warning then 14 damage; phase II at 60 % and phase III at 30 % thresholds with HUD chip updates; mute button click |
| Win / loss / draw, records & retries (Chrome 1280×720) | 17 | Victory overlay (title/sub/elapsed/best combo/fastest/longest/Enter to retry), records written to localStorage and shown on results and start screen; Enter retry resets health, phase, thresholds, combo, timer, positions; second slower victory keeps fastest record; third run updates records consistently; repeated retries; defeat overlay and Enter retry; staged same-tick double KO → Draw overlay, record kept, Enter retry; zero errors |
| Corner escapes with real keys (Chrome 1280×720) | 7 (16 escape cases logged) | All four corners × Broad Swing, Rolling Rush, Grab, Spinning Breakaway: holding the depth-away key as soon as the warning appears avoids all damage; standing-still controls take 14/13/15/14 damage respectively |
| Storage unavailable (Chrome 1280×720, Storage methods throw) | 7 | Loads, starts, stages a victory → results overlay works, retry works, mute works in memory, reload shows no persisted records, zero errors |
| Full playthrough bot (Chrome 1280×720, real keyboard events, Canvas renderer for speed) | 8 | A practiced-player bot baits and sidesteps each move and punishes recoveries with real key events until Victory; reaches all three phases and all four move types; captures gameplay screenshots; records saved; Enter retry resets. Details in §2.3. |
| Chrome 1920×1080 | 12 | Stage fills 1920×1080, canvas backing 1280×720 filling stage, UI scale 1.5, overlay content inside viewport; real-key 2-hit chain (10), jump kick (9), pause freeze, mute, staged victory overlay, retry; zero errors |
| Edge 1280×720 | 12 | Same checks in Microsoft Edge |
| Edge 1920×1080 | 12 | Same checks in Microsoft Edge at 1920×1080 |

**Final full-suite run (all-video revision):** 9 / 9 scenarios, **126 / 126 checks**, 318.8 s
(`docs/e2e-report.json`).

### 2.3 Full real-key playthrough

Final run (Chrome 1280×720, Canvas renderer for software-rendering speed, all input via
Playwright keyboard events): the practiced-player bot defeated Lü Bu with **100 / 100 HP
(no damage taken)** and best combo 6. Duel time **143.0 s** (166.6 s wall; the 60 Hz
simulation advanced slower than wall-clock under software rendering; 7 443 bot
decisions). It reached phase I, II and III, saw and answered Broad Swing, Rolling Rush,
Grab and Spinning Breakaway, and captured six in-fight screenshots (`20`–`25`) plus the
victory overlay. The results overlay showed Victory with the elapsed time and records;
localStorage held the new fastest victory and longest combo; **Enter retry** started a
clean new duel. Earlier runs of the same bot took up to 207 s of duel time under heavier
software-rendering load; one earlier run took a single Spinning Breakaway hit in phase III
at a corner and still won (86/100 HP), after which the corner-aware dodge was tightened.

Note on the 90–150 s target: the tick-accurate offline bot that reads the duel every
tick finishes in 93.2–113.9 s (average 100.8 s), and the final real-key browser run
landed at 143.0 s of duel time, inside the target window. The browser bot is slower when
the software renderer is more heavily loaded because it decides at ~60 Hz against a game
that only advances 20–30 simulation ticks per second; its result is a verification
measurement, not the practiced-player optimum.

## 3. Requirement coverage (requirements.md)

### §1 The duel

| Requirement | Evidence |
| --- | --- |
| Open on the two fighters, Guan Yu left, Lü Bu right, just outside range, HUD, short control guide, "Press Enter to fight", whole arena in view | `tests/sim-basics.test.ts` (opening state, gaps > reaches); browser start-screen checks; `docs/screenshots/01-start-screen-1280x720.jpg`, `15-start-screen-*.jpg` |
| Pause and results overlays; no extra characters/mounts/waves/hazards/pickups/cutscenes/stages | `docs/screenshots/11-pause-overlay.jpg`, `12/13/14-*.jpg`; scene contains only the two fighters and arena background |
| Elapsed time, current combo, Lü Bu phase thresholds | HUD checks; phase marker/chip checks in showcase; `docs/screenshots/09-phase-2-stance.jpg`, `10-phase-3-stance.jpg` |
| 90–150 s target for a practiced player, no time limit | Scripted practiced-player bot: 12/12 wins, avg 100.8 s (range 93.2–113.9 s) — `tests/balance.test.ts`; no timer-based loss in simulation |
| End at 0 HP, simultaneous KO is a draw | Unit tests (victory, defeat, draw staged on same tick); browser results scenario (Victory/Defeat/Draw overlays) |
| Result, elapsed time, best combo, Enter to retry; restart immediately with full health and all combat state reset | Browser results scenario checks; reset unit test |
| Save fastest victory, longest combo, mute locally; work when storage unavailable | `tests/storage.test.ts` (7 tests); browser records + mute persistence + storage-unavailable scenario |

### §2 Arena and visual style

| Requirement | Evidence |
| --- | --- |
| Huarong Road clearing, fixed slightly elevated side view, worn brown earth, trunks/roots/dense grass, filtered daylight, grounded shadows, dust | `public/assets/arena/clearing.webp` (built from the archived master, vignette baked); screenshots `01`, `02`, `20`, `21`; shadows, dust, motes in `DuelScene` |
| Guan Yu visual identity, Lü Bu visual identity, consistent faces/costumes/lighting | Masters in `production-archive/masters/`; sprites and video-derived frames use those masters; inspected in reference sheets and screenshots |
| Original designs/animation/audio; avoid pixel art, cartoon proportions, oversized arcade effects | Photoreal masters and rig/video frames; procedural audio; restrained effects (sparks, dust, floating numbers, subtle telegraphs) |
| Every attack readable from body motion alone | Distinct wind-up/contact/recovery poses per action in reference sheets; distinct telegraph animations + VFX + sounds |
| Distinct sounds for movement, hits, blocks, landings; interface clear of action | `src/game/audio.ts` (separate synthesised sounds per event); HUD sits at top/bottom edges (screenshots) |

### §3 Controls and combat

| Requirement | Evidence |
| --- | --- |
| WASD/arrows move and set facing | Controller tests + browser movement checks |
| Double-tap dash; J during dash = Shoulder Rush | Controller double-tap tests; browser dash/rush showcase; unit hit/whiff/block tests |
| J: chain up to four confirmed hits ending in knockdown; miss/block breaks chain | `tests/chain.test.ts`; browser chain showcase (real keys) |
| K then J: jump then stationary/moving jump kick | Unit tests (stationary + moving); browser K→J checks |
| J+K: Dragon Burst — protected spinning strike, landed hit costs 5 HP once and leaves ≥ 1 HP, miss/block free | Controller chord tests; `tests/specials.test.ts`; browser J+K showcase |
| Enter start/resume/retry; P/Esc pause with controls + restart; M mute | Browser start/controls + results scenarios; mute persistence & storage-unavailable |
| Weapons carried throughout; ranges reflect weapon reach | All Guan Yu and Lü Bu attack animations keep the polearms in hand; `constants.ts` reaches (132–156 guandao, 112 jump kick, 160×66 Dragon Burst; 190 broad swing, 112 grab, 150×62 spin) |
| 60 Hz simulation independent of rendering; J+K priority; depth and jump height separate; damage once within one tick of contact; wake-up protection; pause on focus loss, clear inputs, explicit resume | FixedStepper & controller tests; DuelSimulation tick-based resolution; depth/z unit tests; wake-up tests; browser focus-loss check (uses real `blur` event, held key cleared) |

### §4 Lü Bu's three phases

| Requirement | Evidence |
| --- | --- |
| One continuous bar; earlier moves retained; transitions via stance + music without interrupting play | `tests/lubu.test.ts` move-pool tests; phase-shift rig animation + `phaseShift` sound + `AudioEngine.setMusicLevel`; HUD chips/screenshots |
| > 60 %: approach, Broad Swing, briefly Guard, straight Rolling Rush | AI candidate tests (phase 1 pool), move tests, browser showcase |
| > 30–60 %: adds Grab and Throw vs vulnerable grounded Guan Yu | AI pool test (phase 2 adds grab only in range); grab/throw unit + browser tests |
| > 0–30 %: adds Spinning Breakaway under pressure, shortens idle gaps | AI pool tests (pressure-gated, cooldown, out-of-range excluded), gap sampling tests; browser showcase |
| Distinct warning + reachable escape incl. corners; rush direction locked at warning start | Telegraph fields/labels/VFX/sounds; `tests/corners.test.ts` (20 tests) + browser 16 corner escape cases; direction-lock unit test |
| No three consecutive identical moves | Unit test over 500 AI decisions |
| Grab/release/landing synchronised; damage once on landing; missed grab leaves Guan Yu free | Unit timing tests (grab tick 37, release tick 61, landing +22 ticks, 15 damage once, control returns; whiff recovery 34 ticks and Guan Yu free); browser staged grab/throw check |
| Thresholds trigger once; all attacks stop on knockout | Phase threshold tests; KO test asserts further ticks are inert |

### §5 Character animation

| Requirement | Evidence |
| --- | --- |
| Full-body master per fighter + empty clearing; checked together at game size | Masters + arena in `production-archive/`; start-screen captures show both fighters at game size |
| Motion videos via image-to-video, original saved and decoded | **39 Muse clips archived** (`clips/raw/muse/*.mp4`, one per action; accounts, task IDs, prompts and checksums in `clips.json`); decoded with FFmpeg in `video_clips.py` |
| Action reference sheets with numbered frames/timing | `production-archive/reference-sheets/<fighter>/<action>.png` for all 39 animations, regenerated from the shipped video frames (frame index, key, tick offset, duration) |
| Transparent WebP atlases with JSON timing, pivots, event markers | `public/assets/fighters/*.webp` + `*.json` — 17 pages (Guan Yu 7, Lü Bu 10), 684 frames, 13.33 MB WebP; `src/game/generated/animations.json` (ticks, durations, anchors 290,475 / 330,548, events with frame/ms) |
| At least one complete video-derived action per fighter visible in normal play | **All 19 Guan Yu and all 20 Lü Bu actions are video-derived** and appear in normal play; every action is exercised by the browser suite or visible in the gameplay captures |
| Review for identity drift, sliding feet, clipping, cutout edges, abrupt transitions | Reference sheets, review montages and in-game captures inspected after the all-video pass; known issues now listed in §4 (Muse zoom/re-framing drift, redrawn costume details between clips, motion smear on fast falls, rig-pose reference silhouettes) — not claimed flawless |

### §6 Acceptance and delivery

| Requirement | Evidence |
| --- | --- |
| TypeScript + Vite + Phaser; static game with local assets; no runtime AI | `package.json`, `vite.config.ts`, `src/`; built `dist/` assets are local; no fetch/XHR to external services in source |
| Source, tested build, README, verification report | Repository source, `npm run build` output, `README.md`, this report |
| Production archive separate from shipped build containing masters, clips, reference sheets, processing scripts, credits | `production-archive/` (not copied into `dist/`; see its README and ASSET_CREDITS.md) |
| Type checks, unit tests, browser tests; Chrome & Edge at 1280×720 and 1920×1080 | §2 |
| Verify all phases, damage timing, corner escapes, throws, pause, mute, win, loss, draw, repeated retries; gameplay captures | §2 unit + browser scenarios; `docs/screenshots/` |
| §7 Cloudflare Pages preview / live release | **Done on owner instruction.** Preview: https://18a68c41.duel-on-huarong-road.pages.dev/ (project `duel-on-huarong-road`, Environment Preview, branch `preview-merged-8c89ab4`, non-production; that project's production alias returns 404). Live: **https://heros-ds.pages.dev/** (project `heros-ds`, production branch `main`, deployment `b07b9b7e-74c3-4685-858c-0954505fc465`, source `874453f`, deployment URL `https://b07b9b7e.heros-ds.pages.dev`). Both deployments were opened in real Chrome, assets loaded, an exchange played and retry exercised; live check 14/14 (§2). Earlier revisions of this report said "not performed" because the original ticket scope deferred deployment until the owner asked for it. |

## 4. Visual review notes and known issues

Reviewed screenshots (opened as images): start screen 1280×720 and 1920×1080, chain
finisher, Dragon Burst, Broad Swing warning, Rolling Rush warning, grab & hold,
throw landing, Spinning Breakaway warning, phase II/III stances, pause overlay,
victory, defeat, draw, browser-matrix captures, and playthrough captures.

Observed imperfections (kept honest rather than hidden):

1. **Muse is not fully camera-locked:** several clips slowly zoom or re-frame the character. The calibration anchors/scales each clip from its reference (idle/walk clips from their window start), but residual size drift of a few percent remains inside some actions (e.g. Lü Bu's idle and walk settle into their final scale during the first frames of the window).
2. **Costume and weapon details are redrawn per clip:** face, robes, armor and halberd/guandao ornamentation differ slightly from the masters and between clips, so chained actions (attack chain, grab → hold → throw) can show a small style change at the state seam even though the poses line up. A few poses (e.g. Lü Bu's throw recovery start) were generated from rig-pose references and retain a redrawn version of that silhouette.
3. **Motion smear / ghost frames:** the fastest clips (both knockdowns, dash, attack 4 finish) contain motion blur or a brief ghosted double exposure on some frames.
4. **Time compression:** the 37 new clips map 1–3.3 s of video onto 0.1–1 s of simulation time (roughly 1.5–7×; the two first-session clips as before), so fast attacks read as fast and a few 10-second clips (victory poses, Lü Bu's spin) are trimmed by their tick windows.
5. **Audio was not auditioned by ear** in this environment: tests confirm the AudioContext is created/unlocked on Enter, runs, mute toggles and persists, and no synthesis errors occur; sound design quality itself is unverified here.
6. **Software-rendered browser environment:** headless Chrome/Edge on this machine reached only ~15–32 rendered fps, so the fixed-step simulation ran slower than wall-clock time in the full real-key playthrough. Real-time 60 fps behaviour on GPU-backed Chrome/Edge and the full "normal speed" visual review were therefore not directly observed; the 60 Hz timing rules are covered by tick-exact unit tests instead.
7. **Draw verification in the browser is staged:** both fighters' lethal attacks were aligned to resolve on the same tick by setting simulation fields immediately before the tick; the same scenario is also verified deterministically in unit tests with real input intents.
8. **Difficulty and the 90–150 s aim:** the tick-accurate scripted practiced-player policy wins every seed without being hit and finishes in 93.2–113.9 s (average 100.8 s); the final real-key browser run took 143.0 s of duel time (166.6 s wall) with no damage. Both sit inside the 90–150 s target, but they are bot measurements: human first-time players may find phase III harder and take longer than 150 s, and earlier browser runs under heavier software-rendering load took up to 207 s of duel time.

## 5. How to reproduce

```powershell
npm ci
npm run typecheck
npm test
npm run build
npm run preview          # serve dist/ on http://127.0.0.1:4173
node e2e/run-e2e.mjs     # full browser suite (Chrome + Edge, 1280x720 and 1920x1080)
node e2e/run-e2e.mjs --only=matrix   # or a subset: start-controls, combat-showcase, results-retries, corner-escapes, storage-unavailable, full-playthrough, matrix
```

Asset pipeline reproduction is documented in `production-archive/README.md`.
