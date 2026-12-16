// Captures pre/contact/post game frames for every damaging window and pairs
// them with the exact damage tick, HP-once checks and the clip → reference
// sheet → atlas → rendered-frame mapping. The verification clock is held and
// advanced one fixed tick at a time (__duel.hold(true) + __duel.stepTicks(1)),
// so even odd/one-tick contact windows are captured on the exact tick.
// Run while the built game is served at BASE_URL (default 127.0.0.1:4173):
//   node e2e/capture-contact-traces.mjs
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import {
  launchBrowser,
  openGame,
  freshDuel,
  pressKey,
  tapJ,
  waitMode,
  waitMs,
} from './lib.mjs';

const BASE_URL = process.env.BASE_URL || 'http://127.0.0.1:4173';
const OUT_DIR = path.resolve('docs/screenshots/contact');
mkdirSync(OUT_DIR, { recursive: true });
const manifest = JSON.parse(readFileSync('src/game/generated/animations.json', 'utf8'));
const cfgDoc = JSON.parse(readFileSync('production-archive/processing/animation_config.json', 'utf8'));

function interp(anchors, tick) {
  const pts = [...anchors].sort((a, b) => a[0] - b[0]);
  if (tick <= pts[0][0]) return pts[0][1];
  for (let i = 0; i < pts.length - 1; i++) {
    const [t0, v0] = pts[i];
    const [t1, v1] = pts[i + 1];
    if (tick <= t1) return v0 + ((tick - t0) / (t1 - t0)) * (v1 - v0);
  }
  return pts[pts.length - 1][1];
}

function frameMeta(fighter, key, stateTick) {
  const anim = manifest.fighters[fighter]?.animations?.[key];
  if (!anim) return { animation: key, stateTick, missing: true };
  const fr = [...anim.frames].reverse().find((f) => f.tick <= stateTick) ?? anim.frames[0];
  const cfg = cfgDoc.animations.find((a) => a.fighter === fighter && a.key === key);
  const clipSeconds = cfg?.anchors ? Math.round(interp(cfg.anchors, stateTick) * 1000) / 1000 : null;
  return {
    fighter,
    animation: key,
    stateTick,
    frame: fr.frame,
    frameTick: fr.tick,
    page: fr.page,
    atlas: `public/assets/fighters/${fr.page}.webp`,
    clip: cfg?.clip ?? null,
    clipSeconds,
    anchors: cfg?.anchors ?? null,
    sheet: `production-archive/reference-sheets/${fighter}/${key}.png`,
  };
}

const browser = await launchBrowser('chrome');
const { context, page } = await openGame(browser, {
  baseUrl: BASE_URL,
  width: 1280,
  height: 720,
  query: '?renderer=canvas',
  timeout: 60000,
});
const records = [];

