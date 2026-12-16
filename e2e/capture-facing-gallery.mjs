// Captures every playable animation in-game with Guan Yu on the left (facing
// right) and Lü Bu on the right (facing left), freezing the simulation so each
// clip can be inspected for actual sprite orientation. Run against preview:
//   node e2e/capture-facing-gallery.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  launchBrowser,
  openGame,
  freshDuel,
  pressKey,
  waitMode,
} from './lib.mjs';

const OUT = path.resolve('docs/screenshots/facing-gallery');
mkdirSync(OUT, { recursive: true });
const browser = await launchBrowser('chrome');
const { context, page } = await openGame(browser, {
  baseUrl: process.env.BASE_URL || 'http://127.0.0.1:4173',
  width: 1280,
  height: 720,
  query: '?renderer=canvas',
  timeout: 60000,
});

const playerAnims = [
  ['idle', 30], ['walk', 40],
  ['attack:attack1', 20], ['attack:attack2', 22], ['attack:attack3', 24], ['attack:attack4', 36],
  ['dash', 8], ['rush', 10], ['jump', 12], ['jumpKick', 8], ['land', 2], ['burst', 18],
  ['hit', 4], ['knockdown', 12], ['downedThrow', 12], ['getup', 12], ['grabbed', 8],
  ['thrown', 8], ['victory', 40], ['defeat', 12],
];
const bossAnims = [
  ['idle', 30], ['walk', 40], ['broadSwing', 40], ['guard', 24],
  ['rushWindup', 20], ['rushCharge', 16], ['rushRecover', 18],
  ['grabWindup', 18], ['grabHold', 8], ['grabRecover', 18], ['throw', 12],
  ['spinWindup', 20], ['spin', 8], ['hit', 6], ['knockdown', 16], ['getup', 16],
  ['phaseShift', 16], ['victory', 40], ['defeat', 16],
];

const records = [];
async function stage(which, name, tick) {
  return page.evaluate(({ which, name, tick }) => {
    const d = window.__duel;
    const sim = d.sim;
    const p = sim.player;
    const b = sim.boss;
    // Reset both to neutral before staging.
    p.state = 'idle'; p.stateTick = 0; p.attackIndex = 0; p.downedByThrow = false;
    p.z = 0; p.vz = 0; p.knockVx = 0; p.throwVx = 0;
    p.x = 540; p.y = 590;
    b.state = 'idle'; b.stateTick = 0; b.knockVx = 0;
    b.x = 760; b.y = 590;
    b.telegraph = null; b.guardActive = false; b.grabLanded = false;
    // Let the simulation's facing rule decide the facings for these positions.
    d.hold(false);
    d.stepTicks(1);
    d.hold(true);
    if (which === 'player') {
      if (name.startsWith('attack:')) {
        p.state = 'attack';
        p.attackIndex = Number(name.split(':')[1].slice(-1)) - 1;
        p.stateTick = tick;
      } else {
        p.state = name;
        p.stateTick = tick;
        if (name === 'knockdown' || name === 'downedThrow' || name === 'thrown') p.z = 0;
        if (name === 'downedThrow') p.downedByThrow = true;
        if (name === 'getup') p.downedByThrow = false;
      }
    } else {
      b.state = name;
      b.stateTick = tick;
      if (name === 'grabHold' || name === 'grabWindup' || name === 'grabRecover' || name === 'throw') {
        b.grabLanded = name === 'grabHold' || name === 'throw';
      }
    }
    return {
      pState: p.state, pStateTick: p.stateTick, pFacing: p.facing,
      bState: b.state, bStateTick: b.stateTick, bFacing: b.facing,
      px: p.x, bx: b.x,
      pAction: d.snapshot().view.player.action,
      bView: d.snapshot().view.boss.state,
    };
  }, { which, name, tick });
}

try {
  await pressKey(page, 'Enter');
  await waitMode(page, 'fighting');
  await freshDuel(page, { freezeBoss: true, px: 540, py: 590, bx: 760, by: 590 });
  await page.evaluate(() => window.__duel.hold(true));
  const snap = (which, name) => `${which}-${name.replace(':', '-')}-player-left.jpg`;
  for (const [name, tick] of playerAnims) {
    const state = await stage('player', name, tick);
    await page.waitForTimeout(120);
    const file = path.join(OUT, snap('player', name));
    await page.screenshot({ path: file, type: 'jpeg', quality: 88 });
    records.push({ which: 'player', anim: name, tick, file: `docs/screenshots/facing-gallery/${snap('player', name)}`, state });
  }
  for (const [name, tick] of bossAnims) {
    const state = await stage('boss', name, tick);
    await page.waitForTimeout(120);
    const file = path.join(OUT, snap('boss', name));
    await page.screenshot({ path: file, type: 'jpeg', quality: 88 });
    records.push({ which: 'boss', anim: name, tick, file: `docs/screenshots/facing-gallery/${snap('boss', name)}`, state });
  }
} catch (err) {
  records.push({ error: String(err) });
} finally {
  writeFileSync('docs/facing-gallery.json', JSON.stringify(records, null, 1));
  await context.close();
  await browser.close();
}
console.log(JSON.stringify({ captures: records.filter((r) => !r.error).length, errors: records.filter((r) => r.error) }, null, 2));
