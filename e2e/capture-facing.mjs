// Captures visual evidence for the owner's mutual-facing rule:
// both fighters face each other while fighting, in every state, while locked
// attack directions stay locked. Run against the built preview server:
//   node e2e/capture-facing.mjs
import { mkdirSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  launchBrowser,
  openGame,
  freshDuel,
  snapshot,
  pressKey,
  tapJ,
  waitSnap,
  waitMode,
  waitTicks,
  waitMs,
} from './lib.mjs';

const OUT = path.resolve('docs/screenshots/facing');
mkdirSync(OUT, { recursive: true });
const browser = await launchBrowser('chrome');
const { context, page } = await openGame(browser, {
  baseUrl: process.env.BASE_URL || 'http://127.0.0.1:4173',
  width: 1280,
  height: 720,
  query: '?renderer=canvas',
  timeout: 60000,
});
const evidence = [];
const shot = async (name) => {
  await page.screenshot({ path: path.join(OUT, `${name}.jpg`), type: 'jpeg', quality: 88 });
  return `docs/screenshots/facing/${name}.jpg`;
};
const facing = async () => {
  const s = await snapshot(page);
  const extra = await page.evaluate(() => ({
    pFacing: window.__duel.sim.player.facing,
    bFacing: window.__duel.sim.boss.facing,
    attackDir: window.__duel.sim.boss.attackDir,
    telegraphFacing: window.__duel.sim.boss.telegraph ? window.__duel.sim.boss.telegraph.facing : null,
    bossState: window.__duel.sim.boss.state,
    bossStateTick: window.__duel.sim.boss.stateTick,
  }));
  return {
    px: Math.round(s.view.player.x),
    bx: Math.round(s.view.boss.x),
    py: Math.round(s.view.player.y),
    by: Math.round(s.view.boss.y),
    hp: s.view.player.hp,
    bhp: s.view.boss.hp,
    pState: s.view.player.state,
    ...extra,
    mutual:
      s.view.player.x < s.view.boss.x
        ? extra.pFacing === 1 && extra.bFacing === -1
        : s.view.player.x > s.view.boss.x
          ? extra.pFacing === -1 && extra.bFacing === 1
          : extra.pFacing === -extra.bFacing,
  };
};
const record = async (id, label, note) => {
  const state = await facing();
  const file = await shot(id);
  evidence.push({ id, label, note, file, state });
};

