import fs from 'node:fs';
import path from 'node:path';
import {
  ARTIFACTS,
  SCREENS,
  cleanDiagnostics,
  check,
  expectEqual,
  freshDuel,
  launchBrowser,
  makeReport,
  openGame,
  pressKey,
  shot,
  snapshot,
  tapJ,
  waitMode,
  waitMs,
  waitSnap,
  waitTicks,
} from './lib.mjs';
import { playWithKeyboard } from './bot.mjs';

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4173';
const onlyArg = process.argv.find((a) => a.startsWith('--only='));
const ONLY = onlyArg ? new Set(onlyArg.slice('--only='.length).split(',').map((s) => s.trim()).filter(Boolean)) : null;

const report = makeReport();
const scenarioResults = [];

function want(name) {
  return !ONLY || ONLY.has(name) || ONLY.has('all');
}

async function runScenario(name, browserName, fn) {
  if (!want(name)) return;
  const scenario = { name, browser: browserName, checks: [], failures: [], notes: [], status: 'running' };
  report.scenarios.push(scenario);
  scenarioResults.push(scenario);
  const t0 = Date.now();
  console.log(`\n=== ${name} (${browserName}) ===`);
  try {
    await fn(scenario);
    scenario.status = scenario.failures.length ? 'failed' : 'passed';
  } catch (err) {
    scenario.status = 'failed';
    scenario.failures.push(String(err && err.stack ? err.stack.split('\n').slice(0, 4).join('\n') : err));
    console.error(`[FAIL] ${name}: ${err.message}`);
  }
  scenario.seconds = Math.round((Date.now() - t0) / 100) / 10;
  console.log(`--- ${name}: ${scenario.status} (${scenario.checks.length} checks, ${scenario.seconds}s)`);
}

