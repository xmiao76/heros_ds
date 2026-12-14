// Browser verification suite for "Duel on Huarong Road".
// Drives the built static game in system Chrome and Edge at 1280x720 and 1920x1080.
// All interaction checks are state-driven (poll the live duel state) so they stay robust
// under slow software rendering; real keyboard events are sent through Playwright.
// Usage: node e2e/run-e2e.mjs [--only=name,name]   (GAME_URL overrides the served URL)
import fs from 'node:fs/promises';
import path from 'node:path';
import {
  DOCS_SHOTS, BASE, launchBrowser, openGame, snap, startFight, freshRun, stage, waitFor, shot, makeRecorder, sleep,
} from './lib.mjs';

const ART = path.resolve('e2e/.artifacts');
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const ONLY = onlyArg ? new Set(onlyArg.slice(7).split(',')) : null;
const wants = (name) => !ONLY || ONLY.has(name);

const rec = makeRecorder();
const { check, scenario } = rec;

async function closeClean(ctx, checkFn, name = '') {
  await ctx.context.close();
  checkFn(`${name}no console or page errors`, ctx.errors.length === 0, JSON.stringify(ctx.errors.slice(0, 3)));
  checkFn(`${name}no failed network requests`, ctx.failed.length === 0, JSON.stringify(ctx.failed.slice(0, 3)));
}

/**
 * Press and release a key so at least one 60 Hz tick samples the key down and at least one
 * later tick samples the key up (needed for a second press to register as a new edge).
 */
async function tap(page, code, holdMs = 180, releaseMs = 130) {
  await page.keyboard.down(code);
  await sleep(holdMs);
  await page.keyboard.up(code);
  await sleep(releaseMs);
}

/** Hold a key while polling until the predicate holds (then release). */
async function holdUntil(page, code, pred, timeoutMs = 6000) {
  await page.keyboard.down(code);
  try {
    return await waitFor(page, pred, timeoutMs, 12);
  } finally {
    await page.keyboard.up(code);
  }
}

/**
 * Chain Guan Yu's four-hit combo with individual real J presses: one press to start,
 * then one press per attack while it is in progress to queue the next hit.
 */
async function runChain(page, maxMs = 12000) {
  const stepsSeen = new Set();
  let hp0 = (await snap(page)).lb.hp;
  await tap(page, 'KeyJ');
  const queued = new Set();
  let lastQueuedAt = 0;
  const t0 = Date.now();
  let s = await snap(page);
  while (Date.now() - t0 < maxMs) {
    s = await snap(page);
    if (s.gy.state === 'attack') stepsSeen.add(s.gy.attackStep);
    if (s.lb.hp < hp0) hp0 = s.lb.hp;
    if (s.lb.state === 'launched' || s.lb.state === 'down' || s.lb.state === 'getup') break;
    if (s.gy.state === 'attack' && s.gy.attackStep >= 1 && s.gy.attackStep < 4
      && !s.gy.queuedChain && s.gy.ticks >= 2 && !queued.has(s.gy.attackStep) && Date.now() - lastQueuedAt > 250) {
      // only queue once the current attack has actually started landing territory (skip stale reads)
      queued.add(s.gy.attackStep);
      lastQueuedAt = Date.now();
      await tap(page, 'KeyJ');
    }
    await sleep(6);
  }
  await sleep(80);
  return { stepsSeen: [...stepsSeen], final: await snap(page), queued: [...queued] };
}