try {
  await pressKey(page, 'Enter');
  await waitMode(page, 'fighting');
  await waitTicks(page, 3);

  // 1) Walking AWAY from the opponent: Guan Yu keeps facing Lü Bu.
  await freshDuel(page, { freezeBoss: true, px: 520, py: 590, bx: 820, by: 590 });
  await page.keyboard.down('KeyA');
  await waitMs(page, 650);
  await page.keyboard.up('KeyA');
  await waitTicks(page, 2);
  await record('01-walk-away-left', 'Walking away left', 'Guan Yu moves left (away) but both still face each other.');

  // 2) Walking THROUGH the opponent: both flip to face each other.
  await freshDuel(page, { freezeBoss: true, px: 600, py: 590, bx: 700, by: 590 });
  await page.keyboard.down('ArrowRight');
  await waitSnap(page, 's.view.player.x > s.view.boss.x + 24', 3000, 'walk-through');
  await page.keyboard.up('ArrowRight');
  await waitTicks(page, 2);
  await record('02-walked-past', 'Walked past (now on the right)', 'Guan Yu is now right of Lü Bu; both flipped to face each other.');

  // 3) Jumping over the opponent.
  await freshDuel(page, { freezeBoss: true, px: 600, py: 590, bx: 680, by: 590 });
  await pressKey(page, 'KeyK');
  await waitSnap(page, "s.view.player.state === 'jump'", 4000, 'jump start');
  await page.keyboard.down('ArrowRight');
  await waitSnap(page, 's.view.player.x > s.view.boss.x + 24', 3500, 'jump over');
  await page.keyboard.up('ArrowRight');
  await record('03-jump-over', 'Jumping over', 'Airborne Guan Yu on the right; both face each other.');

  // 4) Guard: player slips behind; sprites face each other, guard side is locked.
  await freshDuel(page, { freezeBoss: true, px: 520, py: 590, bx: 760, by: 590 });
  const guardStarted = await page.evaluate(() => window.__duel.forceBossMove('guard'));
  await waitSnap(page, 's.view.boss.guardActive === true', 5000, 'guard active');
  await page.evaluate(() => {
    const p = window.__duel.sim.player;
    p.x = 920;
    p.y = 590;
    p.state = 'idle';
    p.stateTick = 0;
  });
  await waitTicks(page, 2);
  await record('04-guard-behind', 'Guard — player behind', `Guard started=${guardStarted}; both sprites can face each other while the guard direction stays locked left.`);
  const beforeBackstab = await snapshot(page);
  await tapJ(page);
  await waitSnap(page, 's.view.boss.hp === 594', 7000, 'guard backstab');
  await record('05-guard-backstab-lands', 'Guard — backstab lands', 'Guan Yu faces left toward Lü Bu, Lü Bu faces right toward Guan Yu, and the locked-side bypass still lands 6 damage.');
  evidence[evidence.length - 1].bossHpBefore = beforeBackstab.view.boss.hp;

  // 5) Broad Swing: player crosses behind; warning/damage side stays locked left,
  // sprites face each other, and standing on the right is safe.
  await freshDuel(page, { freezeBoss: true, px: 520, py: 590, bx: 760, by: 590 });
  await page.evaluate(() => window.__duel.forceBossMove('broadSwing'));
  await waitSnap(page, "s.view.boss.telegraph && s.view.boss.telegraph.kind === 'broadSwing'", 4000, 'broad warning');
  await page.evaluate(() => {
    const p = window.__duel.sim.player;
    p.x = 920;
    p.y = 590;
    p.state = 'idle';
    p.stateTick = 0;
  });
  await waitTicks(page, 3);
  await record('06-broad-swing-crossed', 'Broad Swing — player crossed behind', 'Warning and attack direction remain locked to the left of Lü Bu while both sprites face each other.');
  await waitSnap(page, "['idle','walk'].includes(s.view.boss.state)", 7000, 'broad finish');
  await waitTicks(page, 2);
  const broadAfter = await facing();
  evidence.push({ id: '06b-broad-swing-crossed-after', label: 'Broad Swing after contact', note: 'Player stayed on the locked-away (right) side and took no damage.', state: broadAfter });

  // 7) Result: the victory stance must face the defeated boss (clip-specific
  // baseFacing override for player victory; boss defeat uses the boss base).
  await freshDuel(page, { px: 600, py: 590, bx: 760, by: 590, bossHp: 5, rawBossHp: true });
  await tapJ(page);
  await waitMode(page, 'result', 9000);
  await waitMs(page, 900);
  await page.evaluate(() => {
    const el = document.getElementById('result-overlay');
    if (el) el.style.display = 'none'; // for this evidence frame only
  });
  await waitMs(page, 120);
  await record('07-victory-pose', 'Victory pose faces the defeated boss', 'Result overlay hidden for this evidence frame only; Guan Yu (left) must face right toward Lü Bu (right).');
  await page.evaluate(() => {
    const el = document.getElementById('result-overlay');
    if (el) el.style.display = '';
  });
} catch (err) {
  evidence.push({ error: String(err) });
} finally {
  writeFileSync('docs/facing-evidence.json', JSON.stringify({ viewport: '1280x720', browser: 'Chrome canvas', note: 'Real keyboard movement; guard/broadSwing forced in place, player teleported behind to prove locked attack directions coexist with mutual facing.', evidence }, null, 1));
  await context.close();
  await browser.close();
}
const bad = evidence.filter((e) => e.state && !e.state.mutual);
console.log(JSON.stringify({ entries: evidence.length, nonMutual: bad.map((b) => ({ id: b.id, state: b.state })) }, null, 2));
if (bad.length) process.exitCode = 2;
