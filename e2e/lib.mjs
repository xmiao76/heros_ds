import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const require = createRequire('C:/Users/qiyu0/AppData/Local/DeepSeekSuperagent/game-tools/package.json');
const { chromium } = require('playwright');

export const BROWSERS = {
  chrome: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  msedge: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
};

export const ARTIFACTS = path.resolve('e2e/.artifacts');
export const SCREENS = path.join(ARTIFACTS, 'screens');
mkdirSync(SCREENS, { recursive: true });

export function makeReport() {
  const report = { startedAt: new Date().toISOString(), scenarios: [], checks: 0, passed: 0, failed: 0 };
  return report;
}

export async function launchBrowser(name = 'chrome', extraArgs = []) {
  const executablePath = BROWSERS[name];
  if (!executablePath) throw new Error(`Unknown browser ${name}`);
  return chromium.launch({
    executablePath,
    headless: process.env.CAPTURE_HEADED !== '1',
    args: ['--hide-scrollbars', '--force-color-profile=srgb', ...extraArgs],
  });
}

export async function openGame(browser, opts = {}) {
  const {
    baseUrl = process.env.BASE_URL || 'http://127.0.0.1:4173',
    width = 1280,
    height = 720,
    query = '?renderer=canvas',
    initScript = null,
    timeout = 45000,
    recordVideoDir = null,
    videoSize = null,
  } = opts;
  const contextOptions = {
    viewport: { width, height },
    deviceScaleFactor: 1,
    locale: 'en-US',
    colorScheme: 'dark',
  };
  if (recordVideoDir) {
    contextOptions.recordVideo = { dir: recordVideoDir, size: videoSize ?? { width, height } };
  }
  const context = await browser.newContext(contextOptions);
  if (initScript) await context.addInitScript(initScript);
  const page = await context.newPage();
  const diagnostics = { consoleErrors: [], pageErrors: [], requestFailures: [], badResponses: [], consoleAll: [] };
  page.on('console', (msg) => {
    const text = msg.text();
    diagnostics.consoleAll.push(`[${msg.type()}] ${text}`);
    if (msg.type() === 'error') diagnostics.consoleErrors.push(text);
  });
  page.on('pageerror', (err) => diagnostics.pageErrors.push(String(err && err.stack ? err.stack : err)));
  page.on('requestfailed', (req) => {
    const failure = req.failure();
    const txt = failure ? failure.errorText : 'unknown';
    // Navigation aborts during teardown are not gameplay failures.
    if (!/net::ERR_ABORTED/.test(txt)) diagnostics.requestFailures.push(`${req.method()} ${req.url()} ${txt}`);
  });
  page.on('response', (res) => {
    if (res.status() >= 400) diagnostics.badResponses.push(`${res.status()} ${res.url()}`);
  });
  await page.goto(baseUrl + query, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__duel && window.__duel.snapshot().sceneReady, null, { timeout });
  await page.waitForFunction(() => window.__duel.mode === 'title', null, { timeout: 15000 });
  // Let the loading screen and title fade-in settle before capturing or reading styles.
  await page.waitForTimeout(650);
  return { context, page, diagnostics };
}

export async function snapshot(page) {
  return page.evaluate(() => window.__duel.snapshot());
}

/** Wait until snapshot matches a JS expression using `s` (the snapshot). */
export async function waitSnap(page, expr, timeout = 10000, label = '') {
  try {
    await page.waitForFunction(
      (code) => {
        const s = window.__duel && window.__duel.snapshot();
        if (!s) return false;
        try {
          // eslint-disable-next-line no-new-func
          return !!(new Function('s', `return (${code});`))(s);
        } catch {
          return false;
        }
      },
      expr,
      { timeout, polling: 25 },
    );
  } catch (err) {
    const s = await snapshot(page).catch(() => null);
    const brief = s
      ? JSON.stringify({
          mode: s.mode,
          tick: s.view.tick,
          p: { state: s.view.player.state, st: s.view.player.stateTick, hp: s.view.player.hp, x: Math.round(s.view.player.x), y: Math.round(s.view.player.y), act: s.view.player.action },
          b: { state: s.view.boss.state, st: s.view.boss.stateTick, hp: s.view.boss.hp, x: Math.round(s.view.boss.x), y: Math.round(s.view.boss.y) },
        })
      : 'no snapshot';
    throw new Error(`waitSnap timeout [${label || expr}] ${brief}`);
  }
}

