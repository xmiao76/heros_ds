# Duel on Huarong Road

**Play it live:** <https://heros-ds.pages.dev/>

An experimental single-player desktop browser game: **Guan Yu** faces **Lü Bu** in one
continuous duel in a woodland clearing on Huarong Road. Built with TypeScript, Vite and
Phaser 3 as a static site with local assets — no runtime AI calls, backend or accounts.

> This is an experimental project developed by DeepSeek SuperAgent. The executor model is
> DeepSeek 4.1 Flash 1214 and the evaluator model is GPT 6.3 Astra.

![Title screen](docs/screenshots/after/01-title-chrome-1280x720.jpg)

## Run it

Tested with Node.js 22 on Windows. From the repository root:

```powershell
npm ci            # install pinned dependencies (Phaser 3.90, Vite, TypeScript, Vitest)
npm run dev       # development server on http://127.0.0.1:5173
npm run build     # type-check + production bundle in dist/
npm run preview   # serve dist/ on http://127.0.0.1:4173
npm test          # Vitest unit/simulation/balance suite
npm run e2e       # Playwright browser suite against the running preview server
npm run capture:footage  # records the normal-speed review videos + timestamped sequences
```

`dist/` is a plain static bundle (HTTPS/static hosting only needed). The production archive
is not part of the build. Browser tests use the locally installed Chrome and Edge through
the pinned `playwright-core` toolkit; `e2e/lib.mjs` resolves it from the local game-tools
folder (adjust that path if the toolkit lives elsewhere).

## Controls

| Input | Action |
| --- | --- |
| `W A S D` / arrow keys | Move horizontally and in depth. **Both fighters always face each other while fighting**, including when walking away or crossing sides; movement direction does not turn Guan Yu's back to Lü Bu. |
| Double-tap left/right | Dash. Press `J` during the dash for a **Shoulder Rush** (even on its last ticks). |
| `J` | Chain up to four confirmed hits; the fourth knocks Lü Bu down. A miss or block breaks the chain. |
| `K`, then `J` | Jump, then perform a stationary or moving jump kick. |
| `J` + `K` | **Dragon Burst**: a briefly protected 360° spinning strike. On a hit it costs 5 HP once and never leaves Guan Yu below 1 HP; a miss or block costs nothing. |
| `Enter` | Start, resume or retry. |
| `P` / `Esc` | Pause/resume; the pause overlay lists the controls and offers Restart. |
| `M` | Toggle sound. |

## The duel

- Guan Yu has 100 HP; Lü Bu has 600 HP. Elapsed time, current combo, best combo and the
  60 % / 30 % phase thresholds sit on the HUD. There is no time limit; a simultaneous
  knockout is a draw.
- **Phase I (>60 %):** Lü Bu approaches, uses **Broad Swing**, briefly **Guards**, or
  commits to a straight **Rolling Rush**. The rush direction is locked when its warning
  appears.
- **Phase II (60 %–30 %):** adds **Grab and Throw** at close range against a vulnerable,
  grounded Guan Yu. The grab holds at arm's length, does no damage during the hold, and
  applies 15 damage once on landing, throwing Guan Yu well clear. A missed grab leaves him
  free to move and counter.
- **Phase III (≤30 %):** adds **Spinning Breakaway under pressure** and shortens idle gaps.
- Every boss move has a distinct ground warning whose shape is the **exact damage zone**
  (the same shared geometry module drives both the drawing and hit resolution), so there
  is no "safe-looking" ground inside the real reach. Depth or distance escapes work at
  every arena corner. No move is chosen three times in a row.
- Damage windows resolve once, exactly on their contact tick. Both fighters get brief
  wake-up protection. Movement/combat runs at a fixed 60 Hz independent of rendering.
- Both characters face each other throughout the fight (idle, walk, dash, jump, attacks,
  guard, grab/throw, hit, knockdown/getup, boss moves and results), including every source
  clip: Lü Bu's guard sheet and Guan Yu's victory stance use per-clip facing overrides, and
  the Broad Swing rig mirrors the body/cape layer so Lü Bu visibly faces his target while
  the hand-keyed fangtian sweep keeps its contact coordinates. Locked attack directions
  (Broad Swing/Guard/Grab regions, Rolling Rush lane, Shoulder Rush motion) remain fixed to
  the direction chosen when the move started, so crossing sides cannot turn a warning or a
  committed rush; the sprites simply turn to face the opponent while the locked mechanics
  and warning shapes stay put.
- Fastest victory, longest combo and mute preference are stored in `localStorage`; when
  storage is unavailable the game transparently uses an in-memory store.
- Pausing on focus loss clears held inputs and requires an explicit resume.

## Presentation

- Photoreal-style live-action look: new full-body character masters (Guan Yu, Lü Bu) and an
  empty Huarong Road clearing, generated for this revision; the arena is a fixed, slightly
  elevated ground plane with depth movement, contact shadows, dust, motes and subtle
  camera shakes. No pixel art or oversized arcade effects.