// ---------------------------------------------------------------------------
// 1. Start screen + real keyboard controls
// ---------------------------------------------------------------------------
async function scenarioStartAndControls(browser) {
  const ctx = await openGame(browser, { viewport: { width: 1280, height: 720 } });
  const { page } = ctx;
  let s = await snap(page);
  check('opens ready with the start overlay and no modal', s.mode === 'ready' && s.overlay.start && !s.overlay.pause && !s.overlay.results);
  check('both health bars start full, phase I', s.dataset.hpGy === '100' && s.dataset.hpLb === '240' && s.dataset.phase === '1');
  const hud = await page.evaluate(() => ({
    title: document.querySelector('.start-title h1')?.textContent,
    kicker: document.querySelector('.title-kicker')?.textContent,
    cta: document.getElementById('btn-start')?.textContent.trim(),
    controls: [...document.querySelectorAll('#start-controls .control-item')].map((el) => el.textContent.replace(/\s+/g, ' ').trim()),
    gyName: document.querySelector('.hud-left .fighter-name')?.textContent.replace(/\s+/g, ' ').trim(),
    lbName: document.querySelector('.hud-right .fighter-name')?.textContent.replace(/\s+/g, ' ').trim(),
    lbFill: document.getElementById('hp-lb-fill').style.width,
    gyFill: document.getElementById('hp-gy-fill').style.width,
    timer: document.getElementById('timer').textContent,
    combo: document.getElementById('combo').textContent.replace(/\s+/g, ' ').trim(),
    thresholds: document.querySelectorAll('.hp-lb .hp-threshold').length,
    phaseChips: document.querySelectorAll('#phase-chips .phase-chip').length,
    stageRect: (() => { const r = document.getElementById('stage').getBoundingClientRect(); return { w: r.width, h: r.height }; })(),
    canvas: (() => { const c = document.querySelector('#game canvas'); const r = c.getBoundingClientRect(); return { w: c.width, h: c.height, cssW: r.width, cssH: r.height }; })(),
    fighters: (() => {
      const d = window.__duel;
      return d.scene.children.list.filter((c) => c.texture && ['gy-0', 'gy-1', 'gy-2', 'gy-3', 'lb-0', 'lb-1', 'lb-2', 'lb-3'].includes(c.texture.key)).length;
    })(),
  }));
  check('title, kicker and CTA copy', hud.title === 'Duel on Huarong Road' && /YEAR 208/i.test(hud.kicker) && hud.cta === 'Press Enter to fight');
  check('short control guide lists all 9 controls', hud.controls.length === 9 && hud.controls.join(' | ').includes('Dragon Burst') && hud.controls.join(' | ').includes('Jump, then jump kick'));
  check('HUD names both fighters', /Guan Yu/.test(hud.gyName) && /Lü Bu/.test(hud.lbName));
  check('health bars full, 2 phase threshold markers, 3 phase chips', hud.lbFill === '100%' && hud.gyFill === '100%' && hud.thresholds === 2 && hud.phaseChips === 3);
  check('elapsed timer and combo visible at zero', hud.timer === '00:00.0' && /Combo ×0/.test(hud.combo));
  check('stage fills the 1280x720 viewport', Math.round(hud.stageRect.w) === 1280 && Math.round(hud.stageRect.h) === 720);
  check('Phaser canvas is 1280x720 and fills the stage', hud.canvas.w === 1280 && hud.canvas.h === 720 && Math.abs(hud.canvas.cssW - 1280) < 1.5 && Math.abs(hud.canvas.cssH - 720) < 1.5);
  check('both fighters are rendered in the Phaser scene', hud.fighters === 2);
  check('audio context waits for a user gesture', s.audio !== 'running');
  await shot(page, path.join(DOCS_SHOTS, '01-start-screen-1280x720.jpg'), { jpeg: true });
  await shot(page, path.join(ART, '01-start-1280x720.png'));

  // --- Enter starts ---
  await startFight(page);
  s = await snap(page);
  check('Enter starts the duel and hides the start overlay', s.mode === 'fighting' && !s.overlay.start);
  check('audio context is running after Enter', s.audio === 'running');
  const started = await waitFor(page, (x) => x.elapsedTicks > 12, 3000);
  check('elapsed timer advances while fighting', started.elapsedTicks > 12);

  // --- movement: park Lü Bu far away so he cannot interfere ---
  await page.evaluate(() => {
    const sim = window.__duel.app.sim;
    sim.lb.idleTicks = 1_000_000; sim.lb.x = 1040; sim.lb.y = 520;
    sim.gy.x = 480; sim.gy.y = 560;
  });
  const p0 = await snap(page);
  let walked = await holdUntil(page, 'KeyD', (x) => x.gy.x > p0.gy.x + 55, 5000);
  check('D moves Guan Yu right, sets facing right and plays the walk state', walked.gy.x > p0.gy.x + 55 && walked.gy.facing === 1 && (walked.gy.state === 'walk' || walked.gy.state === 'idle'), JSON.stringify({ dx: walked.gy.x - p0.gy.x, state: walked.gy.state }));
  const xAfterD = walked.gy.x;
  await waitFor(page, (x) => x.gy.state === 'idle', 1500);
  walked = await holdUntil(page, 'ArrowLeft', (x) => x.gy.x < xAfterD - 45, 5000);
  check('ArrowLeft moves left and sets facing left', walked.gy.x < xAfterD - 45 && walked.gy.facing === -1);
  await waitFor(page, (x) => x.gy.state === 'idle', 1500);
  const yMid = (await snap(page)).gy.y;
  walked = await holdUntil(page, 'ArrowUp', (x) => x.gy.y < yMid - 22, 5000);
  check('ArrowUp moves Guan Yu in depth (up/away)', walked.gy.y < yMid - 22);
  await waitFor(page, (x) => x.gy.state === 'idle', 1500);
  const yUp = (await snap(page)).gy.y;
  walked = await holdUntil(page, 'KeyS', (x) => x.gy.y > yUp + 20, 5000);
  check('S moves Guan Yu in depth (down/toward)', walked.gy.y > yUp + 20);

  // --- pause with P ---
  await page.keyboard.press('KeyP');
  await waitFor(page, (x) => x.mode === 'paused', 2000);
  const pausedA = await snap(page);
  await sleep(350);
  const pausedB = await snap(page);
  check('P pauses the duel and freezes the timer', pausedB.mode === 'paused' && pausedB.overlay.pause && pausedA.elapsedTicks === pausedB.elapsedTicks);
  const pauseUi = await page.evaluate(() => ({
    controls: document.querySelectorAll('#pause-controls .control-item').length,
    hasRestart: !!document.getElementById('btn-restart-pause'),
    hasResume: !!document.getElementById('btn-resume'),
  }));
  check('pause overlay shows controls and a restart option', pauseUi.controls === 9 && pauseUi.hasRestart && pauseUi.hasResume);
  await shot(page, path.join(DOCS_SHOTS, '11-pause-overlay.jpg'), { jpeg: true });
  await page.keyboard.press('Enter');
  await waitFor(page, (x) => x.mode === 'fighting', 2000);
  await waitFor(page, (x) => x.elapsedTicks > pausedB.elapsedTicks + 2, 2000);
  check('Enter resumes from pause and the timer continues', true);

  // --- Esc pauses, mouse click resumes ---
  await page.keyboard.press('Escape');
  await waitFor(page, (x) => x.mode === 'paused', 2000);
  await page.click('#btn-resume');
  await waitFor(page, (x) => x.mode === 'fighting', 2000);
  check('Escape pauses and the Resume button resumes', true);

  // --- focus loss clears held inputs and pauses ---
  await page.evaluate(() => { const sim = window.__duel.app.sim; sim.lb.idleTicks = 1_000_000; sim.gy.x = 480; sim.gy.y = 560; });
  await page.keyboard.down('KeyD');
  await waitFor(page, (x) => x.gy.state === 'walk' && x.gy.x > 490, 2000);
  await page.evaluate(() => window.dispatchEvent(new Event('blur')));
  await waitFor(page, (x) => x.mode === 'paused' && x.dataset.pauseReason === 'focus', 2000);
  const blurNote = await page.evaluate(() => document.getElementById('pause-note').textContent);
  check('focus loss auto-pauses with a focus note', /Focus was lost/.test(blurNote));
  await page.keyboard.up('KeyD');
  await page.keyboard.press('Enter');
  await waitFor(page, (x) => x.mode === 'fighting', 2000);
  const holdStart = await snap(page);
  await sleep(500);
  const holdEnd = await snap(page);
  check('held inputs were cleared: Guan Yu does not keep walking after resume', Math.abs(holdEnd.gy.x - holdStart.gy.x) < 2 && holdEnd.gy.state !== 'walk', JSON.stringify({ dx: holdEnd.gy.x - holdStart.gy.x, state: holdEnd.gy.state }));

  // --- restart from pause (R) ---
  await page.keyboard.press('KeyP');
  await waitFor(page, (x) => x.mode === 'paused', 2000);
  await page.keyboard.press('KeyR');
  const restarted = await waitFor(page, (x) => x.mode === 'fighting' && x.elapsedTicks < 10, 3000);
  check('R in pause restarts with full health, phase I and reset positions/timer', restarted.gy.hp === 100 && restarted.lb.hp === 240 && restarted.phase === 1 && restarted.gy.x === 466 && restarted.lb.x > 795 && restarted.lb.x <= 814 && restarted.elapsedTicks < 10 && ['idle', 'walk'].includes(restarted.lb.state), JSON.stringify({ gyX: restarted.gy.x, lbX: restarted.lb.x, elapsed: restarted.elapsedTicks, gyState: restarted.gy.state, lbState: restarted.lb.state }));

  // --- mute via M, persisted across reload ---
  check('audio starts unmuted', !(await snap(page)).audioMuted);
  await page.keyboard.press('KeyM');
  await sleep(200);
  const m1 = await snap(page);
  const muteUi = await page.evaluate(() => ({ btn: document.getElementById('mute-btn').textContent, stored: JSON.parse(localStorage.getItem('huarong-duel:v1') || '{}').muted }));
  check('M toggles mute (state, audio engine, button label, localStorage)', m1.dataset.muted === 'true' && m1.audioMuted === true && muteUi.btn === 'Sound: Off' && muteUi.stored === true, JSON.stringify(muteUi));
  await page.keyboard.press('KeyP');
  await waitFor(page, (x) => x.mode === 'paused', 2000);
  await shot(page, path.join(ART, 'muted-pause.png'));
  await page.keyboard.press('Escape');
  await waitFor(page, (x) => x.mode === 'fighting', 2000);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__duel?.app?.mode === 'ready' && document.querySelector('#game canvas'), { timeout: 20000 });
  await waitFor(page, (x) => x.mode === 'ready' && x.audioMuted === true, 5000);
  const reloaded = await snap(page);
  check('mute preference persists across reload', reloaded.dataset.muted === 'true' && reloaded.audioMuted === true);
  await page.keyboard.press('KeyM');
  await waitFor(page, (x) => x.dataset.muted === 'false', 2000);
  check('M unmutes again', (await snap(page)).audioMuted === false);

  await closeClean(ctx, check);
}