function finishExit() {
  report.finishedAt = new Date().toISOString();
  report.totalSeconds = Math.round((Date.parse(report.finishedAt) - Date.parse(report.startedAt)) / 100) / 10;
  fs.mkdirSync(ARTIFACTS, { recursive: true });
  fs.writeFileSync(path.join(ARTIFACTS, 'report.json'), JSON.stringify(report, null, 2));
  fs.mkdirSync('docs', { recursive: true });
  fs.writeFileSync(path.join('docs', 'e2e-report.json'), JSON.stringify(report, null, 2));
  const failures = report.scenarios.filter((s) => s.status !== 'passed');
  console.log(`\nSUMMARY: ${report.scenarios.length - failures.length}/${report.scenarios.length} scenarios passed, ${report.passed} checks passed, ${report.failed} failed, ${report.totalSeconds}s`);
  if (failures.length) {
    console.error('Failed scenarios: ' + failures.map((f) => f.name).join(', '));
    process.exitCode = 1;
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 1 — opening screen, real-keyboard controls, pause/focus, mute
// ─────────────────────────────────────────────────────────────────────────
async function titleControls() {
  const browser = await launchBrowser('chrome');
  try {
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas' });
    const sc = scenarioResults[scenarioResults.length - 1];

    const titleInfo = await page.evaluate(() => {
      const q = (id) => document.getElementById(id);
      const vis = (el) => {
        if (!el) return false;
        const cs = getComputedStyle(el);
        const r = el.getBoundingClientRect();
        return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.05 && r.width > 0 && r.height > 0;
      };
      return {
        mode: window.__duel.mode,
        titleVisible: vis(q('title-layer')),
        title: document.querySelector('.game-title')?.textContent,
        kicker: document.querySelector('.title-kicker')?.textContent,
        sub: document.querySelector('.title-sub')?.textContent,
        ctaVisible: vis(q('start-button')),
        ctaText: q('start-button')?.textContent?.replace(/\s+/g, ' ').trim(),
        panelVisible: vis(q('control-panel')),
        guideCount: document.querySelectorAll('.guide-item').length,
        guideText: q('control-panel')?.textContent?.replace(/\s+/g, ' ').trim(),
        gyName: document.querySelector('.hud-left .fighter-name')?.textContent,
        lbName: document.querySelector('.hud-right .fighter-name')?.textContent,
        gyHp: q('gy-hp')?.textContent,
        lbHp: q('lb-hp')?.textContent,
        timer: q('timer')?.textContent,
        combo: q('combo')?.textContent,
        markers: [...document.querySelectorAll('.bar-mark span')].map((e) => e.textContent),
        chips: [...document.querySelectorAll('.phase-chip')].map((e) => ({ p: e.dataset.phase, cls: e.className })),
        records: q('start-records')?.textContent,
        soundLabel: q('sound-label')?.textContent,
        canvas: { w: document.querySelector('#canvas-wrap canvas')?.width, h: document.querySelector('#canvas-wrap canvas')?.height },
        stage: q('stage')?.getBoundingClientRect().toJSON(),
        audio: window.__duel.snapshot().audio,
        view: window.__duel.snapshot().view,
      };
    });
    check(report, sc, 'loads to title mode', titleInfo.mode === 'title', `mode=${titleInfo.mode}`);
    check(report, sc, 'title layer visible with title, kicker and subtitle', titleInfo.titleVisible && titleInfo.title === 'Duel on Huarong Road' && /YEAR 208/i.test(titleInfo.kicker) && !!titleInfo.sub, JSON.stringify([titleInfo.title, titleInfo.kicker, titleInfo.sub]));
    check(report, sc, 'Press Enter to fight call to action visible', titleInfo.ctaVisible && /Press Enter to fight/.test(titleInfo.ctaText), titleInfo.ctaText);
    check(report, sc, 'short control guide visible with 8 items', titleInfo.panelVisible && titleInfo.guideCount === 8 && /Move in range/.test(titleInfo.guideText) && /Shoulder Rush/.test(titleInfo.guideText) && /jump kick/i.test(titleInfo.guideText) && /Dragon Burst/.test(titleInfo.guideText) && /Pause/.test(titleInfo.guideText) && /Sound on/.test(titleInfo.guideText), `items=${titleInfo.guideCount}`);
    check(report, sc, 'HUD names Guan Yu and Lü Bu with full health and ready state', titleInfo.gyName === 'Guan Yu' && titleInfo.lbName === 'Lü Bu' && titleInfo.gyHp === '100 / 100' && titleInfo.lbHp === '600 / 600', JSON.stringify([titleInfo.gyHp, titleInfo.lbHp]));
    check(report, sc, 'elapsed timer and combo shown at zero', titleInfo.timer === '00:00.0' && titleInfo.combo === '×0', `${titleInfo.timer} ${titleInfo.combo}`);
    check(report, sc, 'Lü Bu phase thresholds 60% / 30% marked and phase I active', JSON.stringify(titleInfo.markers) === JSON.stringify(['60%', '30%']) && titleInfo.chips[0].p === '1' && titleInfo.chips[0].cls.includes('active'), JSON.stringify(titleInfo.markers));
    check(report, sc, 'no records yet on a fresh profile', /Fastest victory —/.test(titleInfo.records) && /Longest combo —/.test(titleInfo.records), titleInfo.records);
    check(report, sc, 'opening fighters are Guan Yu left of Lü Bu, outside attack range', titleInfo.view.player.x < titleInfo.view.boss.x && titleInfo.view.boss.x - titleInfo.view.player.x > 300 && titleInfo.view.player.hp === 100 && titleInfo.view.boss.hp === 600, JSON.stringify([titleInfo.view.player.x, titleInfo.view.boss.x]));
    check(report, sc, 'canvas backing store is 1280×720 and fills the 1280×720 stage', titleInfo.canvas.w === 1280 && titleInfo.canvas.h === 720 && Math.abs(titleInfo.stage.width - 1280) < 1 && Math.abs(titleInfo.stage.height - 720) < 1, JSON.stringify(titleInfo.canvas));
    check(report, sc, 'audio waits for a user gesture', titleInfo.audio.unlocked === false, JSON.stringify(titleInfo.audio));
    await shot(page, '01-title-chrome-1280x720');

    // Start with Enter.
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 8);
    let snap = await snapshot(page);
    check(report, sc, 'Enter starts the duel and unlocks audio', snap.mode === 'fighting' && snap.audio.unlocked === true && snap.audio.contextState === 'running', JSON.stringify(snap.audio));
    check(report, sc, 'start cue played and phase-I music active', snap.audio.playedCues.includes('uiConfirm') && snap.audio.musicPhase === 1, JSON.stringify(snap.audio.playedCues));
    const startedView = snap.view;
    await waitMs(page, 450);
    const hidden = await page.evaluate(() => {
      const vis = (id) => {
        const el = document.getElementById(id);
        const cs = getComputedStyle(el);
        return cs.visibility !== 'hidden' && cs.display !== 'none' && parseFloat(cs.opacity) > 0.1;
      };
      return {
        title: vis('title-layer'),
        panel: vis('control-panel'),
        hintOpacity: parseFloat(getComputedStyle(document.getElementById('fight-hint')).opacity),
        pauseHidden: document.getElementById('pause-overlay').classList.contains('hidden'),
        resultHidden: document.getElementById('result-overlay').classList.contains('hidden'),
      };
    });
    check(report, sc, 'title and control guide fade away during the fight', hidden.title === false && hidden.panel === false, JSON.stringify(hidden));
    check(report, sc, 'pause and result overlays stay hidden while fighting', hidden.pauseHidden && hidden.resultHidden);
    await waitMs(page, 500);
    snap = await snapshot(page);
    check(report, sc, 'elapsed time advances at 60 Hz after starting', snap.view.tick > startedView.tick + 20 && snap.view.elapsedMs > 0, `tick ${startedView.tick}→${snap.view.tick}`);

    // Movement and facing with a frozen boss so distances are deterministic.
    await freshDuel(page, { freezeBoss: true, px: 400, py: 590, bx: 900, by: 590 });
    let s0 = await snapshot(page);
    await page.keyboard.down('ArrowRight');
    await waitMs(page, 320);
    await page.keyboard.up('ArrowRight');
    let s1 = await snapshot(page);
    check(report, sc, 'ArrowRight moves right and both fighters face each other', s1.view.player.x > s0.view.player.x + 30 && s1.view.player.facing === 1 && s1.view.boss.facing === -1, `dx=${(s1.view.player.x - s0.view.player.x).toFixed(1)}`);
    await page.keyboard.down('KeyA');
    await waitMs(page, 280);
    await page.keyboard.up('KeyA');
    s0 = await snapshot(page);
    check(report, sc, 'KeyA moves left while Guan Yu keeps facing Lü Bu (no turn-away)', s0.view.player.x < s1.view.player.x - 20 && s0.view.player.facing === 1 && s0.view.boss.facing === -1, `dx=${(s0.view.player.x - s1.view.player.x).toFixed(1)} facing=${s0.view.player.facing}/${s0.view.boss.facing}`);
    const yBefore = s0.view.player.y;
    await page.keyboard.down('KeyW');
    await waitMs(page, 260);
    await page.keyboard.up('KeyW');
    s1 = await snapshot(page);
    check(report, sc, 'KeyW moves in depth (away) without changing mutual facing', s1.view.player.y < yBefore - 15 && s1.view.player.facing === 1 && s1.view.boss.facing === -1, `dy=${(s1.view.player.y - yBefore).toFixed(1)} facing=${s1.view.player.facing}/${s1.view.boss.facing}`);
    // Walking straight through Lü Bu must flip both fighters to keep facing
    // each other (owner rule: fighting fighters always face each other).
    await freshDuel(page, { freezeBoss: true, px: 600, py: 590, bx: 700, by: 590 });
    await page.keyboard.down('ArrowRight');
    await waitMs(page, 260);
    await waitSnap(page, 's.view.player.x > s.view.boss.x + 10', 2500, 'walk-through crossing');
    await page.keyboard.up('ArrowRight');
    let crossSnap = await snapshot(page);
    check(report, sc, 'walking past Lü Bu flips both fighters to keep facing each other', crossSnap.view.player.facing === -1 && crossSnap.view.boss.facing === 1 && crossSnap.view.player.x > crossSnap.view.boss.x, JSON.stringify({ px: crossSnap.view.player.x, bx: crossSnap.view.boss.x, pf: crossSnap.view.player.facing, bf: crossSnap.view.boss.facing }));
    await page.keyboard.down('ArrowLeft');
    await waitSnap(page, 's.view.player.x < s.view.boss.x - 10', 2500, 'walk-through crossing back');
    await page.keyboard.up('ArrowLeft');
    crossSnap = await snapshot(page);
    check(report, sc, 'walking back across flips them again (mutual facing every tick)', crossSnap.view.player.facing === 1 && crossSnap.view.boss.facing === -1 && crossSnap.view.player.x < crossSnap.view.boss.x, JSON.stringify({ px: crossSnap.view.player.x, bx: crossSnap.view.boss.x, pf: crossSnap.view.player.facing, bf: crossSnap.view.boss.facing }));
    // Real keyboard: double-tap AWAY from Lü Bu, then J during the dash. The
    // Shoulder Rush must continue the dash direction while both sprites still
    // face each other; the boss is behind and must not be hit.
    const dashAwayChecks = async (dir, px, bx) => {
      const key = dir === 1 ? 'KeyD' : 'KeyA';
      await freshDuel(page, { freezeBoss: true, px, py: 590, bx, by: 590 });
      await page.keyboard.down(key); await waitMs(page, 16); await page.keyboard.up(key);
      await waitMs(page, 24);
      await page.keyboard.down(key); await waitMs(page, 16); await page.keyboard.up(key);
      await waitSnap(page, "s.view.player.state === 'dash'", 700, `dash start ${dir}`);
      const dashNow = await snapshot(page);
      await page.keyboard.down('KeyJ'); await waitMs(page, 18); await page.keyboard.up('KeyJ');
      await waitSnap(page, "s.view.player.state === 'rush'", 2000, `dash-away rush ${dir}`);
      const rushSnap = await snapshot(page);
      const rs = await page.evaluate(() => ({
        rushDir: window.__duel.sim.player.rushDir,
        facing: window.__duel.sim.player.facing,
        bossFacing: window.__duel.sim.boss.facing,
        dashDir: window.__duel.sim.player.dashDir,
      }));
      check(report, sc, `dash away ${dir === -1 ? 'left' : 'right'} + J: Shoulder Rush keeps dashDir ${dir} and sprites face each other`,
        dashNow.view.player.state === 'dash' && rs.rushDir === dir && rs.dashDir === dir && rushSnap.view.player.facing === -dir && rushSnap.view.boss.facing === dir && rushSnap.view.boss.hp === 600,
        JSON.stringify({ dashState: dashNow.view.player.state, ...rs, pf: rushSnap.view.player.facing, bf: rushSnap.view.boss.facing, bhp: rushSnap.view.boss.hp }));
      const xAtRush = rushSnap.view.player.x;
      await waitSnap(page, "s.view.player.state === 'idle'", 3000, `dash-away rush end ${dir}`);
      const after = await snapshot(page);
      check(report, sc, `dash-away ${dir === -1 ? 'left' : 'right'} Rush moves further away and misses (HP600)`,
        (dir === -1 ? after.view.player.x < xAtRush - 10 : after.view.player.x > xAtRush + 10) && after.view.boss.hp === 600 && after.view.player.facing === -dir && after.view.boss.facing === dir,
        JSON.stringify({ xAtRush, xAfter: after.view.player.x, bhp: after.view.boss.hp, pf: after.view.player.facing, bf: after.view.boss.facing }));
    };
    await dashAwayChecks(-1, 500, 620);
    await dashAwayChecks(1, 780, 660);
    await page.keyboard.down('KeyS');
    await waitMs(page, 260);
    await page.keyboard.up('KeyS');
    s0 = await snapshot(page);
    check(report, sc, 'KeyS moves back in depth', s0.view.player.y > s1.view.player.y + 15, `dy=${(s0.view.player.y - s1.view.player.y).toFixed(1)}`);

    // Pause with P, verify freeze, overlay and controls, resume with Enter.
    await pressKey(page, 'KeyP');
    await waitMode(page, 'paused');
    const pauseSnap = await snapshot(page);
    await waitMs(page, 260);
    const pauseSnap2 = await snapshot(page);
    check(report, sc, 'P pauses and freezes the simulation clock', pauseSnap2.mode === 'paused' && pauseSnap2.view.tick === pauseSnap.view.tick, `tick ${pauseSnap.view.tick}→${pauseSnap2.view.tick}`);
    const pauseInfo = await page.evaluate(() => {
      const ov = document.getElementById('pause-overlay');
      const cs = getComputedStyle(ov);
      const text = ov.textContent.replace(/\s+/g, ' ').trim();
      const visible = (id) => {
        const el = document.getElementById(id);
        const r = el.getBoundingClientRect();
        return r.width > 0 && r.height > 0 && getComputedStyle(el).visibility !== 'hidden';
      };
      return {
        shown: !ov.classList.contains('hidden') && cs.visibility !== 'hidden' && parseFloat(cs.opacity) > 0.5,
        title: document.getElementById('pause-title')?.textContent,
        text,
        resume: visible('resume-button'),
        restart: visible('restart-button'),
        focusHidden: document.getElementById('pause-focus-note').classList.contains('hidden'),
      };
    });
    check(report, sc, 'pause overlay shows controls and a Restart Duel option', pauseInfo.shown && pauseInfo.title === 'Paused' && pauseInfo.resume && pauseInfo.restart && /Move horizontally/.test(pauseInfo.text) && /Shoulder Rush/.test(pauseInfo.text) && /jump kick/.test(pauseInfo.text) && /Dragon Burst/.test(pauseInfo.text) && /Restart Duel/.test(pauseInfo.text), JSON.stringify({ shown: pauseInfo.shown, title: pauseInfo.title }));
    check(report, sc, 'manual pause does not show the focus-loss note', pauseInfo.focusHidden === true);
    check(report, sc, 'audio is paused softly while the duel is paused', pauseSnap2.audio.paused === true, JSON.stringify(pauseSnap2.audio));
    await shot(page, '12-pause-chrome-1280x720');
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 4);
    snap = await snapshot(page);
    check(report, sc, 'Enter resumes the paused duel and time advances again', snap.mode === 'fighting' && snap.view.tick > pauseSnap2.view.tick + 2 && snap.audio.paused === false, `tick=${snap.view.tick}`);

    // Esc pauses, Resume button resumes.
    await pressKey(page, 'Escape');
    await waitMode(page, 'paused');
    await page.click('#resume-button');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    snap = await snapshot(page);
    check(report, sc, 'Esc pauses and the Resume button resumes', snap.mode === 'fighting' && snap.view.tick > pauseSnap2.view.tick + 5, `tick=${snap.view.tick}`);

    // Focus loss pauses, clears held input, requires explicit resume.
    await page.keyboard.down('ArrowRight');
    await waitMs(page, 70);
    await page.evaluate(() => window.dispatchEvent(new Event('blur')));
    await waitMode(page, 'paused');
    await page.keyboard.up('ArrowRight');
    const focusInfo = await page.evaluate(() => ({
      noteHidden: document.getElementById('pause-focus-note').classList.contains('hidden'),
      note: document.getElementById('pause-focus-note').textContent,
      kicker: document.getElementById('pause-kicker').textContent,
      hidden: document.getElementById('pause-overlay').classList.contains('hidden'),
    }));
    check(report, sc, 'focus loss pauses and shows the focus note', focusInfo.hidden === false && focusInfo.noteHidden === false && /Focus was lost/.test(focusInfo.note) && /Focus lost/.test(focusInfo.kicker), JSON.stringify(focusInfo));
    const fx0 = await snapshot(page);
    await waitMs(page, 200);
    const fx1 = await snapshot(page);
    check(report, sc, 'focus-loss pause freezes the clock', fx1.view.tick === fx0.view.tick && fx1.mode === 'paused');
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 12);
    const fxA = await snapshot(page);
    await waitMs(page, 220);
    const fxB = await snapshot(page);
    check(report, sc, 'held input was cleared on focus loss (no drift after resume)', Math.abs(fxB.view.player.x - fxA.view.player.x) < 1.2, `drift=${(fxB.view.player.x - fxA.view.player.x).toFixed(2)}`);

    // Restart from pause with R.
    await pressKey(page, 'KeyP');
    await waitMode(page, 'paused');
    await pressKey(page, 'KeyR');
    await waitMode(page, 'fighting');
    await waitTicks(page, 2);
    snap = await snapshot(page);
    check(report, sc, 'paused restart starts a fresh duel with full health and reset state', snap.view.player.hp === 100 && snap.view.boss.hp === 600 && snap.view.phase === 1 && snap.view.combo === 0 && snap.view.tick < 16 && ['idle', 'walk'].includes(snap.view.boss.state), JSON.stringify({ tick: snap.view.tick, hp: [snap.view.player.hp, snap.view.boss.hp], phase: snap.view.phase, bstate: snap.view.boss.state }));
    check(report, sc, 'restart clears the previous pause state', (await snapshot(page)).audio.paused === false);

    // Mute toggle and persistence.
    await pressKey(page, 'KeyM');
    snap = await snapshot(page);
    let storage = await page.evaluate(() => JSON.parse(localStorage.getItem('huarong-duel.v2.records') || 'null'));
    let label = await page.evaluate(() => document.getElementById('sound-label').textContent);
    check(report, sc, 'M mutes audio, updates the label and saves the preference', snap.audio.muted === true && label === 'Sound Off' && storage && storage.muted === true, JSON.stringify({ label, storage }));
    await pressKey(page, 'KeyM');
    snap = await snapshot(page);
    label = await page.evaluate(() => document.getElementById('sound-label').textContent);
    check(report, sc, 'M unmutes again', snap.audio.muted === false && label === 'Sound On', label);
    await pressKey(page, 'KeyM'); // leave muted for the persistence reload

    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__duel && window.__duel.mode === 'title', null, { timeout: 30000 });
    const persisted = await page.evaluate(() => ({
      muted: window.__duel.snapshot().audio.muted,
      label: document.getElementById('sound-label').textContent,
      pauseLabel: document.getElementById('pause-sound-label').textContent,
      audio: window.__duel.snapshot().audio,
    }));
    check(report, sc, 'mute preference persists across reload before audio unlocks', persisted.muted === true && persisted.label === 'Sound Off' && persisted.pauseLabel === 'Sound Off' && persisted.audio.unlocked === false, JSON.stringify(persisted));
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    snap = await snapshot(page);
    check(report, sc, 'reloading and starting keeps the saved mute state', snap.audio.muted === true && snap.audio.contextState === 'running', JSON.stringify(snap.audio));
    await pressKey(page, 'KeyM');
    snap = await snapshot(page);
    storage = await page.evaluate(() => JSON.parse(localStorage.getItem('huarong-duel.v2.records') || 'null'));
    check(report, sc, 'unmuting persists again after reload', snap.audio.muted === false && storage.muted === false);

    cleanDiagnostics(diagnostics, report, sc);
    await context.close();
  } finally {
    await browser.close();
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 2 — combat showcase with real keyboard input
// ─────────────────────────────────────────────────────────────────────────
async function combatShowcase() {
  const browser = await launchBrowser('chrome');
  try {
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas' });
    const sc = scenarioResults[scenarioResults.length - 1];
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);

    // 1) Four-hit chain ending in a knockdown.
    await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
    await tapJ(page);
    await waitSnap(page, "s.view.player.state === 'attack' && s.view.player.action === 'attack1'", 6000, 'attack1 start');
    const linkExpect = [
      ['attack2', 594, 1],
      ['attack3', 588, 2],
      ['attack4', 580, 3],
    ];
    for (const [next, hpAfterPrev, comboAfterPrev] of linkExpect) {
      if (next === 'attack4') {
        // Visual-evidence staging only: open the gap to 202 px (inside the
        // 204 px attack4 reach) during attack3's chain window so the finisher
        // contact screenshot shows the forward-extended guandao between the
        // fighters instead of hiding it behind Lü Bu's body. Damage/logic stay
        // real: the chain only continues because all prior hits confirmed.
        await waitSnap(page, "s.view.player.state === 'attack' && s.view.player.action === 'attack3' && s.view.player.stateTick >= 34", 4000, 'attack3 chain window');
        await page.evaluate(() => {
          const sim = window.__duel.sim;
          sim.boss.x = Math.min(1160, sim.player.x + 202);
          sim.boss.y = sim.player.y;
        });
      }
      await tapJ(page);
      await waitSnap(page, `s.view.player.state === 'attack' && s.view.player.action === '${next}'`, 10000, `${next} start`);
      const linkSnap = await snapshot(page);
      check(report, sc, `chain reaches ${next} after a confirmed hit (HP ${hpAfterPrev}, combo ${comboAfterPrev})`, linkSnap.view.boss.hp === hpAfterPrev && linkSnap.view.combo === comboAfterPrev, JSON.stringify({ hp: linkSnap.view.boss.hp, combo: linkSnap.view.combo }));
    }
    // Freeze the simulation on the exact attack4 contact stateTick (36) via
    // the verification-only hold hook so the still shows the forward-extended
    // blade at contact. The state is reached through real J presses + the
    // confirmed chain; only the freeze/screenshot is instrumented.
    const contactWatcher = page.evaluate(
      () =>
        new Promise((resolve) => {
          const d = window.__duel;
          const started = Date.now();
          const loop = () => {
            const s = d.snapshot();
            const p = s.view.player;
            if (p.state === 'attack' && p.action === 'attack4' && p.stateTick >= 36) {
              d.hold(true);
              resolve({ tick: s.view.tick, pTick: p.stateTick, bhp: s.view.boss.hp, bstate: s.view.boss.state, bst: s.view.boss.stateTick });
              return;
            }
            if (Date.now() - started > 4000) {
              resolve({ timeout: true, state: p.state, action: p.action, pTick: p.stateTick });
              return;
            }
            requestAnimationFrame(loop);
          };
          requestAnimationFrame(loop);
        }),
    );
    const frozen = await contactWatcher;
    check(report, sc, 'attack4 reached its contact stateTick 36–38 via real chain input', !!frozen && frozen.pTick >= 36 && frozen.pTick <= 38 && frozen.bhp === 566, JSON.stringify(frozen));
    await waitSnap(page, "s.view.boss.hp === 566 && s.view.boss.state === 'knockdown'", 3000, 'chain finisher knockdown');
    const chainSnap = await snapshot(page);
    check(report, sc, 'four confirmed hits deal 6+6+8+14 and build combo 4', chainSnap.view.boss.hp === 566 && chainSnap.view.combo === 4 && chainSnap.view.bestCombo === 4, JSON.stringify({ hp: chainSnap.view.boss.hp, combo: chainSnap.view.combo }));
    check(report, sc, 'the fourth chain hit knocks Lü Bu down', chainSnap.view.boss.state === 'knockdown' && chainSnap.view.player.state === 'attack' && chainSnap.view.player.action === 'attack4', JSON.stringify({ pstate: chainSnap.view.player.state, action: chainSnap.view.player.action, pTick: chainSnap.view.player.stateTick, bstate: chainSnap.view.boss.state }));
    await shot(page, '02-chain-finisher-chrome-1280x720');
    await page.evaluate(() => window.__duel.hold(false));

    // 2) Dragon Burst (J+K chord, prioritised over individual inputs).
    await freshDuel(page, { px: 500, py: 590, bx: 650, by: 590 });
    await page.keyboard.down('KeyJ');
    await page.keyboard.down('KeyK');
    await waitMs(page, 8);
    await page.keyboard.up('KeyJ');
    await page.keyboard.up('KeyK');
    await waitSnap(page, "s.view.player.state === 'burst'", 5000, 'burst start');
    await waitSnap(page, "s.view.player.state === 'burst' && s.view.player.stateTick >= 8 && s.view.player.stateTick <= 17", 5000, 'burst mid spin');
    await shot(page, '03-dragon-burst-chrome-1280x720');
    await waitSnap(page, "s.view.boss.hp === 580 && s.view.boss.state === 'knockdown'", 6000, 'burst hit');
    let s = await snapshot(page);
    check(report, sc, 'Dragon Burst deals 20 once, costs 5 HP once, and knocks down', s.view.boss.hp === 580 && s.view.player.hp === 95 && s.view.combo === 1 && s.view.boss.state === 'knockdown', JSON.stringify({ bhp: s.view.boss.hp, php: s.view.player.hp, combo: s.view.combo }));
    check(report, sc, 'J+K chord prioritised: no single attack or jump was performed', s.view.player.state === 'burst' || s.view.player.state === 'idle', s.view.player.state);
    check(report, sc, 'burst hit cue and cost cue were played', s.audio.playedCues.includes('burstStart') && s.audio.playedCues.includes('burstHit') && s.audio.playedCues.includes('burstCost'), JSON.stringify(s.audio.playedCues.slice(-8)));

    // 3) Jump kick — stationary, then moving.
    await freshDuel(page, { px: 500, py: 590, bx: 600, by: 590 });
    await pressKey(page, 'KeyK');
    await waitSnap(page, "s.view.player.state === 'jump'", 5000, 'jump start');
    await tapJ(page);
    await waitSnap(page, "s.view.player.state === 'jumpKick'", 5000, 'jumpKick start');
    await waitSnap(page, "s.view.player.state === 'jumpKick' && s.view.player.stateTick >= 4", 3000, 'kick mid');
    await shot(page, '04-jump-kick-chrome-1280x720');
    await waitSnap(page, "s.view.boss.hp === 588", 6000, 'jump kick hit');
    s = await snapshot(page);
    check(report, sc, 'K then J performs a stationary jump kick for 12 damage', s.view.boss.hp === 588 && Math.abs(s.view.player.x - 500) < 2.5 && s.view.bestCombo === 1, JSON.stringify({ bhp: s.view.boss.hp, x: s.view.player.x }));

    await freshDuel(page, { px: 450, py: 590, bx: 600, by: 590 });
    await pressKey(page, 'KeyK');
    await waitSnap(page, "s.view.player.state === 'jump'", 5000, 'moving kick jump');
    await page.keyboard.down('KeyD');
    await waitMs(page, 30);
    await tapJ(page);
    await waitSnap(page, "s.view.player.state === 'jumpKick'", 5000, 'moving jumpKick start');
    await page.keyboard.up('KeyD');
    await waitSnap(page, "s.view.boss.hp === 588", 6000, 'moving jump kick hit');
    s = await snapshot(page);
    check(report, sc, 'a moving jump kick carries Guan Yu forward and lands for 12', s.view.boss.hp === 588 && s.view.player.x > 462, JSON.stringify({ bhp: s.view.boss.hp, x: s.view.player.x }));

    // 4) Double-tap dash into Shoulder Rush.
    await freshDuel(page, { px: 520, py: 590, bx: 660, by: 590 });
    await page.keyboard.down('KeyD');
    await waitMs(page, 13);
    await page.keyboard.up('KeyD');
    await waitMs(page, 26);
    await page.keyboard.down('KeyD');
    await waitMs(page, 13);
    await page.keyboard.up('KeyD');
    await waitSnap(page, "s.view.player.state === 'dash'", 5000, 'dash start');
    await tapJ(page);
    await waitSnap(page, "s.view.player.state === 'rush'", 5000, 'rush start');
    await waitSnap(page, "s.view.boss.hp === 590", 6000, 'rush hit');
    s = await snapshot(page);
    check(report, sc, 'double-tap right dashes; J during dash becomes a 10-damage Shoulder Rush', s.view.boss.hp === 590 && s.view.combo === 1 && s.view.player.hp === 100, JSON.stringify({ bhp: s.view.boss.hp, combo: s.view.combo }));

    // 4b) Late J during a dash (final rendered dash ticks) must still be a
    // Shoulder Rush, not a normal attack, even though the chord window ends
    // after the dash. Playwright polling can miss the 3-tick window, and the
    // headless renderer may present every other simulation tick, so an in-page
    // requestAnimationFrame watcher dispatches the J keydown into the real
    // window handler on the first rendered dash stateTick >= 15 (the last
    // rendered ticks). Both directions are covered; the unit suite covers all
    // 18 exact dash ticks deterministically.
    for (const late of [
      { dir: 'KeyA', px: 760, bx: 600, label: 'left' },
      { dir: 'KeyD', px: 520, bx: 680, label: 'right' },
    ]) {
      let info = null;
      for (let attempt = 0; attempt < 4; attempt++) {
        await freshDuel(page, { px: late.px, py: 590, bx: late.bx, by: 590 });
        const watcher = page.evaluate(
          () =>
            new Promise((resolve) => {
              const d = window.__duel;
              const started = Date.now();
              let sent = false;
              const loop = () => {
                if (!d || typeof d.snapshot !== 'function') {
                  resolve({ timeout: true, reason: 'no debug api' });
                  return;
                }
                const s = d.snapshot();
                const p = s.view.player;
                if (!sent && s.mode === 'fighting' && p.state === 'dash' && p.stateTick >= 15) {
                  sent = true;
                  const at = p.stateTick;
                  window.dispatchEvent(new KeyboardEvent('keydown', { code: 'KeyJ', key: 'j', bubbles: true, cancelable: true }));
                  window.dispatchEvent(new KeyboardEvent('keyup', { code: 'KeyJ', key: 'j', bubbles: true, cancelable: true }));
                  resolve({ at, tick: s.view.tick });
                  return;
                }
                if (Date.now() - started > 4000) {
                  resolve({ timeout: true, state: p.state, st: p.stateTick });
                  return;
                }
                requestAnimationFrame(loop);
              };
              requestAnimationFrame(loop);
            }),
        );
        // Real double-tap in the requested direction starts the dash.
        await page.keyboard.down(late.dir);
        await waitMs(page, 13);
        await page.keyboard.up(late.dir);
        await waitMs(page, 26);
        await page.keyboard.down(late.dir);
        await waitMs(page, 13);
        await page.keyboard.up(late.dir);
        info = await watcher;
        if (info && info.at >= 15 && info.at <= 17) break;
      }
      check(report, sc, `browser dispatched J during the final rendered dash ticks (${late.label})`, !!info && info.at >= 15 && info.at <= 17, JSON.stringify(info));
      await waitSnap(page, "s.view.player.state === 'rush'", 3000, `late dash J ${late.label} → rush`);
      s = await snapshot(page);
      check(report, sc, `a J press on rendered dash stateTick ${info && info.at} (${late.label}) resolves to Shoulder Rush, not attack1`, s.view.player.state === 'rush' && s.view.player.action !== 'attack1', JSON.stringify({ state: s.view.player.state, action: s.view.player.action, pressedAt: info && info.at }));
      await waitTicks(page, 2);
    }
    // A J after the dash has ended is an ordinary attack1.
    await freshDuel(page, { px: 500, py: 590, bx: 800, by: 590 });
    await page.keyboard.down('KeyD');
    await waitMs(page, 13);
    await page.keyboard.up('KeyD');
    await waitMs(page, 26);
    await page.keyboard.down('KeyD');
    await waitMs(page, 13);
    await page.keyboard.up('KeyD');
    await waitSnap(page, "s.view.player.state === 'dash'", 5000, 'post-dash setup');
    await waitSnap(page, "s.view.player.state === 'idle' || s.view.player.state === 'walk'", 4000, 'dash ended');
    await waitTicks(page, 2);
    await tapJ(page);
    await waitSnap(page, "s.view.player.state === 'attack'", 4000, 'post-dash J');
    s = await snapshot(page);
    check(report, sc, 'a J press after the dash ends is a normal attack1 (not rush)', s.view.player.action === 'attack1', JSON.stringify({ state: s.view.player.state, action: s.view.player.action }));

    // 5) Guard blocks frontal attacks; back attack bypasses; burst blocked costs nothing.
    await freshDuel(page, { px: 500, py: 590, bx: 650, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('guard'));
    await waitSnap(page, "s.view.boss.guardActive === true", 5000, 'guard active');
    await tapJ(page);
    await waitSnap(page, "s.view.player.state === 'attack'", 3000, 'blocked swing start');
    await waitSnap(page, "s.view.player.state === 'idle'", 6000, 'blocked swing resolved');
    s = await snapshot(page);
    check(report, sc, 'a frontal guard blocks the strike: no damage and the chain/combo is broken', s.view.boss.hp === 600 && s.view.bestCombo === 0 && s.view.combo === 0, JSON.stringify({ bhp: s.view.boss.hp, best: s.view.bestCombo }));
    check(report, sc, 'block cue was played', s.audio.playedCues.includes('block'), JSON.stringify(s.audio.playedCues.slice(-6)));

    await freshDuel(page, { px: 500, py: 590, bx: 650, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('guard'));
    await waitSnap(page, "s.view.boss.guardActive === true", 5000, 'guard active backstab');
    await page.evaluate(() => {
      const p = window.__duel.sim.player;
      p.x = 810;
      p.y = 590;
      p.facing = -1;
    });
    await tapJ(page);
    await waitSnap(page, "s.view.boss.hp === 594", 6000, 'backstab hit');
    s = await snapshot(page);
    check(report, sc, 'attacking the guard from behind bypasses the block for 6 damage', s.view.boss.hp === 594 && s.view.combo === 1 && s.view.boss.state === 'guard', JSON.stringify({ bhp: s.view.boss.hp, state: s.view.boss.state }));

    await freshDuel(page, { px: 500, py: 590, bx: 650, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('guard'));
    await waitSnap(page, "s.view.boss.guardActive === true", 5000, 'guard active burst');
    await page.keyboard.down('KeyJ');
    await page.keyboard.down('KeyK');
    await waitMs(page, 8);
    await page.keyboard.up('KeyJ');
    await page.keyboard.up('KeyK');
    await waitSnap(page, "s.view.player.state === 'burst'", 5000, 'blocked burst start');
    await waitSnap(page, "s.view.player.state === 'idle'", 8000, 'blocked burst resolved');
    s = await snapshot(page);
    check(report, sc, 'a guarded Dragon Burst deals no damage and costs no HP', s.view.boss.hp === 600 && s.view.player.hp === 100 && s.view.combo === 0, JSON.stringify({ bhp: s.view.boss.hp, php: s.view.player.hp }));

    // 6) Phase thresholds via real hits, banners and synchronized music layers.
    await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
    await page.evaluate(() => {
      const sim = window.__duel.sim;
      sim.boss.hp = 363;
      sim.phase = 1;
      sim.thresholdsHit = [false, false];
      sim.boss.pendingPhaseShifts = 0;
    });
    await tapJ(page);
    await waitSnap(page, "s.view.phase === 2 && s.view.boss.hp === 357 && s.view.thresholdsHit[0] && !s.view.thresholdsHit[1]", 6000, 'phase II crossing');
    await waitMs(page, 160);
    const p2 = await page.evaluate(() => ({
      bannerCls: document.getElementById('phase-banner').className,
      kicker: document.getElementById('banner-kicker').textContent,
      title: document.getElementById('banner-title').textContent,
      sub: document.getElementById('banner-sub').textContent,
      chips: [...document.querySelectorAll('.phase-chip')].map((e) => e.className),
      audioPhase: window.__duel.snapshot().audio.musicPhase,
    }));
    check(report, sc, 'crossing 60% triggers phase II banner and HUD phase chips', /show/.test(p2.bannerCls) && p2.kicker === 'Phase II' && p2.title === 'Crimson Fury' && /Grab and Throw/.test(p2.sub) && p2.chips[0].includes('unlocked') && p2.chips[1].includes('active') && !p2.chips[2].includes('unlocked'), JSON.stringify(p2));
    check(report, sc, 'phase II raises the music intensity layer', p2.audioPhase === 2, `musicPhase=${p2.audioPhase}`);
    await waitSnap(page, "s.view.boss.state === 'phaseShift' && s.view.boss.stateTick >= 2", 8000, 'phase II stance');
    s = await snapshot(page);
    check(report, sc, 'phase II stance plays without stopping the simulation', s.view.tick > 0 && s.view.boss.state === 'phaseShift', JSON.stringify({ state: s.view.boss.state, st: s.view.boss.stateTick }));
    await shot(page, '10-phase-2-stance-chrome-1280x720');

    await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
    await page.evaluate(() => {
      const sim = window.__duel.sim;
      sim.boss.hp = 183;
      sim.phase = 2;
      sim.thresholdsHit = [true, false];
      sim.boss.pendingPhaseShifts = 0;
    });
    await tapJ(page);
    await waitSnap(page, "s.view.phase === 3 && s.view.boss.hp === 177 && s.view.thresholdsHit[1]", 6000, 'phase III crossing');
    await waitMs(page, 160);
    const p3 = await page.evaluate(() => ({
      bannerCls: document.getElementById('phase-banner').className,
      kicker: document.getElementById('banner-kicker').textContent,
      title: document.getElementById('banner-title').textContent,
      sub: document.getElementById('banner-sub').textContent,
      chips: [...document.querySelectorAll('.phase-chip')].map((e) => e.className),
      audioPhase: window.__duel.snapshot().audio.musicPhase,
      pool: (() => {
        const sim = window.__duel.sim;
        sim.boss.pressureTicks = 200;
        return sim.debugBossCandidates(120, 0);
      })(),
    }));
    check(report, sc, 'crossing 30% triggers phase III banner and HUD phase chips', /show/.test(p3.bannerCls) && p3.kicker === 'Phase III' && p3.title === 'Desperate Wrath' && /Spinning Breakaway/.test(p3.sub) && p3.chips[2].includes('active') && p3.chips[0].includes('unlocked'), JSON.stringify(p3));
    check(report, sc, 'phase III raises the music layer again and unlocks Spinning Breakaway under pressure', p3.audioPhase === 3 && p3.pool.includes('spin') && p3.pool.includes('grab') && p3.pool.includes('broadSwing') && p3.pool.includes('guard'), JSON.stringify({ audioPhase: p3.audioPhase, pool: p3.pool }));
    await waitSnap(page, "s.view.boss.state === 'phaseShift' && s.view.boss.stateTick >= 2", 8000, 'phase III stance');
    await shot(page, '11-phase-3-stance-chrome-1280x720');
    const markers = await page.evaluate(() => [...document.querySelectorAll('.bar-mark span')].map((e) => e.textContent));
    check(report, sc, 'phase threshold labels remain visible on the single health bar', JSON.stringify(markers) === JSON.stringify(['60%', '30%']), JSON.stringify(markers));

    // 7) Boss moves: telegraphs, real-key escapes, grab/throw synchronization.
    // Broad Swing: warning + depth escape.
    await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('broadSwing'));
    await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.kind === 'broadSwing' && s.view.boss.telegraph.progress >= 0.22", 4000, 'broad swing warning');
    await page.keyboard.down('KeyS');
    await shot(page, '05-broad-swing-warning-chrome-1280x720');
    await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 7000, 'broad swing finished');
    await page.keyboard.up('KeyS');
    s = await snapshot(page);
    check(report, sc, 'Broad Swing warning is telegraphed and a real depth step avoids all damage', s.view.player.hp === 100 && s.audio.playedCues.includes('warnBroad'), JSON.stringify({ hp: s.view.player.hp, cues: s.audio.playedCues.slice(-10) }));

    // Rolling Rush: warning, locked lane, depth escape.
    await freshDuel(page, { px: 500, py: 590, bx: 720, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('rush'));
    await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.kind === 'rush' && s.view.boss.telegraph.progress >= 0.15", 4000, 'rush warning');
    await page.keyboard.down('KeyS');
    await shot(page, '06-rolling-rush-warning-chrome-1280x720');
    await waitSnap(page, "['rushWindup','rushCharge','rushRecover'].includes(s.view.boss.state)", 5000, 'rush running');
    await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 8000, 'rush finished');
    await page.keyboard.up('KeyS');
    s = await snapshot(page);
    check(report, sc, 'Rolling Rush warning is distinct and a real depth step avoids all damage', s.view.player.hp === 100 && s.audio.playedCues.includes('warnRush'), JSON.stringify({ hp: s.view.player.hp, cues: s.audio.playedCues.slice(-8) }));

    // Grab and Throw: connect, hold, release, landing damage only at the end.
    await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('grab'));
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.player.state === 'grabbed'", 5000, 'grab connect');
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.boss.stateTick >= 6", 3000, 'grab hold');
    s = await snapshot(page);
    check(report, sc, 'grab connects and lifts Guan Yu without immediate damage', s.view.player.hp === 100 && s.view.player.state === 'grabbed' && s.view.boss.state === 'grabHold', JSON.stringify({ php: s.view.player.hp, pstate: s.view.player.state, bstate: s.view.boss.state }));
    await shot(page, '07-grab-hold-chrome-1280x720');
    await waitSnap(page, "s.view.player.state === 'thrown' && s.view.player.stateTick >= 4", 6000, 'throw flight');
    s = await snapshot(page);
    check(report, sc, 'damage has still not been applied mid-flight', s.view.player.hp === 100, `hp=${s.view.player.hp}`);
    await waitSnap(page, "s.view.player.hp === 85 && s.view.player.state === 'knockdown' && s.view.player.downedByThrow === true", 6000, 'throw landing');
    await shot(page, '08-throw-landing-chrome-1280x720');
    s = await snapshot(page);
    check(report, sc, 'throw applies 15 damage exactly once on landing and knocks Guan Yu down', s.view.player.hp === 85 && s.audio.playedCues.includes('throwLand') && s.view.boss.hp === 600, JSON.stringify({ php: s.view.player.hp, cues: s.audio.playedCues.slice(-10) }));
    check(report, sc, 'the throw carries the landing clear of Lü Bu (no head-behind-boss overlap)', Math.abs(s.view.player.x - s.view.boss.x) > 420, JSON.stringify({ px: s.view.player.x, bx: s.view.boss.x, gap: Math.abs(s.view.player.x - s.view.boss.x) }));
    check(report, sc, 'grab, release and landing cues are distinct', s.audio.playedCues.includes('warnGrab') && s.audio.playedCues.includes('grabConnect') && s.audio.playedCues.includes('grabRelease') && s.audio.playedCues.includes('throwLand'), JSON.stringify(s.audio.playedCues.slice(-12)));

    // Missed grab: step out with a real key; Guan Yu stays free to move.
    await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('grab'));
    await page.keyboard.down('KeyA');
    await waitSnap(page, "s.view.boss.state === 'grabRecover'", 5000, 'grab whiff recovery');
    s = await snapshot(page);
    check(report, sc, 'stepping out of reach makes the grab whiff and leaves Guan Yu free to move', s.view.player.hp === 100 && s.view.player.state === 'walk' && s.view.boss.state === 'grabRecover', JSON.stringify({ php: s.view.player.hp, pstate: s.view.player.state, bstate: s.view.boss.state }));
    await page.keyboard.up('KeyA');
    await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 4000, 'grab whiff done');

    // Spinning Breakaway: warning + depth escape.
    await freshDuel(page, { px: 500, py: 590, bx: 630, by: 590, bossHp: 120 });
    await page.evaluate(() => window.__duel.forceBossMove('spin'));
    await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.kind === 'spin' && s.view.boss.telegraph.progress >= 0.2", 4000, 'spin warning');
    await page.keyboard.down('KeyS');
    await shot(page, '09-spin-warning-chrome-1280x720');
    await waitSnap(page, "s.view.boss.state === 'spin' && s.view.boss.stateTick >= 8", 5000, 'spin active');
    await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 8000, 'spin finished');
    await page.keyboard.up('KeyS');
    s = await snapshot(page);
    check(report, sc, 'Spinning Breakaway warning is distinct and a real depth step clears the ellipse', s.view.player.hp === 100 && s.audio.playedCues.includes('warnSpin'), JSON.stringify({ hp: s.view.player.hp, cues: s.audio.playedCues.slice(-8) }));

    cleanDiagnostics(diagnostics, report, sc);
    await context.close();
  } finally {
    await browser.close();
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 3 — results, records, draw/defeat/victory and repeated retries
// ─────────────────────────────────────────────────────────────────────────
async function resultsRecords() {
  const browser = await launchBrowser('chrome');
  try {
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas' });
    const sc = scenarioResults[scenarioResults.length - 1];
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);

    const readOverlay = () =>
      page.evaluate(() => {
        const ov = document.getElementById('result-overlay');
        const card = document.querySelector('.result-card');
        const visible = (id) => {
          const el = document.getElementById(id);
          const cs = getComputedStyle(el);
          return el.getBoundingClientRect().width > 0 && cs.visibility !== 'hidden' && cs.display !== 'none';
        };
        return {
          hidden: ov.classList.contains('hidden'),
          shown: !ov.classList.contains('hidden') && getComputedStyle(ov).visibility !== 'hidden',
          cardClass: card.className,
          kicker: document.getElementById('result-kicker').textContent,
          title: document.getElementById('result-title').textContent,
          sub: document.getElementById('result-sub').textContent,
          time: document.getElementById('result-time').textContent,
          combo: document.getElementById('result-combo').textContent,
          fastest: document.getElementById('result-fastest').textContent,
          longest: document.getElementById('result-longest').textContent,
          badgeCombo: !document.getElementById('badge-combo').classList.contains('hidden'),
          badgeFastest: !document.getElementById('badge-fastest').classList.contains('hidden'),
          retryVisible: visible('retry-button'),
          retryText: document.getElementById('retry-button').textContent.replace(/\s+/g, ' ').trim(),
          storage: JSON.parse(localStorage.getItem('huarong-duel.v2.records') || 'null'),
        };
      });

    // Victory #1: deliberately wait so the second run can beat the time.
    await freshDuel(page, { px: 500, py: 590, bx: 660, by: 590, bossHp: 5 });
    await waitMs(page, 1300);
    await tapJ(page);
    await waitMode(page, 'result', 10000);
    await waitMs(page, 150);
    let ov = await readOverlay();
    let snap = await snapshot(page);
    check(report, sc, 'victory opens the result overlay with result, elapsed time and best combo', ov.shown && ov.cardClass.includes('outcome-victory') && ov.title === 'Victory' && ov.kicker === 'The duel is decided' && /^\d\d:\d\d\.\d$/.test(ov.time) && ov.combo === '×1', JSON.stringify({ title: ov.title, time: ov.time, combo: ov.combo }));
    check(report, sc, 'result overlay offers Enter to retry', ov.retryVisible && /Enter to retry/.test(ov.retryText) && snap.mode === 'result', ov.retryText);
    check(report, sc, 'first victory saves fastest victory and longest combo locally', ov.badgeFastest && ov.badgeCombo && ov.storage && ov.storage.fastestVictoryMs > 0 && ov.storage.longestCombo === 1 && ov.fastest !== '—', JSON.stringify(ov.storage));
    const fastest1 = ov.storage.fastestVictoryMs;
    check(report, sc, 'result elapsed time matches the simulation clock frozen at knockout', ov.time === formatElapsedLike(snap.view.elapsedMs), `${ov.time} vs ${formatElapsedLike(snap.view.elapsedMs)}`);
    await shot(page, '13-victory-chrome-1280x720');

    // Enter retries immediately with everything reset.
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    snap = await snapshot(page);
    check(report, sc, 'Enter on the result overlay restarts immediately with full health and reset phase/combo', snap.view.player.hp === 100 && snap.view.boss.hp === 600 && snap.view.phase === 1 && snap.view.thresholdsHit[0] === false && snap.view.combo === 0 && snap.view.bestCombo === 0 && snap.view.tick < 20 && ['idle', 'walk'].includes(snap.view.boss.state) && (await page.evaluate(() => document.getElementById('result-overlay').classList.contains('hidden'))), JSON.stringify({ tick: snap.view.tick, hp: [snap.view.player.hp, snap.view.boss.hp], bstate: snap.view.boss.state }));

    // Victory #2: faster win replaces fastest; combo 1 does not replace longest.
    await freshDuel(page, { px: 500, py: 590, bx: 660, by: 590, bossHp: 5 });
    await tapJ(page);
    await waitMode(page, 'result', 10000);
    await waitMs(page, 150);
    ov = await readOverlay();
    check(report, sc, 'a faster victory replaces the fastest record and shows a new-record badge', ov.storage.fastestVictoryMs < fastest1 && ov.badgeFastest === true && ov.badgeCombo === false, JSON.stringify({ old: fastest1, now: ov.storage.fastestVictoryMs }));
    const fastest2 = ov.storage.fastestVictoryMs;
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');

    // Victory #3: land a 2-hit combo, then finish with a third hit for best combo 3.
    await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
    await tapJ(page);
    await waitSnap(page, "s.view.player.state === 'attack' && s.view.player.action === 'attack1'", 5000, 'record run attack1');
    await tapJ(page);
    await waitSnap(page, "s.view.player.state === 'attack' && s.view.player.action === 'attack2'", 8000, 'record run attack2');
    await waitSnap(page, "s.view.boss.hp === 588 && s.view.combo === 2", 6000, 'record run combo 2');
    await waitSnap(page, "s.view.player.state === 'idle'", 8000, 'record run back to idle');
    await page.evaluate(() => {
      window.__duel.sim.boss.hp = 5;
    });
    await tapJ(page);
    await waitMode(page, 'result', 10000);
    await waitMs(page, 150);
    ov = await readOverlay();
    check(report, sc, 'a longer combo updates the longest combo and shows a new-record badge', ov.combo === '×3' && ov.storage.longestCombo === 3 && ov.longest === '×3' && ov.badgeCombo === true, JSON.stringify({ combo: ov.combo, storage: ov.storage }));
    check(report, sc, 'the previous fastest victory is retained when a later run is slower', ov.storage.fastestVictoryMs === fastest2 && ov.badgeFastest === false && ov.fastest === formatElapsedLike(fastest2), JSON.stringify({ fastest: ov.storage.fastestVictoryMs, expected: fastest2 }));
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);

    // Defeat: Lü Bu wins; records keep fastest but longest can still grow.
    await freshDuel(page, { px: 500, py: 590, bx: 640, by: 590, playerHp: 10 });
    await page.evaluate(() => window.__duel.forceBossMove('broadSwing'));
    await waitMode(page, 'result', 10000);
    await waitMs(page, 150);
    ov = await readOverlay();
    check(report, sc, 'Guan Yu at 0 HP produces a Defeat overlay', ov.shown && ov.cardClass.includes('outcome-defeat') && ov.title === 'Defeat' && ov.kicker === 'The road is lost' && /Lü Bu holds the road/.test(ov.sub) && ov.retryVisible, JSON.stringify({ title: ov.title, sub: ov.sub }));
    check(report, sc, 'defeat does not overwrite the fastest victory or longest combo', ov.storage.fastestVictoryMs === fastest2 && ov.storage.longestCombo === 3 && ov.badgeFastest === false, JSON.stringify(ov.storage));
    await shot(page, '14-defeat-chrome-1280x720');
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    snap = await snapshot(page);
    check(report, sc, 'retry after defeat resets both fighters and all combat state', snap.view.player.hp === 100 && snap.view.boss.hp === 600 && snap.view.phase === 1 && ['idle', 'walk'].includes(snap.view.boss.state) && snap.view.combo === 0, JSON.stringify({ hp: [snap.view.player.hp, snap.view.boss.hp], phase: snap.view.phase, bstate: snap.view.boss.state }));

    // Draw: stage a true same-tick double knockout inside the running sim.
    await freshDuel(page, { px: 500, py: 590, bx: 650, by: 590 });
    await page.evaluate(() => {
      const sim = window.__duel.sim;
      const p = sim.player;
      const b = sim.boss;
      p.x = 500;
      p.y = 590;
      p.facing = 1;
      p.state = 'attack';
      p.attackIndex = 0;
      p.stateTick = 19;
      p.hitApplied = false;
      p.attackResolved = false;
      p.queuedAttack = false;
      p.chainConfirmed = false;
      p.hp = 5;
      b.x = 650;
      b.y = 590;
      b.facing = -1;
      b.state = 'broadSwing';
      b.stateTick = 39;
      b.hitApplied = false;
      b.hp = 6;
      b.telegraph = null;
      b.lockedMove = 'broadSwing';
    });
    await waitMode(page, 'result', 10000);
    await waitMs(page, 150);
    ov = await readOverlay();
    snap = await snapshot(page);
    check(report, sc, 'a simultaneous knockout produces a Draw overlay', ov.shown && ov.cardClass.includes('outcome-draw') && ov.title === 'Draw' && ov.kicker === 'Both warriors fall' && snap.view.result === 'draw' && snap.view.player.hp === 0 && snap.view.boss.hp === 0, JSON.stringify({ title: ov.title, result: snap.view.result, hp: [snap.view.player.hp, snap.view.boss.hp] }));
    check(report, sc, 'draw neither sets a fastest victory nor replaces existing records', ov.storage.fastestVictoryMs === fastest2 && ov.storage.longestCombo === 3 && ov.badgeFastest === false && ov.badgeCombo === false, JSON.stringify(ov.storage));
    await shot(page, '15-draw-chrome-1280x720');
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    snap = await snapshot(page);
    check(report, sc, 'repeated retry after draw restores a clean duel', snap.view.player.hp === 100 && snap.view.boss.hp === 600 && snap.view.result === null && snap.view.phase === 1 && ['idle', 'walk'].includes(snap.view.boss.state), JSON.stringify({ hp: [snap.view.player.hp, snap.view.boss.hp], bstate: snap.view.boss.state }));

    // Reload: records shown on start screen and on the result overlay.
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__duel && window.__duel.mode === 'title', null, { timeout: 30000 });
    const recordsText = await page.evaluate(() => document.getElementById('start-records').textContent);
    check(report, sc, 'start screen shows the persisted fastest victory and longest combo after reload', recordsText.includes(formatElapsedLike(fastest2)) && recordsText.includes('×3'), recordsText);
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    await freshDuel(page, { px: 500, py: 590, bx: 660, by: 590, bossHp: 5 });
    await tapJ(page);
    await waitMode(page, 'result', 10000);
    await waitMs(page, 150);
    ov = await readOverlay();
    check(report, sc, 'result overlay shows persisted fastest victory and longest combo', ov.fastest === formatElapsedLike(fastest2) && ov.longest === '×3' && ov.combo === '×1', JSON.stringify({ fastest: ov.fastest, longest: ov.longest, combo: ov.combo }));

    cleanDiagnostics(diagnostics, report, sc);
    await context.close();
  } finally {
    await browser.close();
  }
}

