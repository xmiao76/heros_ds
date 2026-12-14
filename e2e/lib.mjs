// Shared helpers for the browser verification suite (Playwright + system Chrome/Edge).
import { createRequire } from 'node:module';
import fs from 'node:fs/promises';
import { appendFileSync as appendFileSyncSync, mkdirSync as mkdirSyncSync, writeFileSync as writeFileSyncSync } from 'node:fs';
import path from 'node:path';

const require = createRequire(import.meta.url);
export const { chromium } = require('playwright-core');

export const BASE = process.env.GAME_URL ?? 'http://127.0.0.1:4173/';
export const DOCS_SHOTS = path.resolve('docs/screenshots');

export const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms));

export async function launchBrowser(channel) {
  return chromium.launch({
    channel,
    headless: !process.env.HEADED,
    args: ['--enable-unsafe-swiftshader', '--no-first-run', '--disable-extensions', '--hide-scrollbars'],
  });
}

export async function openGame(browser, { viewport = { width: 1280, height: 720 }, initScript, base = BASE } = {}) {
  const context = await browser.newContext({ viewport, deviceScaleFactor: 1 });
  if (initScript) await context.addInitScript(initScript);
  const page = await context.newPage();
  const errors = [];
  const failed = [];
  page.on('console', (m) => { if (m.type() === 'error') errors.push(m.text()); });
  page.on('pageerror', (e) => errors.push('pageerror: ' + e.message));
  page.on('response', (r) => { if (r.status() >= 400) failed.push(`${r.status()} ${new URL(r.url()).pathname}`); });
  await page.goto(base, { waitUntil: 'domcontentloaded', timeout: 30000 });
  await page.waitForFunction(() => {
    const d = window.__duel;
    return !!(d && d.app && d.scene && d.scene.children && d.scene.children.list && d.scene.children.list.length > 5);
  }, { timeout: 30000 });
  await page.waitForTimeout(250);
  return { context, page, errors, failed };
}

export async function snap(page) {
  return page.evaluate(() => {
    const d = window.__duel;
    const s = d.app.sim;
    const g = s.gy;
    const b = s.lb;
    return {
      mode: d.app.mode,
      now: s.now,
      elapsedTicks: s.elapsedTicks,
      combo: s.combo,
      bestCombo: s.bestCombo,
      winner: s.winner,
      phase: b.phase,
      gy: {
        x: g.x, y: g.y, z: g.z, hp: g.hp, state: g.state, ticks: g.ticks, attackStep: g.attackStep,
        queuedChain: g.queuedChain, facing: g.facing, chainStep: g.chainStep, chainGrace: g.chainGrace,
        hitstunTotal: g.hitstunTotal, wakeupUntil: g.wakeupUntil, burstProtectUntil: g.burstProtectUntil,
        kickTicks: g.kickTicks,
      },
      lb: {
        x: b.x, y: b.y, hp: b.hp, state: b.state, move: b.move, moveTicks: b.moveTicks, rushRecoverStart: b.rushRecoverStart,
        grabConnected: b.grabConnected, wakeupUntil: b.wakeupUntil, hitstunTotal: b.hitstunTotal, ticks: b.ticks,
        idleTicks: b.idleTicks, facing: b.facing, moveDir: b.moveDir, phase: b.phase,
      },
      dataset: { ...document.getElementById('stage').dataset },
      audio: d.app.audio.contextState,
      audioMuted: d.app.audio.isMuted,
      overlay: {
        start: !document.getElementById('overlay-start').classList.contains('hidden'),
        pause: !document.getElementById('overlay-pause').classList.contains('hidden'),
        results: !document.getElementById('overlay-results').classList.contains('hidden'),
      },
    };
  });
}

export async function startFight(page) {
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.__duel.app.mode === 'fighting', { timeout: 5000 });
}

/** Fresh fighting run from any mode (uses pause -> R restart when already fighting/paused, or Enter at results/ready). */
export async function freshRun(page) {
  const mode = await page.evaluate(() => window.__duel.app.mode);
  if (mode === 'ready') {
    await startFight(page);
    return;
  }
  if (mode === 'fighting') {
    await page.keyboard.press('KeyP');
    await page.waitForFunction(() => window.__duel.app.mode === 'paused', { timeout: 3000 });
  }
  const m2 = await page.evaluate(() => window.__duel.app.mode);
  if (m2 === 'paused') await page.keyboard.press('KeyR');
  else if (m2 === 'ended') await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.__duel.app.mode === 'fighting' && window.__duel.app.sim.elapsedTicks < 8, { timeout: 4000 });
  // let the "Fight!" toast fade so staged screenshots stay clean
  const until = Date.now() + 2500;
  while (Date.now() < until) {
    const showing = await page.evaluate(() => document.getElementById('toast').classList.contains('show'));
    if (!showing) break;
    await sleep(40);
  }
}

/**
 * Stage the duel for a deterministic showcase step: teleport Guan Yu next to Lü Bu,
 * align depth, freeze Lü Bu's AI timer and optionally set HP / phase overrides.
 */