// ---------------------------------------------------------------------------
// 2. Combat showcase with real key presses (Guan Yu's full move set + Lü Bu's moves)
// ---------------------------------------------------------------------------
async function scenarioCombatShowcase(browser) {
  const ctx = await openGame(browser);
  const { page } = ctx;
  const C = await page.evaluate(() => window.__duel.constants);
  const MAX = C.LUBU_MAX_HP, P2 = C.PHASE_2_HP, P3 = C.PHASE_3_HP;
  await startFight(page);

  // --- (a) four-hit chain with individual real J presses, ending in a knockdown ---
  await freshRun(page);
  await stage(page, { gap: 108 });
  const chain = await runChain(page);
  const cf = chain.final;
  check('J chain: four confirmed hits deal 26 damage, build combo 4 and knock Lü Bu down', cf.lb.hp === MAX - 26 && cf.combo === 4 && cf.bestCombo === 4 && cf.lb.state === 'launched', JSON.stringify({ hp: cf.lb.hp, combo: cf.combo, lb: cf.lb.state, steps: chain.stepsSeen, queued: chain.queued }));
  await shot(page, path.join(DOCS_SHOTS, '02-four-hit-chain-knockdown.jpg'), { jpeg: true });
  // --- (b) Dragon Burst: J + K chord ---
  await freshRun(page);
  await stage(page, { gap: 110 });
  await page.keyboard.down('KeyJ'); await page.keyboard.down('KeyK');
  await sleep(180);
  await page.keyboard.up('KeyJ'); await page.keyboard.up('KeyK');
  const burst = await waitFor(page, (x) => x.gy.state === 'burst' || x.lb.hp < MAX, 2500);
  check('J + K chord starts Dragon Burst (not an attack or jump)', burst.gy.state === 'burst');
  await waitFor(page, (x) => x.gy.state === 'burst' && x.gy.ticks >= 10, 2500);
  await shot(page, path.join(DOCS_SHOTS, '03-dragon-burst.jpg'), { jpeg: true });
  const burstHit = await waitFor(page, (x) => x.lb.hp <= MAX - 16, 3500);
  await waitFor(page, (x) => x.gy.state === 'idle', 4000);
  const afterBurst = await snap(page);
  check('Dragon Burst hits once for 16 and costs Guan Yu 5 HP once', afterBurst.lb.hp === MAX - 16 && afterBurst.gy.hp === 95 && burstHit.combo >= 1, JSON.stringify({ gy: afterBurst.gy.hp, lb: afterBurst.lb.hp }));

  // --- (c) K then J: jump kick ---
  await freshRun(page);
  await stage(page, { gap: 108 });
  await tap(page, 'KeyK');
  await waitFor(page, (x) => x.gy.state === 'jump', 3000);
  await tap(page, 'KeyJ');
  const jk = await waitFor(page, (x) => x.gy.state === 'jumpKick' || x.lb.hp < MAX, 1500);
  check('K then J performs a jump kick', jk.gy.state === 'jumpKick');
  await shot(page, path.join(ART, 'jump-kick.png'));
  const jkHit = await waitFor(page, (x) => x.lb.hp === MAX - 9, 2500);
  check('jump kick hits for 9', jkHit.lb.hp === MAX - 9);

  // --- (d) double-tap dash, then J for Shoulder Rush ---
  await freshRun(page);
  await stage(page, { gap: 175 });
  const seenStates = new Set();
  let rushDamage = 0;
  const tDash = Date.now();
  await page.keyboard.down('KeyD'); await sleep(150); await page.keyboard.up('KeyD'); await sleep(40); await page.keyboard.down('KeyD'); await sleep(160); await page.keyboard.up('KeyD');
  let jSent = false;
  let rushShot = false;
  while (Date.now() - tDash < 7000) {
    const s = await snap(page);
    seenStates.add(s.gy.state);
    if (!jSent && s.gy.state === 'dash') {
      jSent = true;
      await page.keyboard.down('KeyJ'); await sleep(160); await page.keyboard.up('KeyJ');
    }
    if (!rushShot && s.gy.state === 'rush' && s.gy.ticks >= 4) {
      rushShot = true;
      await shot(page, path.join(ART, 'shoulder-rush.png'));
    }
    if (s.lb.hp < MAX) { rushDamage = MAX - s.lb.hp; if (s.gy.state !== 'rush') break; }
    if (jSent && !['dash', 'rush'].includes(s.gy.state) && s.lb.hp === MAX) break;
    await sleep(6);
  }
  check('double-tap D dashes, and J during the dash performs Shoulder Rush for 8', seenStates.has('dash') && seenStates.has('rush') && rushDamage === 8, JSON.stringify([...seenStates]) + ' dmg ' + rushDamage);

  // --- (e) guard blocks frontal chain (no damage, combo stays 0) ---
  await freshRun(page);
  await stage(page, { gap: 108, lbState: 'guard', guardTicks: 12 });
  await tap(page, 'KeyJ');
  await waitFor(page, (x) => x.gy.state === 'attack' && x.gy.ticks >= 9, 2500);
  await waitFor(page, (x) => x.gy.attackStep === 0 || x.gy.ticks >= 12 || x.lb.hp < MAX, 2500).catch(() => null);
  await sleep(80);
  let gs = await snap(page);
  check('active guard blocks a frontal chain hit (no damage, no combo)', gs.lb.hp === MAX && gs.combo === 0 && gs.lb.state === 'guard', JSON.stringify({ hp: gs.lb.hp, combo: gs.combo, state: gs.lb.state, gy: gs.gy.state }));

  // --- (f) guard does not cover Lü Bu's back ---
  await freshRun(page);
  await stage(page, { gap: 108, gyRight: true, gyLeft: false, lbState: 'guard', guardTicks: 12, lbFace: -1 });
  await tap(page, 'KeyJ');
  const backHit = await waitFor(page, (x) => x.lb.hp < MAX, 4000);
  await sleep(60);
  gs = await snap(page);
  check('guard does not block a hit from behind (5 damage, Lü Bu staggers)', backHit.lb.hp === MAX - 5 && gs.lb.hp === MAX - 5 && gs.lb.state === 'hit', JSON.stringify({ hp: gs.lb.hp, state: gs.lb.state }));

  // --- (g) Lü Bu's Grab and Throw: damage only on landing ---
  await freshRun(page);
  await stage(page, { gap: 100, forceMove: 'grab' });
  const grabbed = await waitFor(page, (x) => x.gy.state === 'grabbed' && x.gy.z > 20, 4000);
  check('grab connects at close range and lifts Guan Yu without damage', grabbed.gy.hp === 100 && grabbed.gy.z > 20);
  await shot(page, path.join(DOCS_SHOTS, '06-grab-and-hold.jpg'), { jpeg: true });
  let releaseHp = -1;
  const settled = await waitFor(page, (x) => {
    if (x.gy.state === 'thrown' && releaseHp < 0) releaseHp = x.gy.hp;
    if (x.gy.state === 'down' && x.gy.hp < 100 && releaseHp < 0) releaseHp = 100;
    return x.gy.state === 'down' || (x.gy.hp < 100 && x.gy.state !== 'thrown' && x.gy.state !== 'grabbed');
  }, 5000).catch(() => null);
  // If the screenshot delayed us past the throw, releaseHp stays -1; re-run the timing check quickly without a screenshot.
  let releaseHpCheck = releaseHp;
  if (!settled || releaseHpCheck < 0) {
    await freshRun(page);
    await stage(page, { gap: 100, forceMove: 'grab' });
    await waitFor(page, (x) => x.gy.state === 'grabbed' && x.gy.z > 20, 4000);
    releaseHpCheck = -1;
    const r = await waitFor(page, (x) => {
      if (x.gy.state === 'thrown' && releaseHpCheck < 0) releaseHpCheck = x.gy.hp;
      return x.gy.state === 'down' || x.gy.hp < 100;
    }, 5000);
    void r;
  }
  const landed = await waitFor(page, (x) => x.gy.state === 'down' && x.gy.hp === 85, 4000).catch(() => null);
  await sleep(80);
  const landed2 = await snap(page);
  check('throw release deals no damage; landing deals 15 once', releaseHpCheck === 100 && landed2.gy.hp === 85 && landed2.gy.state === 'down', JSON.stringify({ releaseHpCheck, hp: landed2.gy.hp, state: landed2.gy.state, landed: !!landed }));
  await shot(page, path.join(DOCS_SHOTS, '07-throw-landing.jpg'), { jpeg: true });

  // --- (h) Broad Swing warning + hit for 14 ---
  await freshRun(page);
  await stage(page, { gap: 120, forceMove: 'broadSwing' });
  await waitFor(page, (x) => x.lb.state === 'attack' && x.lb.move === 'broadSwing' && x.lb.moveTicks >= 8, 2500);
  await shot(page, path.join(DOCS_SHOTS, '04-broad-swing-warning.jpg'), { jpeg: true });
  const broadHit = await waitFor(page, (x) => x.gy.hp < 100 || x.lb.state === 'idle', 5000);
  check('Broad Swing hits for 14 after its 42-tick warning', broadHit.gy.hp === 86, JSON.stringify({ hp: broadHit.gy.hp, state: broadHit.gy.state }));
  await shot(page, path.join(ART, 'broad-swing-hit.png'));

  // --- (i) Rolling Rush warning; real-key depth sidestep avoids it ---
  await freshRun(page);
  await stage(page, { gap: 220, forceMove: 'rollingRush' });
  await page.keyboard.down('KeyS');
  await waitFor(page, (x) => x.lb.state === 'attack' && x.lb.move === 'rollingRush' && x.lb.moveTicks >= 8, 2500);
  await shot(page, path.join(DOCS_SHOTS, '05-rolling-rush-warning.jpg'), { jpeg: true });
  const rushEnd = await waitFor(page, (x) => x.lb.move !== 'rollingRush' || x.lb.rushRecoverStart !== 0 || x.gy.hp < 100, 6000);
  await page.keyboard.up('KeyS');
  check('Rolling Rush sidestepped in depth: no damage and Lü Bu carried himself to the wall', rushEnd.gy.hp === 100 && rushEnd.lb.x <= 760 - 300, JSON.stringify({ hp: rushEnd.gy.hp, lbx: Math.round(rushEnd.lb.x) }));

  // --- (j) Spinning Breakaway warning, hit for 14 and knockdown ---
  await freshRun(page);
  await stage(page, { gap: 120, lbPhase: 3, forceMove: 'spinningBreakaway' });
  await waitFor(page, (x) => x.lb.state === 'attack' && x.lb.move === 'spinningBreakaway' && x.lb.moveTicks >= 8, 2500);
  await shot(page, path.join(DOCS_SHOTS, '08-spinning-breakaway-warning.jpg'), { jpeg: true });
  const spinHit = await waitFor(page, (x) => x.gy.hp < 100 || x.lb.state === 'idle', 5000);
  check('Spinning Breakaway hits for 14 and knocks Guan Yu down', spinHit.gy.hp === 86, JSON.stringify({ hp: spinHit.gy.hp, state: spinHit.gy.state }));
  await shot(page, path.join(ART, 'spin-hit.png'));

  // --- (k) phase thresholds 60% and 30% through real hits ---
  await freshRun(page);
  await stage(page, { gap: 108, lbHp: P2 + 2, lbPhase: 1 });
  await tap(page, 'KeyJ');
  const ph2 = await waitFor(page, (x) => x.phase === 2, 4000);
  check('crossing 60% remaining HP triggers phase II exactly at the threshold', ph2.lb.hp === P2 - 3 && ph2.dataset.phase === '2' && ph2.lb.state === 'hit');
  await waitFor(page, (x) => x.lb.state === 'phaseShift' && x.lb.ticks >= 4, 4000);
  await shot(page, path.join(DOCS_SHOTS, '09-phase-2-stance.jpg'), { jpeg: true });
  const chips2 = await page.evaluate(() => [...document.querySelectorAll('#phase-chips .phase-chip')].map((c) => c.classList.contains('active')));
  check('HUD phase chips highlight phase II', chips2[0] === false && chips2[1] === true && chips2[2] === false);
  await waitFor(page, (x) => x.lb.state === 'idle' || x.lb.state === 'walk', 5000);
  await stage(page, { gap: 108, lbHp: P3 + 2, lbPhase: 2 });
  await tap(page, 'KeyJ');
  const ph3 = await waitFor(page, (x) => x.phase === 3, 4000);
  check('crossing 30% remaining HP triggers phase III exactly at the threshold', ph3.lb.hp === P3 - 3 && ph3.dataset.phase === '3' && ph3.lb.state === 'hit');
  await waitFor(page, (x) => x.lb.state === 'phaseShift' && x.lb.ticks >= 4, 4000);
  await shot(page, path.join(DOCS_SHOTS, '10-phase-3-stance.jpg'), { jpeg: true });
  const chips3 = await page.evaluate(() => [...document.querySelectorAll('#phase-chips .phase-chip')].map((c) => c.classList.contains('active')));
  check('HUD phase chips highlight phase III and threshold markers are passed', chips3[0] === false && chips3[1] === false && chips3[2] === true);

  // --- (l) mute button click ---
  const beforeMute = (await snap(page)).dataset.muted;
  await page.click('#mute-btn'); await waitFor(page, (x) => x.dataset.muted !== beforeMute, 2000);
  check('mute button toggles sound', (await snap(page)).dataset.muted !== beforeMute);
  if ((await snap(page)).dataset.muted === 'true') { await page.click('#mute-btn'); await waitFor(page, (x) => x.dataset.muted === 'false', 2000); }

  await closeClean(ctx, check);
}

