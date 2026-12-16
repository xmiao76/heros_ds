// Captures matched "After" screenshots from the final built game served on
// http://127.0.0.1:4173, using the same 1280x720 Chrome canvas scenario as
// e2e/capture-before.mjs (title/start, approach+J combat, pause overlay).
//   node e2e/capture-after.mjs
import { chromium } from 'playwright-core';
import { mkdirSync } from 'node:fs';
import path from 'node:path';

const BASE = process.env.AFTER_URL || 'http://127.0.0.1:4173/?renderer=canvas';
const OUT = path.resolve('docs/screenshots/after');
mkdirSync(OUT, { recursive: true });

const browser = await chromium.launch({
  executablePath: 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  headless: true,
  args: ['--hide-scrollbars', '--force-color-profile=srgb'],
});
const context = await browser.newContext({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1, locale: 'en-US', colorScheme: 'dark' });
const page = await context.newPage();
const shot = async (name) => page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 90 });
try {
  await page.goto(BASE, { waitUntil: 'domcontentloaded' });
  await page.waitForFunction(() => window.__duel && window.__duel.mode === 'title', null, { timeout: 45000 });
  await page.waitForTimeout(900);
  await shot('01-start-chrome-1280x720');

  await page.keyboard.press('Enter');
  await page.waitForFunction(() => window.__duel.mode === 'fighting', null, { timeout: 5000 });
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

  await page.waitForTimeout(700);
  await page.keyboard.press('KeyP');
  await page.waitForFunction(() => {
    const el = document.getElementById('pause-overlay');
    return el && !el.classList.contains('hidden');
  }, null, { timeout: 4000 });
  await page.waitForTimeout(450);
  await shot('03-pause-chrome-1280x720');
} finally {
  await context.close();
  await browser.close();
}