async function holdSim() {
  await page.evaluate(() => window.__duel.hold(true));
}
async function releaseSim() {
  await page.evaluate(() => window.__duel.hold(false));
}
async function waitForScene(page) {
  await page.evaluate(() => new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(() => r(null)))));
}
async function advanceTo(expr, max = 800) {
  const info = await page.evaluate(
    ({ expr, max }) => {
      const d = window.__duel;
      const fn = new Function('s', 'd', `return (${expr});`);
      const record = (s) => {
        const p = s.view.player;
        const b = s.view.boss;
        const r = (x) => Math.round(x * 10) / 10;
        return {
          tick: s.view.tick,
          pstate: p.state,
          pTick: p.stateTick,
          paction: p.action,
          pdownedByThrow: p.downedByThrow === true,
          bstate: b.state,
          bTick: b.stateTick,
          ba: b.action,
          php: p.hp,
          bhp: b.hp,
          px: r(p.x),
          py: r(p.y),
          bx: r(b.x),
          by: r(b.y),
          combo: s.view.combo,
          bestCombo: s.view.bestCombo,
        };
      };
      let s = d.snapshot();
      for (let i = 0; i < max; i++) {
        if (fn(s, d)) return { ok: true, ...record(s) };
        d.stepTicks(1);
        s = d.snapshot();
      }
      if (fn(s, d)) return { ok: true, ...record(s) };
      return { ok: false, expr, ...record(s) };
    },
    { expr, max },
  );
  if (!info.ok) throw new Error(`advanceTo failed: ${JSON.stringify(info)}`);
  await waitForScene(page);
  return info;
}
async function stepOne() {
  await page.evaluate(() => window.__duel.stepTicks(1));
  await waitForScene(page);
}
async function captureAt(record, phase, expr, max = 800) {
  const info = await advanceTo(expr, max);
  const rel = `docs/screenshots/contact/${record.id}-${phase}-chrome-1280x720.jpg`;
  await page.screenshot({ path: path.resolve(rel), type: 'jpeg', quality: 88 });
  const frames = record.frames
    ? record.frames(info).map((f) => frameMeta(f.fighter, f.key, f.tick))
    : [frameMeta(record.fighter, record.key(info), record.tick(info))];
  record.steps.push({
    phase,
    shot: rel,
    frames,
    state: info,
  });
  return info;
}
function finish(record) {
  const pre = record.steps[0].state;
  const contact = record.steps.find((s) => s.phase === 'contact').state;
  const post = record.steps[record.steps.length - 1].state;
  const hpField = record.fighter === 'player' ? 'bhp' : 'php';
  record.check = {
    hpBefore: pre[hpField],
    hpAtContact: contact[hpField],
    hpAtPost: post[hpField],
    damageApplied: pre[hpField] - contact[hpField],
    once: pre[hpField] - contact[hpField] === record.damage && post[hpField] === contact[hpField],
  };
  records.push(record);
}

async function beginScene(opts) {
  await releaseSim();
  await freshDuel(page, opts);
  await holdSim();
}

