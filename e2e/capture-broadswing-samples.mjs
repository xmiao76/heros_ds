// In-game samples of Broad Swing at key windup/contact/recovery ticks in both
// facings after the mirrored-body grip re-key. Saves individual JPEGs under
// docs/screenshots/facing-gallery/broadswing/ for the G1 review.
//   node e2e/capture-broadswing-samples.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { launchBrowser, openGame, freshDuel, pressKey, waitMode } from './lib.mjs';

const OUT = path.resolve('docs/screenshots/facing-gallery/broadswing');
mkdirSync(OUT, { recursive: true });
const ticks = [6, 12, 18, 24, 36, 39, 42, 48, 54, 66, 72, 84, 96];
const sides = [
  { key: 'player-left-boss-faces-left', px: 540, bx: 760 },
  { key: 'player-right-boss-faces-right', px: 760, bx: 540 },
];
const browser = await launchBrowser('chrome');
const { context, page } = await openGame(browser, {
  baseUrl: process.env.BASE_URL || 'http://127.0.0.1:4173',
  width: 1280,
  height: 720,
  query: '?renderer=canvas',
  timeout: 60000,
});
const records = [];
try {
  await pressKey(page, 'Enter');
  await waitMode(page, 'fighting');
  await freshDuel(page, { freezeBoss: true, px: 540, py: 590, bx: 760, by: 590 });
  await page.evaluate(() => window.__duel.hold(true));
  await page.evaluate(() => {
    const d = window.__duel;
    const s = d.sim;
    s.player.hp = 100;
    s.boss.hp = 600;
  });
  for (const side of sides) {
    for (const tick of ticks) {
      const state = await page.evaluate(({ px, bx, tick }) => {
        const d = window.__duel;
        const sim = d.sim;
        const p = sim.player;
        const b = sim.boss;
        p.state = 'idle'; p.stateTick = 0; p.z = 0; p.x = px; p.y = 590;
        b.state = 'idle'; b.stateTick = 0; b.x = bx; b.y = 590;
        b.telegraph = null;
        // Let the facing rule set both facings from relative positions.
        d.hold(false);
        d.stepTicks(1);
        d.hold(true);
        b.state = 'broadSwing';
        b.stateTick = tick;
        b.hitApplied = false;
        return {
          pFacing: p.facing, bFacing: b.facing,
          px: p.x, bx: b.x,
          viewBoss: d.snapshot().view.boss.state,
          viewTick: d.snapshot().view.boss.stateTick,
        };
      }, { px: side.px, bx: side.bx, tick });
      await page.waitForTimeout(110);
      const name = `${side.key}-tick-${String(tick).padStart(2, '0')}.jpg`;
      await page.screenshot({ path: path.join(OUT, name), type: 'jpeg', quality: 88 });
      records.push({ side: side.key, tick, file: `docs/screenshots/facing-gallery/broadswing/${name}`, state });
    }
  }
} catch (err) {
  records.push({ error: String(err) });
} finally {
  writeFileSync('docs/broadswing-samples.json', JSON.stringify(records, null, 1));
  await context.close();
  await browser.close();
}
console.log(JSON.stringify({ captures: records.filter((r) => !r.error).length, errors: records.filter((r) => r.error) }, null, 2));