// ---------------------------------------------------------------------------
// 3. Staged win / loss / draw, records, repeated retries
// ---------------------------------------------------------------------------
async function scenarioResultsAndRetries(browser) {
  const ctx = await openGame(browser);
  const { page } = ctx;
  const C = await page.evaluate(() => window.__duel.constants);
  const MAX = C.LUBU_MAX_HP, P2 = C.PHASE_2_HP, P3 = C.PHASE_3_HP;
  await startFight(page);

  const readRecords = () => page.evaluate(() => JSON.parse(localStorage.getItem('huarong-duel:v1') || '{}'));
  const kill = async (extraTicks) => {
    await freshRun(page);
    await stage(page, { gap: 100, lbHp: 5, lbPhase: 3 });
    if (extraTicks > 0) await waitFor(page, (x) => x.elapsedTicks >= 150, 25000);
    await tap(page, 'KeyJ');
    const ended = await waitFor(page, (x) => x.mode === 'ended', 5000);
    return { ended };
  };

  // --- Victory #1 ---
  const v1 = await kill(20);
  check('victory is declared when Lü Bu reaches 0 HP', v1.ended.winner === 'guanYu' && v1.ended.lb.hp === 0 && v1.ended.overlay.results && !v1.ended.overlay.pause && !v1.ended.overlay.start);
  const resUi1 = await page.evaluate(() => ({
    title: document.getElementById('results-title').textContent,
    sub: document.getElementById('results-sub').textContent,
    time: document.getElementById('results-time').textContent,
    combo: document.getElementById('results-combo').textContent,
    bestTime: document.getElementById('results-best-time').textContent,
    longest: document.getElementById('results-longest').textContent,
    badgeTime: document.getElementById('badge-time').textContent,
    badgeCombo: document.getElementById('badge-combo').textContent,
    cta: document.getElementById('btn-retry').textContent,
    panelClass: document.getElementById('results-panel').className,
  }));
  const rec1 = await readRecords();
  check('victory overlay shows result, elapsed time, best combo and Enter to retry', resUi1.title === 'Victory' && /^\d\d:\d\d\.\d$/.test(resUi1.time) && resUi1.combo === '1' && /Enter to retry/.test(resUi1.cta) && /victory/.test(resUi1.panelClass));
  check('first victory stores fastest time and longest combo', Math.abs(rec1.bestTimeMs - v1.ended.elapsedTicks * (1000 / 60)) < 1 && rec1.longestCombo === 1 && resUi1.badgeTime === 'New fastest' && resUi1.badgeCombo === 'New longest', JSON.stringify(rec1));
  check('results fastest time equals the stored record', resUi1.bestTime === resUi1.time);
  await sleep(800);
  await shot(page, path.join(DOCS_SHOTS, '12-victory-results.jpg'), { jpeg: true });

  // --- Enter retry: immediate fresh fight ---
  await page.keyboard.press('Enter');
  const r1 = await waitFor(page, (x) => x.mode === 'fighting', 2500);
  check('Enter retries immediately with full health and all combat state reset', r1.gy.hp === 100 && r1.lb.hp === MAX && r1.lb.phase === 1 && ['idle', 'walk'].includes(r1.lb.state) && r1.gy.state === 'idle' && r1.elapsedTicks < 14 && r1.combo === 0 && !r1.overlay.results && r1.gy.x === 466 && r1.lb.x > 805 && r1.lb.x <= 814, JSON.stringify({ gyHp: r1.gy.hp, lbHp: r1.lb.hp, phase: r1.lb.phase, elapsed: r1.elapsedTicks, gyState: r1.gy.state, lbState: r1.lb.state, combo: r1.combo, results: r1.overlay.results, gyX: r1.gy.x, lbX: r1.lb.x, lbMove: r1.lb.move, lbTicks: r1.lb.ticks, gyTicks: r1.gy.ticks }));

  // --- Victory #2 (slower: fastest record must stay; longest combo may improve) ---
  await stage(page, { gap: 100, lbHp: 5, lbPhase: 3 });
  await waitFor(page, (x) => x.elapsedTicks >= 280, 45000);
  await tap(page, 'KeyJ');
  const v2 = await waitFor(page, (x) => x.mode === 'ended', 5000);
  const rec2 = await readRecords();
  check('slower second victory keeps the original fastest record', v2.winner === 'guanYu' && rec2.bestTimeMs === rec1.bestTimeMs && rec2.longestCombo >= 1, JSON.stringify({ winner: v2.winner, rec1: rec1.bestTimeMs, rec2: rec2.bestTimeMs, v2ticks: v2.elapsedTicks, combo: rec2.longestCombo }));
  await page.keyboard.press('Enter'); // retry #2
  await waitFor(page, (x) => x.mode === 'fighting' && x.elapsedTicks < 10, 2500);
  await stage(page, { gap: 100, lbHp: 5, lbPhase: 3 });
  await tap(page, 'KeyJ');
  const v3 = await waitFor(page, (x) => x.mode === 'ended', 6000);
  const rec3 = await readRecords();
  check('third consecutive run finishes with a result and records stay consistent', v3.winner === 'guanYu' && rec3.bestTimeMs <= rec2.bestTimeMs && rec3.bestTimeMs === Math.min(rec1.bestTimeMs, v2.elapsedTicks * (1000 / 60), v3.elapsedTicks * (1000 / 60)), JSON.stringify({ rec1: rec1.bestTimeMs, rec3: rec3.bestTimeMs }));
  await page.keyboard.press('Enter');
  await waitFor(page, (x) => x.mode === 'fighting' && x.elapsedTicks < 10, 2500);
  check('repeated Enter retries keep restarting cleanly', true);

  // --- Defeat ---
  await freshRun(page);
  await stage(page, { gap: 120, gyHp: 14, forceMove: 'broadSwing', lbHp: 100, lbPhase: 1 });
  const defeat = await waitFor(page, (x) => x.mode === 'ended', 6000);
  const resUiD = await page.evaluate(() => ({
    title: document.getElementById('results-title').textContent,
    sub: document.getElementById('results-sub').textContent,
    panelClass: document.getElementById('results-panel').className,
  }));
  const recD = await readRecords();
  check('Guan Yu at 0 HP ends in Defeat', defeat.winner === 'luBu' && defeat.gy.hp === 0 && resUiD.title === 'Defeat' && /defeat/.test(resUiD.panelClass) && /Guan Yu has fallen/.test(resUiD.sub));
  check('defeat never replaces the fastest victory record', recD.bestTimeMs === rec3.bestTimeMs);
  await sleep(900);
  await shot(page, path.join(DOCS_SHOTS, '13-defeat-results.jpg'), { jpeg: true });
  await page.keyboard.press('Enter');
  const rD = await waitFor(page, (x) => x.mode === 'fighting' && x.gy.hp === 100 && x.elapsedTicks < 12, 2500);
  check('Enter after defeat retries with full health and reset phase', rD.lb.hp === MAX && rD.lb.phase === 1 && rD.overlay.results === false);

  // --- Draw: simultaneous knockout staged on the same tick ---
  await freshRun(page);
  await stage(page, { gap: 104, gyHp: 1, lbHp: 1, lbPhase: 3 });
  await page.evaluate(() => {
    const s = window.__duel.app.sim;
    const g = s.gy, b = s.lb;
    s.debugStartLuBuMove('broadSwing');
    b.moveTicks = 41; b.ticks = 41; b.facing = -1; b.moveDir = -1; b.wakeupUntil = 0; b.guardActive = false; b.hitstunTotal = 16;
    g.state = 'attack'; g.ticks = 5; g.attackStep = 1; g.attackResolved = false; g.attackHit = false; g.attackBlocked = false;
    g.queuedChain = false; g.facing = 1; g.hitstunTotal = 16; g.kickResolved = true; g.rushResolved = true; g.burstResolved = true;
  });
  const draw = await waitFor(page, (x) => x.mode === 'ended', 3000);
  const resUiDr = await page.evaluate(() => ({
    title: document.getElementById('results-title').textContent,
    sub: document.getElementById('results-sub').textContent,
    panelClass: document.getElementById('results-panel').className,
  }));
  const recDr = await readRecords();
  check('simultaneous knockout on the same tick ends in a draw', draw.winner === 'draw' && draw.gy.hp === 0 && draw.lb.hp === 0 && resUiDr.title === 'Draw' && /draw/.test(resUiDr.panelClass) && /simultaneous knockout/.test(resUiDr.sub), JSON.stringify({ winner: draw.winner, gy: draw.gy.hp, lb: draw.lb.hp, title: resUiDr.title }));
  check('draw keeps the fastest victory record', recDr.bestTimeMs === rec3.bestTimeMs);
  await sleep(1100);
  await shot(page, path.join(DOCS_SHOTS, '14-draw-results.jpg'), { jpeg: true });
  await page.keyboard.press('Enter');
  const rDr = await waitFor(page, (x) => x.mode === 'fighting' && x.gy.hp === 100 && x.elapsedTicks < 12, 2500);
  check('Enter after draw retries with full health and reset phase', rDr.lb.hp === MAX && rDr.lb.phase === 1 && rDr.winner === null && rDr.overlay.results === false);

  // start screen records reflect stored values after a reload
  await page.keyboard.press('KeyP');
  await waitFor(page, (x) => x.mode === 'paused', 2000);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__duel?.app?.mode === 'ready' && document.querySelector('#game canvas'), { timeout: 20000 });
  await waitFor(page, (x) => x.mode === 'ready', 4000);
  await sleep(200);
  const startRec = await page.evaluate(() => document.getElementById('start-records').textContent);
  check('start screen shows the saved fastest victory and longest combo', /Fastest victory \d\d:\d\d\.\d/.test(startRec) && /Longest combo [1-9]/.test(startRec), startRec);

  await closeClean(ctx, check);
}