function formatElapsedLike(ms) {
  const safe = Math.max(0, Math.floor(ms));
  const tenths = Math.floor(safe / 100) % 10;
  const totalSeconds = Math.floor(safe / 1000);
  const seconds = totalSeconds % 60;
  const minutes = Math.floor(totalSeconds / 60);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`;
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 4 — corner escapes at all 4 corners × 4 boss attacks with real keys
// ─────────────────────────────────────────────────────────────────────────
async function cornerEscapes() {
  const browser = await launchBrowser('chrome');
  try {
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas' });
    const sc = scenarioResults[scenarioResults.length - 1];
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);

    const corners = [
      { name: 'top-left', x: 92, y: 498 },
      { name: 'bottom-left', x: 92, y: 650 },
      { name: 'top-right', x: 1188, y: 498 },
      { name: 'bottom-right', x: 1188, y: 650 },
    ];
    const moves = [
      { id: 'broadSwing', dmg: 14, total: 96 },
      { id: 'rush', dmg: 13, total: 125 },
      { id: 'spin', dmg: 14, total: 122 },
    ];
    const casesLogged = [];

    for (const corner of corners) {
      for (const move of moves) {
        const bossX = corner.x === 92 ? corner.x + 125 : corner.x - 125;
        await freshDuel(page, { px: corner.x, py: corner.y, bx: bossX, by: corner.y });
        const startTick = (await snapshot(page)).view.tick;
        const started = await page.evaluate((m) => window.__duel.forceBossMove(m), move.id);
        check(report, sc, `${corner.name}/${move.id}: boss move forced`, started === true);
        const awayKey = corner.y === 498 ? 'KeyS' : 'KeyW';
        await page.keyboard.down(awayKey);
        await waitSnap(
          page,
          `(s.view.boss.state === 'idle' || s.view.boss.state === 'walk') && s.view.tick > ${startTick + 40}`,
          12000,
          `${corner.name}/${move.id} resolved while escaping`,
        );
        await page.keyboard.up(awayKey);
        const s = await snapshot(page);
        const escaped = s.view.player.hp === 100 && s.view.player.state !== 'knockdown' && s.view.player.state !== 'grabbed';
        casesLogged.push({ corner: corner.name, move: move.id, escaped, hp: s.view.player.hp, playerState: s.view.player.state, tick: s.view.tick - startTick });
        check(report, sc, `${corner.name} corner: ${move.id} is fully escaped with the depth-away key (100 HP)`, escaped, JSON.stringify({ hp: s.view.player.hp, state: s.view.player.state }));
      }
    }
    sc.notes.push({ cornerEscapeCases: casesLogged });

    // Standing still at a corner must take the documented damage for every move.
    for (const move of moves) {
      const bossX = 92 + 125;
      await freshDuel(page, { px: 92, py: 498, bx: bossX, by: 498 });
      const startTick = (await snapshot(page)).view.tick;
      await page.evaluate((m) => window.__duel.forceBossMove(m), move.id);
      await waitSnap(
        page,
        `s.view.player.hp === ${100 - move.dmg} && s.view.tick > ${startTick + 20}`,
        9000,
        `standing still takes ${move.dmg} from ${move.id}`,
      );
      const s = await snapshot(page);
      check(report, sc, `standing still at the corner takes ${move.dmg} damage from ${move.id}`, s.view.player.hp === 100 - move.dmg, `hp=${s.view.player.hp}`);
      // Let the attack finish so the next forced move starts from neutral.
      await waitSnap(page, "['idle','walk'].includes(s.view.boss.state)", 6000, 'boss neutral after standing hit');
    }

    // Grab/throw at real wall extremes: no state-only position warps.
    // (a) Player trapped between boss and wall -> Grab is withheld (no warning,
    // no throw, no snapping), both facings and both depth corners.
    for (const corner of corners) {
      const bossX = corner.x === 92 ? corner.x + 125 : corner.x - 125;
      await freshDuel(page, { px: corner.x, py: corner.y, bx: bossX, by: corner.y });
      const started = await page.evaluate(() => window.__duel.forceBossMove('grab'));
      await waitMs(page, 400);
      const s = await snapshot(page);
      check(
        report,
        sc,
        `${corner.name} wall-trap Grab is withheld (no warning, no throw, no warp)`,
        started === false && s.view.player.hp === 100 && s.view.player.x === corner.x && s.view.boss.state === 'idle',
        JSON.stringify({ started, hp: s.view.player.hp, px: s.view.player.x, bx: s.view.boss.x, bstate: s.view.boss.state }),
      );
    }
    // (b) Boss at the wall facing into the arena -> clean 444 px throw entirely
    // on-screen (no clamp jump), landing x=536 (left) / 744 (right).
    for (const corner of corners) {
      const left = corner.x === 92;
      const bx = corner.x;
      const px = left ? corner.x + 120 : corner.x - 120;
      const expectedLanding = left ? 536 : 744;
      await freshDuel(page, { px, py: corner.y, bx, by: corner.y });
      const started = await page.evaluate(() => window.__duel.forceBossMove('grab'));
      check(report, sc, `${corner.name} wall boss facing inward: Grab starts`, started === true);
      await waitSnap(
        page,
        "s.view.player.hp === 85 && s.view.player.state === 'knockdown' && s.view.player.downedByThrow === true",
        9000,
        `${corner.name} inward throw landing`,
      );
      const s = await snapshot(page);
      check(
        report,
        sc,
        `${corner.name} inward throw lands at x=${expectedLanding} (444 px, fully on-screen, monotonic)`,
        Math.abs(s.view.player.x - expectedLanding) < 0.01 && Math.abs(s.view.player.x - s.view.boss.x) > 420 && s.view.player.x >= 232 && s.view.player.x <= 1048,
        JSON.stringify({ px: s.view.player.x, bx: s.view.boss.x, gap: Math.abs(s.view.player.x - s.view.boss.x) }),
      );
      await waitMs(page, 550);
      await waitSnap(page, "s.view.player.state === 'idle'", 7000, `${corner.name} inward getup`);
    }

    cleanDiagnostics(diagnostics, report, sc);
    await context.close();
  } finally {
    await browser.close();
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 5 — storage unavailable: game still works, records stay in memory
// ─────────────────────────────────────────────────────────────────────────
async function storageUnavailable() {
  const browser = await launchBrowser('chrome');
  try {
    const initScript = () => {
      const fail = () => {
        throw new DOMException('Storage is disabled for this test', 'SecurityError');
      };
      try {
        if (window.Storage && window.Storage.prototype) {
          window.Storage.prototype.getItem = fail;
          window.Storage.prototype.setItem = fail;
          window.Storage.prototype.removeItem = fail;
        }
      } catch {
        /* ignore */
      }
      try {
        Object.defineProperty(window, 'localStorage', {
          configurable: true,
          get() {
            throw new DOMException('localStorage is blocked', 'SecurityError');
          },
        });
      } catch {
        /* ignore */
      }
    };
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas', initScript });
    const sc = scenarioResults[scenarioResults.length - 1];
    const blocked = await page.evaluate(() => {
      try {
        window.localStorage.getItem('x');
        return false;
      } catch {
        return true;
      }
    });
    check(report, sc, 'test setup: localStorage access throws', blocked === true);
    const rec0 = await page.evaluate(() => document.getElementById('start-records').textContent);
    check(report, sc, 'title loads with empty records when storage is unavailable', /Fastest victory —/.test(rec0), rec0);
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 4);
    let s = await snapshot(page);
    check(report, sc, 'duel starts normally with storage unavailable', s.mode === 'fighting' && s.audio.contextState === 'running');
    await freshDuel(page, { px: 500, py: 590, bx: 660, by: 590, bossHp: 5 });
    await tapJ(page);
    await waitMode(page, 'result', 10000);
    await waitMs(page, 150);
    const ov = await page.evaluate(() => ({
      shown: !document.getElementById('result-overlay').classList.contains('hidden'),
      title: document.getElementById('result-title').textContent,
      time: document.getElementById('result-time').textContent,
      fastest: document.getElementById('result-fastest').textContent,
      badgeFastest: !document.getElementById('badge-fastest').classList.contains('hidden'),
      badgeCombo: !document.getElementById('badge-combo').classList.contains('hidden'),
    }));
    check(report, sc, 'victory results and in-memory records work without storage', ov.shown && ov.title === 'Victory' && ov.badgeFastest === true && ov.badgeCombo === true && /^\d\d:\d\d\.\d$/.test(ov.fastest), JSON.stringify(ov));
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    s = await snapshot(page);
    check(report, sc, 'Enter retry works with in-memory records', s.view.player.hp === 100 && s.view.boss.hp === 600 && s.view.result === null);
    await pressKey(page, 'KeyM');
    s = await snapshot(page);
    const label = await page.evaluate(() => document.getElementById('sound-label').textContent);
    check(report, sc, 'mute still toggles in memory without storage', s.audio.muted === true && label === 'Sound Off', JSON.stringify({ muted: s.audio.muted, label }));
    await pressKey(page, 'KeyP');
    await waitMode(page, 'paused');
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await page.reload({ waitUntil: 'domcontentloaded' });
    await page.waitForFunction(() => window.__duel && window.__duel.mode === 'title', null, { timeout: 30000 });
    const recAfter = await page.evaluate(() => ({ text: document.getElementById('start-records').textContent, muted: window.__duel.snapshot().audio.muted }));
    check(report, sc, 'reload with storage blocked starts clean without crashing', /Fastest victory —/.test(recAfter.text) && recAfter.muted === false, JSON.stringify(recAfter));
    cleanDiagnostics(diagnostics, report, sc);
    await context.close();
  } finally {
    await browser.close();
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 6 — full real-key playthrough with the practiced-player policy
// ─────────────────────────────────────────────────────────────────────────
async function fullPlaythrough() {
  const browser = await launchBrowser('chrome');
  try {
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas' });
    const sc = scenarioResults[scenarioResults.length - 1];
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 4);

    const captured = { phase2: false, phase3: false, warning: false, combo: false };
    const shots = [];
    const onSnapshot = async (view, meta) => {
      if (!captured.phase2 && meta.phasesSeen.has(2)) {
        captured.phase2 = true;
        shots.push(await shot(page, '20-playthrough-phase-2-chrome-1280x720'));
      }
      if (!captured.phase3 && meta.phasesSeen.has(3)) {
        captured.phase3 = true;
        shots.push(await shot(page, '21-playthrough-phase-3-chrome-1280x720'));
      }
      if (!captured.warning && view.boss.telegraph && view.boss.telegraph.kind === 'spin' && view.boss.telegraph.progress > 0.2) {
        captured.warning = true;
        shots.push(await shot(page, '22-playthrough-spin-warning-chrome-1280x720'));
      }
      if (!captured.combo && view.combo >= 3 && view.player.state === 'attack') {
        captured.combo = true;
        shots.push(await shot(page, '23-playthrough-chain-chrome-1280x720'));
      }
      return undefined;
    };
    const result = await playWithKeyboard(page, { deadlineMs: 280_000, onSnapshot, pollMs: 20, tapEveryTicks: 4 });
    const sv = result.snap.view;
    sc.notes.push({
      phasesSeen: result.phasesSeen,
      warningsSeen: result.warningsSeen,
      movesSeen: result.movesSeen,
      iterations: result.iterations,
      wallSeconds: Math.round(result.wallSeconds),
      simSeconds: Math.round(sv.elapsedMs / 100) / 10,
      hpLeft: sv.player.hp,
      bestCombo: sv.bestCombo,
      resultMode: result.reachedResultOverlay,
      mode: result.snap.mode,
    });
    check(report, sc, 'the real-key browser bot completes the duel and reaches the result overlay', result.reachedResultOverlay === true && result.snap.mode === 'result', JSON.stringify(sc.notes[sc.notes.length - 1]));
    check(report, sc, 'the full playthrough ends in Victory', sv.result === 'victory' && sv.player.hp > 0 && sv.boss.hp === 0, JSON.stringify({ result: sv.result, hp: sv.player.hp, bossHp: sv.boss.hp }));
    check(report, sc, 'the full playthrough visits all three phases', [1, 2, 3].every((p) => result.phasesSeen.includes(p)), JSON.stringify(result.phasesSeen));
    check(report, sc, 'the full playthrough uses a four-hit chain (best combo ≥ 4)', sv.bestCombo >= 4, `bestCombo=${sv.bestCombo}`);
    const seconds = sv.elapsedMs / 1000;
    check(report, sc, 'victory lands in a reasonable practiced-player window (60–210 s)', seconds >= 60 && seconds <= 210, `seconds=${seconds.toFixed(1)}`);
    await waitMs(page, 200);
    const overlay = await page.evaluate(() => ({
      shown: !document.getElementById('result-overlay').classList.contains('hidden'),
      title: document.getElementById('result-title').textContent,
      time: document.getElementById('result-time').textContent,
      combo: document.getElementById('result-combo').textContent,
      retry: /Enter to retry/.test(document.getElementById('retry-button').textContent.replace(/\s+/g, ' ')),
      storage: JSON.parse(localStorage.getItem('huarong-duel.v2.records') || 'null'),
    }));
    check(report, sc, 'victory overlay reports Victory, elapsed time, best combo and retry', overlay.shown && overlay.title === 'Victory' && overlay.combo === `×${sv.bestCombo}` && overlay.retry && overlay.time === formatElapsedLike(sv.elapsedMs), JSON.stringify(overlay));
    check(report, sc, 'the playthrough victory is saved to local records', overlay.storage && overlay.storage.fastestVictoryMs !== null && overlay.storage.longestCombo >= sv.bestCombo, JSON.stringify(overlay.storage));
    await shot(page, '24-playthrough-victory-chrome-1280x720');
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 4);
    const after = await snapshot(page);
    check(report, sc, 'Enter retry after the full playthrough restores a fresh duel', after.view.player.hp === 100 && after.view.boss.hp === 600 && after.view.phase === 1 && after.view.tick < 25 && ['idle', 'walk'].includes(after.view.boss.state), JSON.stringify({ tick: after.view.tick, hp: [after.view.player.hp, after.view.boss.hp], bstate: after.view.boss.state }));
    cleanDiagnostics(diagnostics, report, sc);
    await context.close();
  } finally {
    await browser.close();
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 7 — default URL (WebGL when available)
// ─────────────────────────────────────────────────────────────────────────
async function rendererDefault() {
  const browser = await launchBrowser('chrome', ['--use-angle=swiftshader', '--enable-unsafe-swiftshader', '--ignore-gpu-blocklist']);
  try {
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '', timeout: 60000 });
    const sc = scenarioResults[scenarioResults.length - 1];
    const info = await page.evaluate(() => ({
      renderer: window.__phaserGame?.renderer?.type,
      mode: window.__duel.mode,
      title: document.querySelector('.game-title')?.textContent,
      textures: window.__phaserGame?.scene?.getScene('DuelScene')?.textures?.getTextureKeys?.().filter((k) => k.startsWith('gy-') || k.startsWith('lb-')).length,
    }));
    sc.notes.push({ rendererType: info.renderer, atlasTextures: info.textures });
    check(report, sc, 'default URL boots into title mode', info.mode === 'title' && info.title === 'Duel on Huarong Road', JSON.stringify(info));
    check(report, sc, 'default URL uses WebGL in Chrome when available (falls back to Canvas otherwise)', info.renderer === 2 || info.renderer === 1, `rendererType=${info.renderer}`);
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting', 15000);
    await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
    await tapJ(page);
    await waitSnap(page, "s.view.boss.hp === 594", 9000, 'default renderer real-key hit');
    const s = await snapshot(page);
    check(report, sc, 'a real-key exchange works on the default renderer', s.view.boss.hp === 594 && s.view.combo === 1, JSON.stringify({ hp: s.view.boss.hp, combo: s.view.combo }));
    await shot(page, '25-default-renderer-hit-chrome-1280x720');
    check(report, sc, 'no console errors or failed requests on default URL', diagnostics.consoleErrors.length === 0 && diagnostics.pageErrors.length === 0 && diagnostics.requestFailures.length === 0 && diagnostics.badResponses.length === 0, JSON.stringify({ console: diagnostics.consoleErrors.slice(0, 2), page: diagnostics.pageErrors.slice(0, 2), req: diagnostics.requestFailures.slice(0, 2) }));
    await context.close();
  } finally {
    await browser.close();
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 8 — browser/viewport matrix: Chrome & Edge at 1280×720 and 1920×1080
// ─────────────────────────────────────────────────────────────────────────
async function matrix() {
  const combos = [
    { browser: 'chrome', width: 1280, height: 720, tag: 'chrome-1280x720' },
    { browser: 'chrome', width: 1920, height: 1080, tag: 'chrome-1920x1080' },
    { browser: 'msedge', width: 1280, height: 720, tag: 'msedge-1280x720' },
    { browser: 'msedge', width: 1920, height: 1080, tag: 'msedge-1920x1080' },
  ];
  for (const combo of combos) {
    const sc = scenarioResults[scenarioResults.length - 1];
    const browser = await launchBrowser(combo.browser);
    try {
      const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: combo.width, height: combo.height, query: '?renderer=canvas' });
      const layout = await page.evaluate(() => {
        const rect = (sel) => {
          const el = document.querySelector(sel);
          if (!el) return null;
          const r = el.getBoundingClientRect();
          return { x: r.x, y: r.y, w: r.width, h: r.height, right: r.right, bottom: r.bottom };
        };
        const canvas = document.querySelector('#canvas-wrap canvas');
        return {
          vw: window.innerWidth,
          vh: window.innerHeight,
          stage: rect('#stage'),
          canvas: { ...rect('#canvas-wrap canvas'), backingW: canvas?.width, backingH: canvas?.height },
          title: rect('.game-title'),
          panel: rect('#control-panel'),
          start: rect('#start-button'),
          hud: rect('#hud'),
          fontSize: parseFloat(getComputedStyle(document.querySelector('.game-title')).fontSize),
          dpr: window.devicePixelRatio,
        };
      });
      const stageScale = Math.min(combo.width / 1280, combo.height / 720);
      check(report, sc, `${combo.tag}: stage fills the viewport at the expected scale`, Math.abs(layout.stage.w - combo.width) < 2.5 && Math.abs(layout.stage.h - combo.height) < 2.5 && Math.abs(layout.stage.x) < 1.5 && Math.abs(layout.stage.y) < 1.5, JSON.stringify({ stage: layout.stage, vw: layout.vw, vh: layout.vh }));
      check(report, sc, `${combo.tag}: Phaser canvas backing store 1280×720 displayed across the stage`, layout.canvas.backingW === 1280 && layout.canvas.backingH === 720 && Math.abs(layout.canvas.w - combo.width) < 2.5 && Math.abs(layout.canvas.h - combo.height) < 2.5, JSON.stringify(layout.canvas));
      check(report, sc, `${combo.tag}: title, controls and start button are on-screen inside the stage`, layout.title && layout.title.x >= 0 && layout.title.right <= combo.width + 1 && layout.start && layout.start.right <= combo.width && layout.panel && layout.panel.bottom <= combo.height + 1 && layout.panel.x >= 0 && layout.panel.right <= combo.width + 1, JSON.stringify({ title: layout.title, start: layout.start, panel: layout.panel }));
      // The DOM overlay is design-sized at 1280×720 and visibly scaled by a CSS
      // transform, so computed font-size stays 41px; the rendered box (rect)
      // is what grows with the stage at 1920×1080.
      check(report, sc, `${combo.tag}: UI scales with the stage (rendered title box grows with scale)`, Math.abs(layout.fontSize - 41) < 1.5 && layout.title.h > 32 * stageScale && layout.title.h < 90 * stageScale, `font=${layout.fontSize} titleBoxH=${layout.title.h} stageScale=${stageScale}`);
      await shot(page, `15-start-${combo.tag}`);

      await pressKey(page, 'Enter');
      await waitMode(page, 'fighting');
      await waitTicks(page, 3);
      await freshDuel(page, { px: 600, py: 590, bx: 700, by: 590 });
      await tapJ(page);
      await waitSnap(page, "s.view.player.state === 'attack' && s.view.player.action === 'attack1'", 6000, `${combo.tag} attack1`);
      await tapJ(page);
      await waitSnap(page, "s.view.player.state === 'attack' && s.view.player.action === 'attack2'", 9000, `${combo.tag} attack2`);
      await waitSnap(page, "s.view.player.state === 'attack' && s.view.player.action === 'attack2' && s.view.player.stateTick >= 10 && s.view.player.stateTick <= 20", 4000, `${combo.tag} attack2 pose`);
      await shot(page, `16-combat-${combo.tag}`);
      await waitSnap(page, "s.view.boss.hp === 588 && s.view.combo === 2", 7000, `${combo.tag} 2-hit chain damage`);
      const combat = await snapshot(page);
      check(report, sc, `${combo.tag}: a real-key two-hit chain deals 12 damage and builds combo 2`, combat.view.boss.hp === 588 && combat.view.combo === 2, JSON.stringify({ hp: combat.view.boss.hp, combo: combat.view.combo }));

      await pressKey(page, 'KeyP');
      await waitMode(page, 'paused');
      const paused = await page.evaluate(() => {
        const r = document.getElementById('pause-overlay').querySelector('.overlay-card').getBoundingClientRect();
        return { x: r.x, y: r.y, right: r.right, bottom: r.bottom, title: document.getElementById('pause-title').textContent };
      });
      check(report, sc, `${combo.tag}: pause overlay fits inside the viewport`, paused.title === 'Paused' && paused.x >= 0 && paused.y >= 0 && paused.right <= combo.width + 1 && paused.bottom <= combo.height + 1, JSON.stringify(paused));
      await page.click('#resume-button');
      await waitMode(page, 'fighting');
      await waitTicks(page, 3);
      await pressKey(page, 'KeyM');
      let s = await snapshot(page);
      check(report, sc, `${combo.tag}: mute toggles on`, s.audio.muted === true);
      await pressKey(page, 'KeyM');
      s = await snapshot(page);
      check(report, sc, `${combo.tag}: mute toggles off`, s.audio.muted === false);

      await freshDuel(page, { px: 500, py: 590, bx: 660, by: 590, bossHp: 5 });
      await tapJ(page);
      await waitMode(page, 'result', 10000);
      await waitMs(page, 150);
      const ov = await page.evaluate(() => {
        const r = document.querySelector('.result-card').getBoundingClientRect();
        return { x: r.x, y: r.y, right: r.right, bottom: r.bottom, title: document.getElementById('result-title').textContent, retry: /Enter to retry/.test(document.getElementById('retry-button').textContent.replace(/\s+/g, ' ')) };
      });
      check(report, sc, `${combo.tag}: Victory overlay fits inside the viewport and offers retry`, ov.title === 'Victory' && ov.retry && ov.x >= 0 && ov.y >= 0 && ov.right <= combo.width + 1 && ov.bottom <= combo.height + 1, JSON.stringify(ov));
      await shot(page, `17-victory-${combo.tag}`);
      await pressKey(page, 'Enter');
      await waitMode(page, 'fighting');
      await waitTicks(page, 3);
      s = await snapshot(page);
      check(report, sc, `${combo.tag}: Enter retry resets to a fresh duel`, s.view.player.hp === 100 && s.view.boss.hp === 600 && s.view.phase === 1 && s.view.tick < 20, JSON.stringify({ tick: s.view.tick, hp: [s.view.player.hp, s.view.boss.hp] }));
      cleanDiagnostics(diagnostics, report, sc);
      await context.close();
    } finally {
      await browser.close();
    }
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 8b — warning geometry: points that used to be outside the drawn
// warning but took damage (reviewer report) must now be inside the warning and
// take damage; points just outside the real reach must stay safe.
// ─────────────────────────────────────────────────────────────────────────
async function warningZones() {
  const browser = await launchBrowser('chrome');
  try {
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas' });
    const sc = scenarioResults[scenarioResults.length - 1];
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);

    const insideCases = [
      { id: 'broad-left', move: 'broadSwing', bx: 800, px: 600, py: 625, dmg: 14 },
      { id: 'broad-right', move: 'broadSwing', bx: 480, px: 680, py: 625, dmg: 14 },
      { id: 'grab-left', move: 'grab', bx: 800, px: 675, py: 615, dmg: 15 },
      { id: 'grab-right', move: 'grab', bx: 480, px: 605, py: 615, dmg: 15 },
      { id: 'rush-left', move: 'rush', bx: 800, px: 350, py: 585, dmg: 13 },
      { id: 'rush-right', move: 'rush', bx: 480, px: 930, py: 585, dmg: 13 },
    ];
    for (const c of insideCases) {
      await freshDuel(page, { px: c.px, py: c.py, bx: c.bx, by: 585 });
      await page.evaluate((m) => window.__duel.forceBossMove(m), c.move);
      await waitSnap(page, "s.view.boss.state !== 'idle' && s.view.boss.state !== 'walk'", 3000, `${c.id} start`);
      await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.progress >= 0.2", 3000, `${c.id} warning`);
      await shot(page, `18-warning-${c.id}-chrome-1280x720`);
      await waitSnap(page, `s.view.player.hp === ${100 - c.dmg}`, 6000, `${c.id} damaged`);
      const snap = await snapshot(page);
      check(report, sc, `${c.id}: reviewer point is inside the drawn warning and takes ${c.dmg} once`, snap.view.player.hp === 100 - c.dmg && (snap.view.player.state === 'hit' || snap.view.player.state === 'knockdown') && snap.view.boss.state !== 'victory', JSON.stringify({ hp: snap.view.player.hp, pstate: snap.view.player.state, px: snap.view.player.x, py: snap.view.player.y }));
    }

    const outsideCases = [
      { id: 'broad-outside-depth', move: 'broadSwing', bx: 800, px: 650, py: 632 },
      { id: 'grab-outside-depth', move: 'grab', bx: 800, px: 675, py: 620 },
      { id: 'rush-outside-reach', move: 'rush', bx: 800, px: 311, py: 585 },
    ];
    for (const c of outsideCases) {
      await freshDuel(page, { px: c.px, py: c.py, bx: c.bx, by: 585 });
      await page.evaluate((m) => window.__duel.forceBossMove(m), c.move);
      await waitSnap(page, "s.view.boss.state !== 'idle' && s.view.boss.state !== 'walk'", 3000, `${c.id} start`);
      await waitSnap(page, "s.view.boss.state === 'idle' || s.view.boss.state === 'walk'", 9000, `${c.id} done`);
      const snap = await snapshot(page);
      check(report, sc, `${c.id}: just outside the real reach stays safe`, snap.view.player.hp === 100 && snap.view.player.state === 'idle' && snap.view.combo === 0, JSON.stringify({ hp: snap.view.player.hp, pstate: snap.view.player.state, px: snap.view.player.x, py: snap.view.player.y }));
    }
    cleanDiagnostics(diagnostics, report, sc);
    await context.close();
  } finally {
    await browser.close();
  }
}

// ─────────────────────────────────────────────────────────────────────────
// Scenario 8c — natural AI Grab/Throw in phase II (no forced boss move).
// Seed 1 with a passive Guan Yu at dx=100 in phase II: the ordinary candidate
// pool picks Grab at tick 70, holds, throws and lands for 15 damage.
// ─────────────────────────────────────────────────────────────────────────
async function naturalGrab() {
  const browser = await launchBrowser('chrome');
  try {
    const { context, page, diagnostics } = await openGame(browser, { baseUrl: BASE_URL, width: 1280, height: 720, query: '?renderer=canvas' });
    const sc = scenarioResults[scenarioResults.length - 1];
    await pressKey(page, 'Enter');
    await waitMode(page, 'fighting');
    await waitTicks(page, 3);
    await page.evaluate(() => {
      const d = window.__duel;
      const sim = d.sim;
      d.freezeBossAi(false);
      sim.reset(1);
      d.place(600, 590, 700, 590);
      sim.phase = 2;
      sim.boss.hp = 330;
      sim.thresholdsHit = [true, false];
      sim.boss.pendingPhaseShifts = 0;
    });
    await waitSnap(page, "s.mode === 'fighting' && s.view.player.x === 600 && s.view.boss.x === 700", 3000, 'natural grab staged');
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.player.state === 'grabbed'", 8000, 'natural AI grab');
    await waitSnap(page, "s.view.boss.state === 'grabHold' && s.view.boss.stateTick >= 8", 3000, 'natural hold pose');
    await shot(page, '19-natural-ai-grab-hold-chrome-1280x720');
    const hold = await snapshot(page);
    check(report, sc, 'phase-II AI naturally selected Grab at close range (no forced move)', hold.view.boss.state === 'grabHold' && hold.view.player.state === 'grabbed' && hold.view.player.hp === 100 && hold.view.boss.telegraph === null, JSON.stringify({ bstate: hold.view.boss.state, pstate: hold.view.player.state, php: hold.view.player.hp, tick: hold.view.tick }));
    await waitSnap(page, "s.view.player.hp === 85 && s.view.player.state === 'knockdown' && s.view.player.downedByThrow === true", 8000, 'natural throw landing');
    // Snapshot the landing instant before the screenshot delay lets the boss
    // start walking in again.
    const land = await snapshot(page);
    await shot(page, '19b-natural-ai-throw-landing-chrome-1280x720');
    check(report, sc, 'natural AI throw lands for 15 once and clears Lü Bu', land.view.player.hp === 85 && land.view.boss.hp === 330 && Math.abs(land.view.player.x - land.view.boss.x) > 420, JSON.stringify({ php: land.view.player.hp, bhp: land.view.boss.hp, gap: Math.abs(land.view.player.x - land.view.boss.x), tick: land.view.tick }));
    cleanDiagnostics(diagnostics, report, sc);
    await context.close();
  } finally {
    await browser.close();
  }
}

// The matrix scenario records four browser/viewport combinations into one
// scenario entry; wrap it so each combination's failures are reported clearly.
async function matrixScenario() {
  if (!want('matrix')) return;
  const scenario = { name: 'matrix', browser: 'chrome+msedge', checks: [], failures: [], notes: [], status: 'running' };
  report.scenarios.push(scenario);
  scenarioResults.push(scenario);
  const t0 = Date.now();
  console.log('\n=== matrix (Chrome & Edge × 1280×720 / 1920×1080) ===');
  try {
    await matrix();
    scenario.status = scenario.failures.length ? 'failed' : 'passed';
  } catch (err) {
    scenario.status = 'failed';
    scenario.failures.push(String(err && err.stack ? err.stack.split('\n').slice(0, 4).join('\n') : err));
    console.error(`[FAIL] matrix: ${err.message}`);
  }
  scenario.seconds = Math.round((Date.now() - t0) / 100) / 10;
  console.log(`--- matrix: ${scenario.status} (${scenario.checks.length} checks, ${scenario.seconds}s)`);
}

async function main() {
  await runScenario('title-controls', 'chrome', titleControls);
  await runScenario('combat-showcase', 'chrome', combatShowcase);
  await runScenario('warning-zones', 'chrome', warningZones);
  await runScenario('natural-grab', 'chrome', naturalGrab);
  await runScenario('results-records', 'chrome', resultsRecords);
  await runScenario('corner-escapes', 'chrome', cornerEscapes);
  await runScenario('storage-unavailable', 'chrome', storageUnavailable);
  await runScenario('full-playthrough', 'chrome', fullPlaythrough);
  await runScenario('renderer-default', 'chrome', rendererDefault);
  await matrixScenario();
  finishExit();
}

main().catch((err) => {
  console.error(err);
  process.exitCode = 1;
  try {
    finishExit();
  } catch {
    /* ignore */
  }
});