try {
  await pressKey(page, 'Enter');
  await waitMode(page, 'fighting');
  await waitMs(page, 80);

  // ── Player attack chain 1–4 (real J presses; boss frozen) ─────────────
  await beginScene({ px: 500, py: 590, bx: 680, by: 590 });
  await tapJ(page); // queued while held; resolves after three stepped ticks
  const chainSpecs = [
    { key: 'attack1', damage: 6, pre: 18, contact: 20, post: 28 },
    { key: 'attack2', damage: 6, pre: 20, contact: 22, post: 30 },
    { key: 'attack3', damage: 8, pre: 22, contact: 25, post: 32 },
    { key: 'attack4', damage: 14, pre: 32, contact: 36, post: 44 },
  ];
  for (let ci = 0; ci < chainSpecs.length; ci++) {
    const spec = chainSpecs[ci];
    const pstate = `s.view.player.state === 'attack' && s.view.player.action === '${spec.key}'`;
    const rec = {
      id: `player-${spec.key}`,
      fighter: 'player',
      damage: spec.damage,
      note:
        spec.key === 'attack4'
          ? 'Chain at dx=180 for hits 1–3; boss moved to dx=202 during attack3 chain window for clearer attack4 contact framing (inside 204 px reach).'
          : 'Real J chain at dx=180; boss AI frozen.',
      key: (info) => info.paction,
      tick: (info) => info.pTick,
      steps: [],
    };
    await captureAt(rec, 'pre', `${pstate} && s.view.player.stateTick >= ${spec.pre}`);
    await captureAt(rec, 'contact', `${pstate} && s.view.player.stateTick >= ${spec.contact}`);
    await captureAt(rec, 'post', `${pstate} && s.view.player.stateTick >= ${spec.post}`);
    finish(rec);
    if (ci + 1 < chainSpecs.length) {
      if (chainSpecs[ci + 1].key === 'attack4') {
        await advanceTo("s.view.player.state === 'attack' && s.view.player.action === 'attack3' && s.view.player.stateTick >= 33");
        await page.evaluate(() => {
          const sim = window.__duel.sim;
          sim.boss.x = Math.min(1160, sim.player.x + 202);
          sim.boss.y = sim.player.y;
        });
      }
      await tapJ(page);
    }
  }

  // ── Jump kick (K then J) ──────────────────────────────────────────────
  {
    await beginScene({ px: 500, py: 590, bx: 600, by: 590 });
    await pressKey(page, 'KeyK');
    await advanceTo("s.view.player.state === 'jump'");
    await tapJ(page);
    const rec = {
      id: 'player-jumpKick',
      fighter: 'player',
      damage: 12,
      note: 'Stationary jump kick at dx=100; boss AI frozen.',
      key: (i) => i.paction,
      tick: (i) => i.pTick,
      steps: [],
    };
    await captureAt(rec, 'pre', "s.view.player.state === 'jumpKick' && s.view.player.stateTick >= 4");
    await captureAt(rec, 'contact', "s.view.player.state === 'jumpKick' && s.view.player.stateTick >= 8");
    await captureAt(rec, 'post', "s.view.player.state === 'jumpKick' && s.view.player.stateTick >= 16");
    finish(rec);
  }

  // ── Dragon Burst (J+K chord) ──────────────────────────────────────────
  {
    await beginScene({ px: 500, py: 590, bx: 664, by: 590 });
    await page.keyboard.down('KeyJ');
    await page.keyboard.down('KeyK');
    await page.keyboard.up('KeyJ');
    await page.keyboard.up('KeyK');
    const rec = {
      id: 'player-burst',
      fighter: 'player',
      damage: 20,
      note: 'J+K chord at dx=164 (boundary of the 360° ellipse); also costs Guan Yu 5 HP once.',
      key: (i) => i.paction,
      tick: (i) => i.pTick,
      steps: [],
    };
    await captureAt(rec, 'pre', "s.view.player.state === 'burst' && s.view.player.stateTick >= 14");
    await captureAt(rec, 'contact', "s.view.player.state === 'burst' && s.view.player.stateTick >= 18");
    await captureAt(rec, 'post', "s.view.player.state === 'burst' && s.view.player.stateTick >= 26");
    finish(rec);
  }

  // ── Shoulder Rush (double-tap D, J while dash is active) ──────────────
  {
    await beginScene({ px: 520, py: 590, bx: 660, by: 590 });
    await pressKey(page, 'KeyD');
    await stepOne();
    await pressKey(page, 'KeyD');
    await advanceTo("s.view.player.state === 'dash'");
    await pressKey(page, 'KeyJ');
    const rec = {
      id: 'player-rush',
      fighter: 'player',
      damage: 10,
      note: 'Double-tap D then J during the dash (real key events, stepped tick by tick); boss AI frozen.',
      key: (i) => i.paction,
      tick: (i) => i.pTick,
      steps: [],
    };
    await captureAt(rec, 'pre', "s.view.player.state === 'rush' && s.view.player.stateTick >= 3");
    await captureAt(rec, 'contact', "s.view.player.state === 'rush' && s.view.boss.hp <= 590");
    await captureAt(rec, 'post', "s.view.player.state === 'rush' && s.view.player.stateTick >= 16");
    finish(rec);
  }

  // ── Boss Broad Swing hit (−14 at tick 40) ─────────────────────────────
  {
    await beginScene({ px: 620, py: 590, bx: 820, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('broadSwing'));
    const rec = {
      id: 'boss-broadSwing',
      fighter: 'boss',
      damage: 14,
      note: 'Guan Yu stands inside the reachable zone (dx=200); rig-fallback fangtian halberd; boss AI frozen, move forced in place.',
      key: (i) => i.bstate,
      tick: (i) => i.bTick,
      steps: [],
    };
    await captureAt(rec, 'pre', "s.view.boss.state === 'broadSwing' && s.view.boss.stateTick >= 34");
    await captureAt(rec, 'contact', "s.view.boss.state === 'broadSwing' && s.view.boss.stateTick >= 40");
    await captureAt(rec, 'post', "s.view.boss.state === 'broadSwing' && s.view.boss.stateTick >= 46");
    finish(rec);
  }

  // ── Boss Spin hit (−14 at first active tick) ──────────────────────────
  {
    await beginScene({ px: 620, py: 590, bx: 760, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('spin'));
    const rec = {
      id: 'boss-spin',
      fighter: 'boss',
      damage: 14,
      note: 'Inside the 360° ellipse at dx=140; boss AI frozen, move forced in place.',
      key: (i) => i.bstate,
      tick: (i) => i.bTick,
      steps: [],
    };
    await captureAt(rec, 'pre', "s.view.boss.state === 'spinWindup' && s.view.boss.stateTick >= 30");
    await captureAt(rec, 'contact', "s.view.player.hp === 86");
    await captureAt(rec, 'post', "s.view.boss.state === 'spin' && s.view.boss.stateTick >= 12");
    finish(rec);
  }

  // ── Boss Rolling Rush hit (−13) ───────────────────────────────────────
  {
    await beginScene({ px: 350, py: 590, bx: 800, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('rush'));
    const rec = {
      id: 'boss-rush',
      fighter: 'boss',
      damage: 13,
      note: 'Guan Yu in the locked lane at dx=450; boss AI frozen, move forced in place; contact is the exact collision tick.',
      key: (i) => i.bstate,
      tick: (i) => i.bTick,
      steps: [],
    };
    await captureAt(rec, 'pre', "s.view.boss.state === 'rushWindup' && s.view.boss.stateTick >= 30");
    await captureAt(rec, 'contact', "s.view.player.hp === 87");
    await captureAt(rec, 'post', "s.view.boss.state === 'rushRecover' || s.view.boss.state === 'idle' || s.view.boss.state === 'walk'");
    finish(rec);
  }

  // ── Boss Grab → Hold → Throw → landing (−15 once at landing) ─────────
  {
    await beginScene({ px: 600, py: 590, bx: 700, by: 590 });
    await page.evaluate(() => window.__duel.forceBossMove('grab'));
    const rec = {
      id: 'boss-grabThrow',
      fighter: 'boss',
      damage: 15,
      note: 'Pre is the arm-extended lb-grab-hold-a3 hold (boss) with Guan Yu seized (player). Contact is the throw landing (the only damage tick): DuelScene displays the player downedThrow clip (gy-downedThrow; the gy-knockdown clip is only for non-throw knockdowns) alongside the boss throw frame (throw_018 at stateTick 36). Post is getup. Centered at dx=100; boss AI frozen, move forced in place.',
      frames: (info) => {
        if (info.pstate === 'grabbed') {
          return [
            { fighter: 'boss', key: info.bstate, tick: info.bTick },
            { fighter: 'player', key: info.paction, tick: info.pTick },
          ];
        }
        if (info.pstate === 'knockdown') {
          return [
            { fighter: 'player', key: 'downedThrow', tick: info.pTick },
            { fighter: 'boss', key: info.bstate, tick: info.bTick },
          ];
        }
        return [
          { fighter: 'player', key: info.paction, tick: info.pTick },
          { fighter: 'boss', key: info.bstate, tick: info.bTick },
        ];
      },
      steps: [],
    };
    await captureAt(rec, 'pre', "s.view.boss.state === 'grabHold' && s.view.boss.stateTick >= 8");
    await captureAt(rec, 'contact', "s.view.player.hp === 85 && s.view.player.state === 'knockdown' && s.view.player.downedByThrow === true");
    await captureAt(rec, 'post', "s.view.player.state === 'idle' && s.view.player.downedByThrow === false");
    finish(rec);
  }
} finally {
  await releaseSim().catch(() => {});
  await context.close();
  await browser.close();
}

const report = {
  generatedAt: new Date().toISOString(),
  viewport: '1280x720',
  browser: 'Chrome (canvas)',
  method:
    'The verification-only __duel.hold(true) holds the frame clock and __duel.stepTicks(1) advances exactly one normal fixed simulation step at a time (input/controller, damage, events, audio, HUD); the page is given two animation frames to draw before each screenshot. Inputs are real Playwright key events sent while held; forced boss moves/positions are stated per action. Every screenshot is the actual rendered page. HP is snapshotted at pre/contact/post; once = expected damage at contact and unchanged at post.',
  actions: records,
};
writeFileSync('docs/contact-traces.json', JSON.stringify(report, null, 1));
{
  const lines = [];
  lines.push('# Contact traces — every damaging window');
  lines.push('');
  lines.push(`Captured ${report.generatedAt} at 1280×720 in Chrome (canvas build, served from the production bundle).`);
  lines.push('');
  lines.push(report.method);
  lines.push('');
  lines.push('Each clip → frame mapping lists the manifest frame shown at the captured state tick, its atlas page and the clip/anchor position (`production-archive/processing/animation_config.json`); the reference sheet with the same frame is linked. `once` is measured from the HP snapshots: the expected damage at contact and no further change by the post frame.');
  lines.push('');
  lines.push('| action | damage | contact tick (state / game) | HP before → contact → post | once | contact frame (atlas page, clip s) |');
  lines.push('| --- | ---: | --- | --- | --- | --- |');
  for (const r of records) {
    const c = r.steps.find((s) => s.phase === 'contact');
    const tickField = r.fighter === 'player' ? 'pTick' : 'bTick';
    const fm = c && c.frames && c.frames.length
      ? c.frames.map((f) => (f.missing ? 'n/a' : `${f.frame} (${f.page}, ${f.clipSeconds}s)`)).join(' + ')
      : 'n/a';
    lines.push(`| ${r.id} · ${c ? c.state.paction || c.state.bstate : ''} | ${r.damage} | ${c ? c.state[tickField] : '?'} / ${c ? c.state.tick : '?'} | ${r.check ? `${r.check.hpBefore} → ${r.check.hpAtContact} → ${r.check.hpAtPost}` : 'n/a'} | ${r.check && r.check.once ? 'yes' : 'NO'} | ${fm} |`);
  }
  lines.push('');
  for (const r of records) {
    lines.push(`## ${r.id}`);
    lines.push('');
    lines.push(r.note);
    if (r.check) lines.push(`\nHP before → contact → post: **${r.check.hpBefore} → ${r.check.hpAtContact} → ${r.check.hpAtPost}** (expected ${r.damage}, once = ${r.check.once ? 'yes' : 'NO'}).`);
    lines.push('');
    lines.push('| phase | shot | game tick | player (state/stateTick/action, HP, x,y) | boss (state/stateTick/action, HP, x,y) | manifest frame | clip / atlas / sheet |');
    lines.push('| --- | --- | ---: | --- | --- | --- | --- |');
    for (const s of r.steps) {
      const st = s.state;
      const frames = s.frames ?? [];
      const frameText = frames.length
        ? frames.map((f) => (f.missing ? `${f.animation}: n/a` : `${f.fighter}:${f.frame} @ frame tick ${f.frameTick}`)).join('<br>')
        : 'n/a';
      const linkText = frames.length
        ? frames.map((f) => (f.missing ? '' : `${f.fighter}:${f.clip ?? '?'} · ${f.clipSeconds ?? '?'}s · ${f.atlas} · sheet ${f.sheet}`)).filter(Boolean).join('<br>')
        : '';
      const href = s.shot.replace(/^docs\//, '');
      lines.push(`| ${s.phase} | [${s.shot.split('/').pop()}](${href}) | ${st.tick} | ${st.pstate}/${st.pTick}/${st.paction}, HP ${st.php}, (${st.px},${st.py}) | ${st.bstate}/${st.bTick}/${st.ba}, HP ${st.bhp}, (${st.bx},${st.by}) | ${frameText} | ${linkText} |`);
    }
    lines.push('');
  }
  writeFileSync('docs/CONTACT_TRACES.md', lines.join('\n') + '\n');
}
const bad = records.filter((r) => !r.check || !r.check.once);
console.log(JSON.stringify({ actions: records.length, badChecks: bad.map((r) => ({ id: r.id, check: r.check })), summary: records.map((r) => ({ id: r.id, check: r.check, contact: r.steps.find((s) => s.phase === 'contact')?.state })) }, null, 2));
if (bad.length) process.exitCode = 2;