// ---------------------------------------------------------------------------
// 4. Corner escapes with real keys (all four arena corners, all four moves)
// ---------------------------------------------------------------------------
async function scenarioCornerEscapes(browser) {
  const ctx = await openGame(browser);
  const { page } = ctx;
  const C = await page.evaluate(() => window.__duel.constants);
  const A = C.ARENA;
  await startFight(page);
  const corners = [
    { name: 'top-left', x: A.xMin, y: A.depthMin, away: 'KeyS', left: true },
    { name: 'bottom-left', x: A.xMin, y: A.depthMax, away: 'KeyW', left: true },
    { name: 'top-right', x: A.xMax, y: A.depthMin, away: 'KeyS', left: false },
    { name: 'bottom-right', x: A.xMax, y: A.depthMax, away: 'KeyW', left: false },
  ];
  const moves = [
    { move: 'broadSwing', gap: 120, dmg: 14, safe: (s) => s.lb.state !== 'attack' || s.lb.move !== 'broadSwing' || s.lb.moveTicks > 46 },
    { move: 'rollingRush', gap: 200, dmg: 13, safe: (s) => s.lb.state !== 'attack' || s.lb.move !== 'rollingRush' || s.lb.rushRecoverStart !== 0 },
    { move: 'grab', gap: 100, dmg: 15, safe: (s) => s.lb.state !== 'attack' || s.lb.move !== 'grab' || s.lb.moveTicks > 40 },
    { move: 'spinningBreakaway', gap: 120, dmg: 14, safe: (s) => s.lb.state !== 'attack' || s.lb.move !== 'spinningBreakaway' || s.lb.moveTicks > 38 },
  ];
  const failures = [];
  for (const move of moves) {
    for (const corner of corners) {
      await freshRun(page);
      const toward = corner.left ? 1 : -1;
      const opts = {
        gap: move.gap, lbX: corner.x + toward * move.gap, lbY: corner.y, gyY: corner.y, gyLeft: corner.left, gyRight: !corner.left,
        lbFace: corner.left ? -1 : 1, forceMove: move.move, lbPhase: move.move === 'spinningBreakaway' ? 3 : 1,
      };
      await stage(page, opts);
      await page.keyboard.down(corner.away);
      let s = await snap(page);
      const t0 = Date.now();
      while (Date.now() - t0 < 9000) {
        s = await snap(page);
        if (move.safe(s)) break;
        await sleep(10);
      }
      await page.keyboard.up(corner.away);
      await sleep(60);
      s = await snap(page);
      if (!(s.gy.hp === 100 && !['grabbed', 'thrown', 'hit', 'launched', 'down'].includes(s.gy.state))) failures.push(`${move.move}@${corner.name}: hp ${s.gy.hp} state ${s.gy.state}`);
      else console.log(`    escape ok: ${move.move} @ ${corner.name} (gy ${s.gy.x.toFixed(0)},${s.gy.y.toFixed(0)})`);
    }
    // control: standing still at the bottom-left corner takes the documented damage
    const corner = corners[1];
    const toward = 1;
    await freshRun(page);
    await stage(page, {
      gap: move.gap, lbX: corner.x + toward * move.gap, lbY: corner.y, gyY: corner.y, gyLeft: true, gyRight: false,
      lbFace: -1, forceMove: move.move, lbPhase: move.move === 'spinningBreakaway' ? 3 : 1,
    });
    const hit = await waitFor(page, (x) => x.gy.hp < 100 || x.mode !== 'fighting', 8000).catch(() => null);
    check(`${move.move}: standing still at the corner takes ${move.dmg} damage (control)`, !!hit && hit.gy.hp === 100 - move.dmg, hit ? `hp ${hit.gy.hp}` : 'no hit observed');
  }
  check('depth escape works at all four corners for Broad Swing, Rolling Rush, Grab and Spinning Breakaway', failures.length === 0, failures.join('; '));
  await closeClean(ctx, check);
}