export async function waitMode(page, mode, timeout = 10000) {
  await page.waitForFunction((m) => window.__duel && window.__duel.mode === m, mode, { timeout, polling: 25 });
}

/** Wait for n simulation ticks to pass (wall-clock independent). */
export async function waitTicks(page, n, timeout = 15000) {
  const s = await snapshot(page);
  const target = s.view.tick + n;
  await waitSnap(page, `s.view.tick >= ${target}`, timeout, `ticks +${n}`);
}

export async function waitMs(page, ms) {
  await page.waitForTimeout(ms);
}

/**
 * Start a fresh duel via the debug hook and optionally freeze/stage fighters.
 * All staging goes through public sim fields, exactly as unit tests do.
 */
export async function freshDuel(page, opts = {}) {
  const {
    freezeBoss = true,
    px = 500,
    py = 590,
    bx = 660,
    by = 590,
    playerHp = null,
    bossHp = null,
    rawBossHp = false,
    phase = null,
  } = opts;
  await page.evaluate(
    ({ freezeBoss, px, py, bx, by, playerHp, bossHp, rawBossHp, phase }) => {
      const d = window.__duel;
      d.start();
      d.freezeBossAi(freezeBoss);
      d.place(px, py, bx, by);
      const sim = d.sim;
      if (playerHp != null) sim.player.hp = playerHp;
      if (bossHp != null) {
        if (rawBossHp) {
          sim.boss.hp = bossHp;
          const r = bossHp / 600;
          sim.phase = r > 0.6 ? 1 : r > 0.3 ? 2 : 3;
          sim.thresholdsHit = [r <= 0.6, r <= 0.3];
          sim.boss.pendingPhaseShifts = 0;
        } else {
          d.forceBossHp(bossHp);
        }
      }
      if (phase != null) sim.phase = phase;
    },
    { freezeBoss, px, py, bx, by, playerHp, bossHp, rawBossHp, phase },
  );
  await waitSnap(page, "s.mode === 'fighting' && s.view.tick >= 1", 5000, 'fresh duel fighting');
}

export async function pressKey(page, code, holdMs = 0) {
  if (holdMs > 0) {
    await page.keyboard.down(code);
    await page.waitForTimeout(holdMs);
    await page.keyboard.up(code);
  } else {
    await page.keyboard.press(code);
  }
}

export async function tapJ(page) {
  await page.keyboard.down('KeyJ');
  await page.waitForTimeout(6);
  await page.keyboard.up('KeyJ');
}

export async function shot(page, name) {
  const file = path.join(SCREENS, `${name}.png`);
  await page.screenshot({ path: file });
  return file;
}

export function check(report, scenario, name, condition, details = '') {
  report.checks++;
  const entry = { name, ok: !!condition, details };
  scenario.checks.push(entry);
  if (condition) {
    report.passed++;
    return true;
  }
  report.failed++;
  const msg = `CHECK FAILED — ${name}${details ? ` (${details})` : ''}`;
  scenario.failures.push(msg);
  throw new Error(msg);
}

export function expectEqual(report, scenario, name, actual, expected) {
  return check(report, scenario, name, Object.is(actual, expected), `actual=${JSON.stringify(actual)} expected=${JSON.stringify(expected)}`);
}

export function expectDeep(report, scenario, name, actual, expected) {
  return check(report, scenario, name, JSON.stringify(actual) === JSON.stringify(expected), `actual=${JSON.stringify(actual)} expected=${JSON.stringify(expected)}`);
}

export function expectNear(report, scenario, name, actual, expected, tolerance = 1) {
  return check(report, scenario, name, Math.abs(actual - expected) <= tolerance, `actual=${actual} expected≈${expected}±${tolerance}`);
}

export function cleanDiagnostics(diag, report, scenario) {
  check(report, scenario, 'no console errors', diag.consoleErrors.length === 0, diag.consoleErrors.slice(0, 3).join(' | '));
  check(report, scenario, 'no uncaught page errors', diag.pageErrors.length === 0, diag.pageErrors.slice(0, 2).join(' | '));
  check(report, scenario, 'no failed network requests', diag.requestFailures.length === 0, diag.requestFailures.slice(0, 3).join(' | '));
  check(report, scenario, 'no HTTP error responses', diag.badResponses.length === 0, diag.badResponses.slice(0, 3).join(' | '));
}