- Every action is video-derived or a documented rig fallback. Muse image-to-video produced
  37 clips (33 first pass + 4 review-driven retries, 3 of them rejected and archived); 39
  playable animations are packed into 22 transparent WebP atlas pages (874 frames,
  ~13.7 MB). See
  [`production-archive/README.md`](production-archive/README.md) for sources, prompts,
  failed attempts and reproducible processing.
- **Broad Swing** is the one textured-rig fallback: all three Muse attempts lost the
  fangtian huaji's spear tip/crescent side blades during the swing, so the clip's body,
  cape and plumes are kept and a clean fangtian halberd cut from the same clip's intact
  first frame is re-projected per frame. **Grab Hold** uses the accepted wide-framed third
  attempt `lb-grab-hold-a3`: Lü Bu's boots, plumes and halberd stay in frame, his free arm
  reaches out steadily (deterministically mirrored to match his base facing), and Guan Yu
  is lifted at the hand and drawn in front while seized. Attacks, jump landing and Dragon
  Burst briefly blend their recovery into the idle ready pose. A Grab is withheld when its
  444 px throw would land outside the 232 px screen-safe margin for the locked facing
  (bosses at a wall still grab and throw inward), so positions never snap and the wide
  lying frames stay fully on-screen; hit/knockdown render positions always equal logical
  positions.
- Audio is original and fully procedural (Web Audio): distinct movement, swing, hit,
  block, warning, grab, landing, phase and result cues plus a layered war-drum/plucked
  score that changes with Lü Bu's phase. No audio files are shipped.

## Verification and evidence

- [`docs/VERIFICATION.md`](docs/VERIFICATION.md) — plan, media-capability summary,
  requirement coverage, checks actually run (unit, balance, browser at Chrome/Edge ×
  1280×720/1920×1080), normal-speed footage/sequence references and known limitations.
- [`docs/REVIEWS.md`](docs/REVIEWS.md) — independent reviewer ledger (G0–G6, model/session,
  verdicts and resolutions).
- [`docs/media/`](docs/media) — normal-speed gameplay MP4s (the full duel includes the
  synchronized procedural audio mix and mute intervals) and timestamped tick/HP/audio
  sequences recorded from the built game.
- [`docs/CONTACT_TRACES.md`](docs/CONTACT_TRACES.md) — exact-tick pre/contact/post game
  frames for all 11 damaging windows, each paired with HP once-checks and its clip →
  reference-sheet → atlas → rendered-frame mapping.
- [`docs/screenshots/`](docs/screenshots) — matched **Before** (baseline `dd4d33d`) and
  **After** captures, plus the contact-trace frames for the README/PR.

## Project layout

| Path | Purpose |
| --- | --- |
| `index.html`, `src/style.css` | 1280×720 logical HUD, title, control panel, pause/results overlays and responsive stage scaling. |
| `src/game/constants.ts` | Tunable 60 Hz combat timing, ranges, damage, phases. |
| `src/game/combatZones.ts` | Shared ground-plane danger-zone geometry for warnings and damage. |
| `src/game/sim/` | Pure simulation: `DuelSimulation`, fixed stepper, `PlayerController`, seeded RNG, types. |
| `src/game/app.ts`, `src/game/audio.ts`, `src/game/records.ts` | Mode/key handling, procedural audio, local records. |
| `src/game/scene/DuelScene.ts` | Phaser canvas layer: sprite frames, shadows, telegraphs, VFX. |
| `src/game/generated/animations.json`, `public/assets/` | Generated clip manifest + atlas pages/arena. |
| `tests/` | Vitest suites: simulation, controller, chain, specials, boss phases/moves, corners, zones, storage, animation manifest, balance bot, natural AI grab. |
| `e2e/` | Playwright browser scenarios, practiced-player bot, footage capture. |
| `production-archive/` | Masters, raw clips (including failed retries), processing scripts/configs, reference sheets and provenance JSON. |
| `docs/` | Verification/review records, e2e report, media and screenshots. |

## Deployment

Hosted on Cloudflare Pages (account `a54824d70e220d541705c4aee789b08a`).

- **Live site:** <https://heros-ds.pages.dev/> — Pages project `heros-ds`, production branch
  `main`. Production deployment `79aa3b81-0ab2-47d2-b323-082dc31d7972`
  (<https://79aa3b81.heros-ds.pages.dev>) was published from `main` at commit `8aea185`
  (merge of PR #5) on the owner's instruction on 2026-12-16. All 48 deployed files match
  [`docs/build-manifest.sha256`](docs/build-manifest.sha256).
- **Version-specific review preview (non-production):**
  <https://440fa09d.duel-on-huarong-road.pages.dev/> — Preview deployment of the same build
  in the `duel-on-huarong-road` project (branch `preview-merged-8aea185`); that project has
  no production deployment.
- `npm run build` emits the static site to `dist/` (48 files). To publish a new revision,
  build it, run the checks in [`docs/VERIFICATION.md`](docs/VERIFICATION.md), then deploy
  with Wrangler: `npx wrangler pages deploy dist --project-name=heros-ds --branch=main
  --commit-hash=<sha> --commit-message="..."` for production, or pass a non-`main`
  `--branch` for a version-specific Preview URL. No environment variables, secrets,
  Functions or server code are needed, and no Cloudflare credentials or runtime secrets
  live in this repository.