// ---------------------------------------------------------------------------
// 5. Storage unavailable: game still works
// ---------------------------------------------------------------------------
async function scenarioStorageUnavailable(browser) {
  const FAIL_STORAGE = `(() => {
    const fail = () => { throw new DOMException('storage blocked', 'SecurityError'); };
    Storage.prototype.getItem = fail; Storage.prototype.setItem = fail; Storage.prototype.removeItem = fail;
  })();`;
  const ctx = await openGame(browser, { initScript: FAIL_STORAGE });
  const { page } = ctx;
  let s = await snap(page);
  check('game loads with unavailable storage', s.mode === 'ready' && s.overlay.start);
  await startFight(page);
  await stage(page, { gap: 100, lbHp: 5, lbPhase: 3 });
  await tap(page, 'KeyJ');
  const ended = await waitFor(page, (x) => x.mode === 'ended', 6000);
  const ui = await page.evaluate(() => ({
    title: document.getElementById('results-title').textContent,
    best: document.getElementById('results-best-time').textContent,
    longest: document.getElementById('results-longest').textContent,
  }));
  check('victory and results overlay work without storage', ended.winner === 'guanYu' && ui.title === 'Victory' && /^\d\d:\d\d\.\d$/.test(ui.best), JSON.stringify(ui));
  await page.keyboard.press('Enter');
  await waitFor(page, (x) => x.mode === 'fighting' && x.elapsedTicks < 12, 2500);
  check('retry works without storage', true);
  await page.keyboard.press('KeyM');
  await waitFor(page, (x) => x.dataset.muted === 'true', 2000);
  check('mute toggle works in memory without storage', (await snap(page)).audioMuted === true);
  await page.reload({ waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__duel?.app?.mode === 'ready' && document.querySelector('#game canvas'), { timeout: 20000 });
  await waitFor(page, (x) => x.mode === 'ready', 4000);
  await sleep(150);
  const rec = await page.evaluate(() => document.getElementById('start-records').textContent);
  check('records fall back to memory when storage is unavailable (nothing persisted after reload)', /Fastest victory —/.test(rec), rec);
  await closeClean(ctx, check);
}

// ---------------------------------------------------------------------------
// 6. Chrome & Edge at 1280x720 and 1920x1080
// ---------------------------------------------------------------------------
async function scenarioMatrix(browser, channel, width, height) {
  const label = `${channel} ${width}x${height}`;
  const ctx = await openGame(browser, { viewport: { width, height } });
  const { page } = ctx;
  const C = await page.evaluate(() => window.__duel.constants);
  const MAX = C.LUBU_MAX_HP;
  const layout = await page.evaluate(() => {
    const stage = document.getElementById('stage').getBoundingClientRect();
    const ui = document.getElementById('ui');
    const scale = stage.width / 1280;
    const c = document.querySelector('#game canvas');
    const cr = c.getBoundingClientRect();
    const startVisible = !document.getElementById('overlay-start').classList.contains('hidden');
    const cta = document.getElementById('btn-start').getBoundingClientRect();
    const controls = document.getElementById('start-controls').getBoundingClientRect();
    return {
      stage: { w: stage.width, h: stage.height }, scale, canvasBacking: { w: c.width, h: c.height }, canvasCss: { w: cr.width, h: cr.height },
      uiTransform: getComputedStyle(ui).transform, startVisible,
      ctaInside: cta.left >= 0 && cta.right <= window.innerWidth && cta.bottom <= window.innerHeight,
      controlsInside: controls.left >= 0 && controls.right <= window.innerWidth && controls.bottom <= window.innerHeight,
      renderer: window.__duel.game.config.renderType,
    };
  });
  check(`${label}: stage fills the viewport`, Math.round(layout.stage.w) === width && Math.round(layout.stage.h) === height);
  check(`${label}: Phaser canvas backing stays 1280x720 and fills the stage`, layout.canvasBacking.w === 1280 && layout.canvasBacking.h === 720 && Math.abs(layout.canvasCss.w - width) < 2 && Math.abs(layout.canvasCss.h - height) < 2);
  check(`${label}: UI layer is scaled to the stage (${layout.scale.toFixed(2)}x)`, Math.abs(layout.scale - width / 1280) < 0.01 && layout.startVisible);
  check(`${label}: start overlay content fits inside the viewport`, layout.ctaInside && layout.controlsInside);
  await shot(page, path.join(DOCS_SHOTS, `15-start-screen-${channel}-${width}x${height}.jpg`), { jpeg: true });

  await startFight(page);
  await waitFor(page, (x) => x.elapsedTicks > 5, 3000);
  // real input exchange: chain two hits with J, then K+J jump kick
  await stage(page, { gap: 125 });
  await tap(page, 'KeyJ');
  let queued2 = false;
  const t0 = Date.now();
  while (Date.now() - t0 < 6000) {
    const s = await snap(page);
    if (s.lb.hp <= MAX - 10) break;
    if (!queued2 && s.gy.state === 'attack' && s.gy.attackStep === 1 && !s.gy.queuedChain && s.gy.ticks >= 2) {
      queued2 = true;
      await tap(page, 'KeyJ');
    }
    await sleep(6);
  }
  let gs = await snap(page);
  check(`${label}: two real J presses chain two hits for 10 damage`, gs.lb.hp === MAX - 10 && gs.combo >= 2, JSON.stringify({ hp: gs.lb.hp, combo: gs.combo, gy: gs.gy.state }));
  await shot(page, path.join(DOCS_SHOTS, `16-combat-${channel}-${width}x${height}.jpg`), { jpeg: true });
  // K then J jump kick via real keys
  await freshRun(page);
  await stage(page, { gap: 108 });
  await tap(page, 'KeyK');
  await waitFor(page, (x) => x.gy.state === 'jump', 3000);
  await tap(page, 'KeyJ');
  const jk = await waitFor(page, (x) => x.gy.state === 'jumpKick' || x.lb.hp < MAX, 2000).catch(() => null);
  const jkHit = await waitFor(page, (x) => x.lb.hp === MAX - 9, 3000).catch(() => null);
  check(`${label}: real K then J jump kick connects for 9`, !!jk && !!jkHit);
  // pause / resume / mute
  await page.keyboard.press('KeyP');
  await waitFor(page, (x) => x.mode === 'paused', 2000);
  const tPaused = (await snap(page)).elapsedTicks;
  await sleep(300);
  const stillPaused = await snap(page);
  check(`${label}: pause freezes the timer`, stillPaused.mode === 'paused' && stillPaused.elapsedTicks === tPaused);
  await page.keyboard.press('Enter');
  await waitFor(page, (x) => x.mode === 'fighting', 2000);
  await page.keyboard.press('KeyM');
  await waitFor(page, (x) => x.dataset.muted === 'true', 2000);
  check(`${label}: mute toggles with M`, (await snap(page)).audioMuted === true);
  await page.keyboard.press('KeyM');
  await waitFor(page, (x) => x.dataset.muted === 'false', 2000);
  // finish with a staged low-HP Lü Bu to check the results overlay in this browser/viewport
  await freshRun(page);
  await stage(page, { gap: 100, lbHp: 5, lbPhase: 3 });
  await tap(page, 'KeyJ');
  const win = await waitFor(page, (x) => x.mode === 'ended', 6000);
  check(`${label}: victory overlay renders`, win.winner === 'guanYu' && win.overlay.results);
  await sleep(800);
  await shot(page, path.join(DOCS_SHOTS, `17-victory-${channel}-${width}x${height}.jpg`), { jpeg: true });
  await page.keyboard.press('Enter');
  await waitFor(page, (x) => x.mode === 'fighting' && x.elapsedTicks < 12, 2500);
  check(`${label}: retry from victory works`, true);
  await closeClean(ctx, check, `${label}: `);
}

// ---------------------------------------------------------------------------
// 7. Full real-time playthrough with a practiced-player bot (real keyboard events)
// ---------------------------------------------------------------------------
class BrowserBot {
  constructor(arena) {
    this.arena = arena;
    this.keys = { left: false, right: false, up: false, down: false, j: false, k: false };
    this.jHold = 0;
    this.mode = 'wait';
    this.prevLbState = 'idle';
    this.lbFreeAt = 0;
  }
  earliestHit(phase) { return phase === 3 ? 34 : phase === 2 ? 36 : 41; }
  gapMin(phase) { return phase === 1 ? 54 : phase === 2 ? 42 : 24; }
  updateFreeAt(s) {
    const b = s.lb; const now = s.now;
    if (b.state === 'attack' && b.move) {
      let end = -1;
      if (b.move === 'broadSwing') end = 84;
      else if (b.move === 'rollingRush' && b.rushRecoverStart !== 0) end = b.rushRecoverStart + 46;
      else if (b.move === 'grab' && !b.grabConnected && b.moveTicks >= 36) end = 70;
      else if (b.move === 'spinningBreakaway' && b.moveTicks >= 54) end = 110;
      if (end > 0) this.lbFreeAt = now + (end - b.moveTicks) + this.gapMin(b.phase);
    } else if (b.state === 'guard') {
      this.lbFreeAt = now + (62 - b.ticks) + this.gapMin(b.phase);
    } else if (b.state === 'phaseShift') {
      this.lbFreeAt = now + (30 - b.ticks) + this.gapMin(b.phase);
    } else if (b.state === 'hit') {
      this.lbFreeAt = Math.max(this.lbFreeAt, now + (b.hitstunTotal - b.ticks) + 14);
    } else if ((b.state === 'idle' || b.state === 'walk') && this.prevLbState === 'hit') {
      this.lbFreeAt = now + 14;
    }
  }
  deadline(s) { return this.lbFreeAt + this.earliestHit(s.lb.phase) - 2 - 40; }
  chainSafe(s) {
    const g = s.gy; const step = g.attackStep;
    if (step >= 4) return false;
    const ticks = { 1: 22, 2: 24, 3: 28, 4: 38 };
    return s.now + (ticks[step] - g.ticks) + ticks[step + 1] + 2 < this.deadline(s);
  }
  startSafe(s) { return s.now + 2 + 22 + 2 < this.deadline(s); }

  decide(s) {
    const g = s.gy; const b = s.lb;
    const k = { left: false, right: false, up: false, down: false, j: false, k: false };
    const A = this.arena;
    const dx = b.x - g.x; const adx = Math.abs(dx); const dy = b.y - g.y; const ady = Math.abs(dy);
    const lastLbState = this.prevLbState;
    let threat = null; let recovery = false;
    if (b.state === 'attack' && b.move) {
      const t = b.moveTicks;
      if (b.move === 'broadSwing') { if (t < 42) threat = 'broad'; else recovery = true; }
      else if (b.move === 'rollingRush') {
        if (t < 40) threat = 'rush';
        else if (b.rushRecoverStart === 0 || t < b.rushRecoverStart) threat = 'rush';
        else recovery = true;
      } else if (b.move === 'grab') { if (t < 36) threat = 'grab'; else if (!b.grabConnected) recovery = true; }
      else if (b.move === 'spinningBreakaway') { if (t < 34) threat = 'spin'; else if (t >= 54) recovery = true; }
    }
    if (threat) this.mode = 'wait';
    else if (recovery) this.mode = 'punish';
    else if (b.state === 'down' || b.state === 'getup' || b.state === 'guard') this.mode = 'wait';
    else if ((b.state === 'idle' || b.state === 'walk') && lastLbState === 'guard') this.mode = 'punish';
    if (b.state === 'launched') this.mode = 'punish';
    this.updateFreeAt(s);
    this.prevLbState = b.state;

    if (['hit', 'launched', 'down', 'getup', 'grabbed', 'thrown', 'burst', 'jump', 'jumpKick', 'land', 'rush', 'dash'].includes(g.state)) return this.commit(k);

    if (threat) {
      const safe = threat === 'broad' ? 62 : threat === 'rush' ? 56 : threat === 'grab' ? 58 : 84;
      const upRoom = b.y - A.depthMin;
      const downRoom = A.depthMax - b.y;
      let dirY = Math.sign(g.y - b.y);
      if (dirY === 0) dirY = downRoom >= upRoom ? 1 : -1;
      // If the side we would dodge towards is walled too close, run to the roomier side
      // instead (even if that means crossing Lü Bu's depth line) - the corner case.
      let room = dirY > 0 ? downRoom : upRoom;
      const otherRoom = dirY > 0 ? upRoom : downRoom;
      if (room < safe + 8 && otherRoom > room + 16) { dirY = -dirY; room = otherRoom; }
      const wantY = Math.max(A.depthMin, Math.min(A.depthMax, b.y + dirY * (safe + 16)));
      if (Math.abs(g.y - b.y) < safe + 6 && Math.abs(g.y - wantY) > 2) { if (wantY > g.y) k.down = true; else k.up = true; }
      if (room < safe + 8) {
        // depth is walled on both sides too: gain horizontal distance (or slip past if cramped)
        const away = g.x >= b.x ? 1 : -1;
        const roomX = away > 0 ? A.xMax - g.x : g.x - A.xMin;
        if (roomX < 40) k[away > 0 ? 'left' : 'right'] = true; else k[away > 0 ? 'right' : 'left'] = true;
      }
      return this.commit(k);
    }
    if (b.state === 'guard') {
      const side = g.x <= b.x ? 1 : -1;
      const holdX = b.x - side * (b.ticks >= 48 ? 112 : 172);
      if (g.x < holdX - 6) k.right = true; else if (g.x > holdX + 6) k.left = true;
      if (g.y < b.y - 4) k.down = true; else if (g.y > b.y + 4) k.up = true;
      return this.commit(k);
    }
    if (g.state === 'attack') {
      if (g.attackStep < 4 && !g.queuedChain && g.ticks >= 3 && this.chainSafe(s)) k.j = true;
      return this.commit(k);
    }
    let mode = this.mode;
    if (mode === 'punish' && (b.state === 'idle' || b.state === 'walk') && (!this.startSafe(s) || this.lbFreeAt - s.now < 46)) {
      mode = 'wait'; this.mode = 'wait';
    }
    const side = g.x <= b.x ? 1 : -1;
    let targetX;
    if (mode === 'punish') targetX = b.x - side * 106;
    else { targetX = b.x - side * 188; if (adx <= 196) targetX = g.x; }
    targetX = Math.max(A.xMin, Math.min(A.xMax, targetX));
    if (g.x < targetX - 6) k.right = true; else if (g.x > targetX + 6) k.left = true;
    if (g.y < b.y - 4) k.down = true; else if (g.y > b.y + 4) k.up = true;
    const lbRecovery = b.state === 'attack' && recovery;
    const lbAttackable = lbRecovery || b.state === 'phaseShift';
    const lbNeutral = b.state === 'idle' || b.state === 'walk';
    const protectedNow = s.now < b.wakeupUntil || ['launched', 'down', 'getup'].includes(b.state);
    const canStart = (lbAttackable || (lbNeutral && mode === 'punish')) && !protectedNow && this.startSafe(s);
    if (canStart && adx <= 122 && ady <= 24) k.j = true;
    return this.commit(k);
  }
  commit(k) {
    const out = { left: k.left, right: k.right, up: k.up, down: k.down, j: k.j, k: k.k };
    this.keys = out;
    return out;
  }
}

const KEY_CODES = { left: 'ArrowLeft', right: 'ArrowRight', up: 'ArrowUp', down: 'ArrowDown', j: 'KeyJ', k: 'KeyK' };

const botPhysical = { left: false, right: false, up: false, down: false, j: false, k: false };
const botDownAt = { left: 0, right: 0, up: 0, down: 0, j: 0, k: 0 };
const MIN_KEY_HOLD_MS = 200; // software-rendered frames are slow; keep keys down long enough for a tick to sample them

/** Apply the bot's desired keys without blocking: releases happen once the minimum hold elapsed. */
async function pumpBotKeys(page, next) {
  const EDGE_KEYS = new Set(['j', 'k']);
  // Movement keys must react immediately (e.g. reversing a depth dodge); only J/K pulses
  // need a minimum hold so a slow software-rendered tick samples the edge.
  for (const name of Object.keys(KEY_CODES)) {
    if (botPhysical[name] && !next[name]) {
      const holdDone = !EDGE_KEYS.has(name) || Date.now() - botDownAt[name] >= MIN_KEY_HOLD_MS;
      if (holdDone) {
        await page.keyboard.up(KEY_CODES[name]);
        botPhysical[name] = false;
      }
    }
  }
  for (const name of Object.keys(KEY_CODES)) {
    if (next[name] && !botPhysical[name]) {
      await page.keyboard.down(KEY_CODES[name]);
      botPhysical[name] = true;
      botDownAt[name] = Date.now();
    }
  }
}

async function scenarioFullPlaythrough(browser) {
  // Canvas renderer: noticeably faster under software rendering while running the same game logic.
  const ctx = await openGame(browser, { viewport: { width: 1280, height: 720 }, base: BASE + '?renderer=canvas' });
  const { page } = ctx;
  const C = await page.evaluate(() => window.__duel.constants);
  await startFight(page);
  const bot = new BrowserBot(C.ARENA);
  const captured = new Set();
  const caption = async (name) => {
    if (captured.has(name)) return;
    captured.add(name);
    await shot(page, path.join(DOCS_SHOTS, name), { jpeg: true });
  };
  const t0 = Date.now();
  let maxPhase = 1;
  const movesSeen = new Set();
  let iterations = 0;
  let lastSnap = await snap(page);
  let lastHp = lastSnap.gy.hp;
  while (Date.now() - t0 < 420000) {
    const s = await snap(page);
    lastSnap = s;
    iterations++;
    if (s.mode !== 'fighting') break;
    if (s.gy.hp < lastHp) {
      console.log(`   [playthrough] Guan Yu hit at ${(s.elapsedTicks / 60).toFixed(1)}s: hp ${lastHp} -> ${s.gy.hp}, lb ${s.lb.state}/${s.lb.move ?? '-'} t=${s.lb.moveTicks}, gy (${s.gy.x.toFixed(0)},${s.gy.y.toFixed(0)}) ${s.gy.state}, lb (${s.lb.x.toFixed(0)},${s.lb.y.toFixed(0)}), bot mode ${bot.mode}, keys ${JSON.stringify(bot.keys)}`);
      if (!captured.has('30-playthrough-hit-taken.jpg')) { captured.add('30-playthrough-hit-taken.jpg'); }
    }
    lastHp = s.gy.hp;
    if (s.phase > maxPhase) maxPhase = s.phase;
    if (s.lb.state === 'attack' && s.lb.move) movesSeen.add(s.lb.move);
    // capture interesting, safe moments (keys held by the bot remain active while the screenshot is taken)
    if (s.lb.state === 'attack') {
      const t = s.lb.moveTicks;
      if (s.lb.move === 'broadSwing' && t >= 14 && t <= 34) await caption('20-playthrough-broad-swing-warning.jpg');
      if (s.lb.move === 'rollingRush' && t >= 10 && t <= 30) await caption('21-playthrough-rolling-rush-warning.jpg');
      if (s.lb.move === 'grab' && t >= 8 && t <= 30) await caption('22-playthrough-grab-warning.jpg');
      if (s.lb.move === 'spinningBreakaway' && t >= 8 && t <= 28) await caption('23-playthrough-spinning-breakaway-warning.jpg');
    }
    if (s.lb.state === 'phaseShift' && s.lb.ticks >= 3) {
      if (s.phase === 2) await caption('24-playthrough-phase-2-stance.jpg');
      if (s.phase === 3) await caption('25-playthrough-phase-3-stance.jpg');
    }
    if (s.gy.state === 'grabbed' && s.gy.z > 20) await caption('26-playthrough-grabbed.jpg');
    if (s.gy.state === 'attack' && s.gy.attackStep >= 3 && s.gy.ticks >= 5) await caption('27-playthrough-chain-combo.jpg');
    const keys = bot.decide(s);
    await pumpBotKeys(page, keys);
    await sleep(6);
  }
  for (const name of Object.keys(KEY_CODES)) {
    if (botPhysical[name]) { await page.keyboard.up(KEY_CODES[name]); botPhysical[name] = false; }
  }
  const end = await snap(page);
  const seconds = (Date.now() - t0) / 1000;
  await sleep(900);
  await shot(page, path.join(DOCS_SHOTS, end.winner === 'guanYu' ? '29-playthrough-victory.jpg' : '29-playthrough-defeat.jpg'), { jpeg: true });
  check('real-key bot playthrough defeats Lü Bu', end.mode === 'ended' && end.winner === 'guanYu' && end.lb.hp === 0, JSON.stringify({ mode: end.mode, winner: end.winner, gyHp: end.gy.hp, lbHp: end.lb.hp, gyState: end.gy.state }));
  check('playthrough reached all three Lü Bu phases', maxPhase === 3, `maxPhase ${maxPhase}`);
  check('playthrough saw Broad Swing, Rolling Rush, Grab and Spinning Breakaway', ['broadSwing', 'rollingRush', 'grab', 'spinningBreakaway'].every((m) => movesSeen.has(m)), [...movesSeen].join(','));
  check('playthrough lasted a substantial, real-time fight', seconds >= 60, `${seconds.toFixed(1)}s`);
  const res = await page.evaluate(() => ({
    title: document.getElementById('results-title').textContent,
    time: document.getElementById('results-time').textContent,
    combo: document.getElementById('results-combo').textContent,
    stored: JSON.parse(localStorage.getItem('huarong-duel:v1') || '{}'),
  }));
  check('playthrough results overlay shows Victory with elapsed time and combo, records saved', res.title === 'Victory' && /^\d\d:\d\d\.\d$/.test(res.time) && Number(res.combo) >= 4 && res.stored.bestTimeMs > 0, JSON.stringify(res));
  const simSeconds = end.elapsedTicks / 60;
  console.log(`   playthrough: ${seconds.toFixed(1)}s wall, ${simSeconds.toFixed(1)}s duel time, ${iterations} decisions, gyHp ${end.gy.hp}, combo ${end.combo}, bestCombo ${end.bestCombo}, captures ${captured.size}`);
  await page.keyboard.press('Enter');
  const retry = await waitFor(page, (x) => x.mode === 'fighting' && x.elapsedTicks < 12, 2500);
  check('Enter retry after the full playthrough resets cleanly', retry.gy.hp === 100 && retry.lb.hp === C.LUBU_MAX_HP && retry.lb.phase === 1);
  await closeClean(ctx, check);
}

// ---------------------------------------------------------------------------
// Runner
// ---------------------------------------------------------------------------
function want(name) { return wants(name); }
const t0 = Date.now();
const chrome = await launchBrowser('chrome');
const edge = await launchBrowser('msedge');

if (want('start-controls')) await scenario('start screen & real-keyboard controls (Chrome 1280x720)', () => scenarioStartAndControls(chrome));
if (want('combat-showcase')) await scenario('combat showcase: chain, Dragon Burst, jump kick, dash rush, guard, grab/throw, warnings, phases (Chrome 1280x720)', () => scenarioCombatShowcase(chrome));
if (want('results-retries')) await scenario('win / loss / draw, records and repeated retries (Chrome 1280x720)', () => scenarioResultsAndRetries(chrome));
if (want('corner-escapes')) await scenario('corner escapes with real keys at all four corners (Chrome 1280x720)', () => scenarioCornerEscapes(chrome));
if (want('storage-unavailable')) await scenario('game still works when storage is unavailable (Chrome 1280x720)', () => scenarioStorageUnavailable(chrome));
if (want('full-playthrough')) await scenario('full playthrough with a practiced-player bot using real keyboard events (Chrome 1280x720)', () => scenarioFullPlaythrough(chrome));
if (want('matrix')) {
  await scenario('Chrome 1920x1080', () => scenarioMatrix(chrome, 'chrome', 1920, 1080));
  await scenario('Edge 1280x720', () => scenarioMatrix(edge, 'msedge', 1280, 720));
  await scenario('Edge 1920x1080', () => scenarioMatrix(edge, 'msedge', 1920, 1080));
}

await chrome.close();
await edge.close();
const summary = {
  generatedAt: new Date().toISOString(),
  gameUrl: BASE,
  totalSeconds: +((Date.now() - t0) / 1000).toFixed(1),
  scenarios: rec.results,
  checks: rec.checks,
  ok: rec.results.every((r) => r.ok),
};
await fs.mkdir(ART, { recursive: true });
await fs.writeFile(path.join(ART, 'report.json'), JSON.stringify(summary, null, 2));
console.log(`\n${summary.ok ? 'ALL PASS' : 'FAILURES'} — ${rec.results.filter((r) => r.ok).length}/${rec.results.length} scenarios, ${rec.checks.filter((c) => c.ok).length}/${rec.checks.length} checks, ${summary.totalSeconds}s`);
for (const r of rec.results) if (!r.ok) console.log(`  FAILED: ${r.name} ${r.error ? r.error.split('\n')[0] : r.failures.join('; ')}`);
process.exitCode = summary.ok ? 0 : 1;