export async function stage(page, opts = {}) {
  await page.evaluate((o) => {
    const s = window.__duel.app.sim;
    const g = s.gy;
    const b = s.lb;
    // clear transients
    g.state = 'idle'; g.ticks = 0; g.z = 0; g.vz = 0; g.kbVx = 0; g.attackStep = 0; g.attackResolved = true;
    g.queuedChain = false; g.chainStep = 0; g.chainGrace = 0; g.throwDamage = 0; g.wakeupUntil = 0; g.burstProtectUntil = 0;
    g.facing = 1;
    b.state = 'idle'; b.move = null; b.moveTicks = 0; b.ticks = 0; b.guardActive = false; b.grabConnected = false;
    b.connectedHit = false; b.rushRecoverStart = 0; b.wakeupUntil = 0; b.kbVx = 0; b.vz = 0; b.z = 0; b.pendingPhaseShift = false;
    b.history = [];
    s.events = [];
    const gap = o.gap ?? 108;
    const side = o.gyLeft === false ? 1 : -1; // Guan Yu on Lü Bu's left by default
    b.x = o.lbX ?? 760; b.y = o.lbY ?? 560; b.facing = side === -1 ? -1 : 1;
    g.x = o.gyRight ? b.x + gap : b.x - gap; g.y = o.gyY ?? b.y; g.facing = o.gyRight ? -1 : 1;
    g.hp = o.gyHp ?? 100;
    if (o.lbHp !== undefined) b.hp = o.lbHp;
    if (o.lbPhase !== undefined) {
      b.phase = o.lbPhase;
      b.thresholds[60] = b.phase >= 2;
      b.thresholds[30] = b.phase >= 3;
    }
    if (o.freeze !== false) b.idleTicks = 1_000_000;
    if (o.lbFace) b.facing = o.lbFace;
    if (o.lbState === 'guard') {
      b.state = 'guard'; b.move = 'guard'; b.ticks = o.guardTicks ?? 10; b.guardActive = false;
    }
    if (o.forceMove) {
      // use the real move starter (pops events + locks rush direction) then adjust for staging speed
      s.debugStartLuBuMove(o.forceMove);
      if (o.moveTicks !== undefined) { b.moveTicks = o.moveTicks; b.ticks = o.moveTicks; }
    }
    g.wakeupUntil = 0;
  }, opts);
}

/** Poll a predicate over snap() until true or timeout; returns last snapshot. */
export async function waitFor(page, pred, timeoutMs = 4000, intervalMs = 16) {
  const start = Date.now();
  let last = null;
  while (Date.now() - start < timeoutMs) {
    last = await snap(page);
    if (pred(last)) return last;
    await sleep(intervalMs);
  }
  throw new Error('waitFor timed out; last state: ' + JSON.stringify(last && {
    mode: last.mode, gy: last.gy.state, gyHp: last.gy.hp, lb: last.lb.state, lbMove: last.lb.move, mt: last.lb.moveTicks,
    lbHp: last.lb.hp, phase: last.phase, overlay: last.overlay,
  }));
}

export async function shot(page, file, { jpeg = false, quality = 86 } = {}) {
  await fs.mkdir(path.dirname(file), { recursive: true });
  if (jpeg) await page.screenshot({ path: file, type: 'jpeg', quality, timeout: 20000 });
  else await page.screenshot({ path: file, type: 'png', timeout: 20000 });
}

export function makeRecorder() {
  const results = [];
  const checks = [];
  const livePath = path.resolve('e2e/.artifacts/live.log');
  try { mkdirSyncSync(path.dirname(livePath), { recursive: true }); writeFileSyncSync(livePath, ''); } catch { /* ignore */ }
  const live = (line) => {
    try { appendFileSyncSync(livePath, line + '\n'); } catch { /* ignore */ }
    console.log(line);
  };
  const check = (name, cond, detail = '') => {
    checks.push({ name, ok: !!cond, detail });
    if (!cond) live(`    FAIL check: ${name} ${detail}`);
    return !!cond;
  };
  const scenario = async (name, fn) => {
    const before = checks.length;
    const started = Date.now();
    live(`>>> START ${name}`);
    try {
      await fn(check);
      const failed = checks.slice(before).filter((c) => !c.ok);
      const ok = failed.length === 0;
      results.push({ name, ok, checks: checks.length - before, failed: failed.length, seconds: +((Date.now() - started) / 1000).toFixed(1), failures: failed.map((f) => `${f.name} ${f.detail}`) });
      live(`${ok ? 'PASS' : 'FAIL'} ${name} (${checks.length - before} checks, ${((Date.now() - started) / 1000).toFixed(1)}s)`);
      if (!ok) for (const f of failed) live(`   - ${f.name} ${f.detail}`);
    } catch (e) {
      results.push({ name, ok: false, error: String(e && e.stack ? e.stack : e).slice(0, 1200), seconds: +((Date.now() - started) / 1000).toFixed(1) });
      live(`ERROR ${name}: ${String(e && e.message ? e.message : e).slice(0, 500)}`);
    }
  };
  return { results, checks, check, scenario };
}
