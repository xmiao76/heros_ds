// Captures matched "Before" screenshots from the previous runnable baseline
// (commit dd4d33d) served on http://127.0.0.1:4174. The baseline uses the old
// DOM/debug API (window.__duel.app / scene / game), so this script is separate
// from the new-game helpers. Run from the repo root after starting the old
// build's preview server in the baseline worktree:
//   node e2e/capture-before.mjs
import { createRequire } from 'node:module';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const require = createRequire('C:/Users/qiyu0/AppData/Local/DeepSeekSuperagent/game-tools/package.json');
const { chromium } = require('playwright');

const BASE = process.env.BASELINE_URL || 'http://127.0.0.1:4174/?renderer=canvas';
const OUT = path.resolve('docs/screenshots/before');
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars', '--force-color-profile=srgb'],
});
const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1, locale: 'en-US', colorScheme: 'dark' });
const page = await context.newPage();
const shot = async (name) => page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 90 });
const log = (...a) => console.log(...a);
try {
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__duel && window.__duel.app, null, { timeout: 45000 });
  await page.waitForFunction(() => {
    const el = document.getElementById('overlay-start');
    return el && !el.classList.contains('hidden') && getComputedStyle(el).visibility !== 'hidden';
  }, null, { timeout: 30000 });
  await page.waitForTimeout(900);
  await shot('01-start-chrome-1280x720');
  log('captured baseline title/start');

  // Start via a real Enter key.
  await page.keyboard.press('Enter');
  await page.waitForFunction(() => document.getElementById('overlay-start').classList.contains('hidden'), null, { timeout: 5000 });
  await page.waitForTimeout(500);
  await page.keyboard.down('ArrowRight');
  await page.waitForTimeout(1050);
  await page.keyboard.up('ArrowRight');
  await page.waitForTimeout(120);
  await page.keyboard.down('KeyJ');
  await page.waitForTimeout(45);
  await page.keyboard.up('KeyJ');
  await page.waitForTimeout(420);
  await shot('02-combat-chrome-1280x720');
  log('captured baseline combat');

  // Pause overlay via a real P key.
  await page.waitForTimeout(700);
  await page.keyboard.press('KeyP');
  await page.waitForFunction(() => {
    const el = document.getElementById('overlay-pause');
    return el && !el.classList.contains('hidden');
  }, null, { timeout: 4000 });
  await page.waitForTimeout(450);
  await shot('03-pause-chrome-1280x720');
  log('captured baseline pause');

  // Try to finish a real victory from the pause overlay: set the old boss's HP
  // low through the old public debug app, resume, step in and hit once.
  try {
    await page.keyboard.press('KeyP'); // resume
    await page.waitForFunction(() => document.getElementById('overlay-pause').classList.contains('hidden'), null, { timeout: 3000 });
    await page.evaluate(() => {
      const app = window.__duel.app;
      app.sim.lb.hp = 6;
    });
    await page.keyboard.down('ArrowRight');
    await page.waitForTimeout(800);
    await page.keyboard.up('ArrowRight');
    for (let i = 0; i < 8; i++) {
      if (await page.evaluate(() => !document.getElementById('overlay-results').classList.contains('hidden'))) break;
      await page.keyboard.down('KeyJ');
      await page.waitForTimeout(45);
      await page.keyboard.up('KeyJ');
      await page.waitForTimeout(550);
    }
    const shown = await page.evaluate(() => !document.getElementById('overlay-results').classList.contains('hidden'));
    if (shown) {
      await page.waitForTimeout(450);
      await shot('04-victory-chrome-1280x720');
      log('captured baseline victory overlay');
    } else {
      log('baseline victory overlay not reached; skipping 04-victory');
    }
  } catch (err) {
    log('baseline victory capture skipped:', String(err).split('\n')[0]);
  }
} finally {
  await context.close();
  await browser.close();
}
