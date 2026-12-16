// Browser-side "practiced player" policy for the real-key full playthrough.
// It mirrors tests/practiceBot.ts and only reads the public snapshot view
// (positions, states, telegraphs), never RNG state or hidden cooldowns.

const ARENA = { depthMin: 498, depthMax: 650 };
const BOSS = {
  broadSwing: { depth: 46, range: 206, activeEnd: 44 },
  rush: { depth: 40, maxTravel: 392, hitReachBack: 18, hitReachFront: 96 },
  grab: { depth: 34, range: 128 },
  spin: { radiusX: 160, radiusY: 40, activeEnd: 6 },
};

export function escapeTargetY(laneY, needed, playerY) {
  const options = [];
  for (const side of [-1, 1]) {
    const target = laneY + side * needed;
    if (target >= ARENA.depthMin && target <= ARENA.depthMax) {
      options.push({ side, target, move: Math.abs(target - playerY) });
    }
  }
  if (options.length === 0) {
    return laneY <= (ARENA.depthMin + ARENA.depthMax) / 2 ? ARENA.depthMax : ARENA.depthMin;
  }
  const currentSide = playerY >= laneY ? 1 : -1;
  const sameSide = options.find((o) => o.side === currentSide);
  if (sameSide) return sameSide.target;
  options.sort((a, b) => a.move - b.move);
  return options[0].target;
}

function activeThreat(view) {
  const p = view.player;
  const b = view.boss;
  const tv = b.telegraph;
  const ady = Math.abs(p.y - b.y);
  if (tv) {
    if (tv.kind === 'broadSwing') {
      const forward = (p.x - b.x) * tv.facing;
      const needed = BOSS.broadSwing.depth + 16;
      if (ady < needed && forward >= -30 && forward <= BOSS.broadSwing.range + 60) {
        return { laneY: tv.y, needed };
      }
    } else if (tv.kind === 'rush') {
      const forward = (p.x - b.x) * tv.facing;
      const needed = BOSS.rush.depth + 16;
      if (ady < needed && forward >= -50 && forward <= (tv.rushTravel ?? BOSS.rush.maxTravel) + 80) {
        return { laneY: b.y, needed };
      }
    } else if (tv.kind === 'grab') {
      const forward = (p.x - b.x) * tv.facing;
      const needed = BOSS.grab.depth + 14;
      if (ady < needed && forward >= -24 && forward <= BOSS.grab.range + 24) {
        return { laneY: tv.y, needed };
      }
    } else if (tv.kind === 'spin') {
      const needed = BOSS.spin.radiusY + 18;
      if (ady < needed && Math.abs(p.x - tv.x) <= BOSS.spin.radiusX + 26) {
        return { laneY: tv.y, needed };
      }
    }
    return null;
  }
  if (b.state === 'spin' && b.stateTick < BOSS.spin.activeEnd) {
    const dx = Math.abs(p.x - b.x);
    const needed = BOSS.spin.radiusY + 18;
    if (Math.abs(p.y - b.y) < needed && dx <= BOSS.spin.radiusX + 26) {
      return { laneY: b.y, needed };
    }
  }
  if (b.state === 'rushCharge') {
    const dir = b.rushDir ?? b.facing;
    const laneY = b.rushLaneY ?? b.y;
    const rel = (p.x - b.x) * dir;
    const needed = BOSS.rush.depth + 16;
    if (Math.abs(p.y - laneY) < needed && rel >= -50 && rel <= BOSS.rush.maxTravel + 80) {
      return { laneY, needed };
    }
  }
  if (b.state === 'broadSwing' && b.stateTick < BOSS.broadSwing.activeEnd) {
    const forward = (p.x - b.x) * b.facing;
    const needed = BOSS.broadSwing.depth + 16;
    if (ady < needed && forward >= -30 && forward <= BOSS.broadSwing.range + 60) {
      return { laneY: b.y, needed };
    }
  }
  return null;
}

function isPunishable(b) {
  switch (b.state) {
    case 'broadSwing':
      return b.stateTick >= BOSS.broadSwing.activeEnd;
    case 'spin':
      return b.stateTick >= BOSS.spin.activeEnd;
    case 'rushRecover':
    case 'grabRecover':
    case 'phaseShift':
      return true;
    default:
      return false;
  }
}

function approach(cmd, p, b, faceDir, dist, dy, ady, desired) {
  if (p.facing !== faceDir) {
    cmd.moveX = faceDir;
    if (ady > 8) cmd.moveY = dy > 0 ? 1 : -1;
    return;
  }
  if (dist > desired + 6) {
    const stepPx = 218 / 60;
    if (dist - stepPx > desired - 14) cmd.moveX = faceDir;
  }
  if (ady > 8) cmd.moveY = dy > 0 ? 1 : -1;
}

/** Returns {moveX, moveY, attack, jump, burst, dashDir} for the current view. */
export function browserBotCommand(view) {
  const cmd = { moveX: 0, moveY: 0, attack: false, jump: false, burst: false, rush: false, dashDir: 0 };
  if (view.result) return cmd;
  const p = view.player;
  const b = view.boss;
  const dx = b.x - p.x;
  const dy = b.y - p.y;
  const dist = Math.abs(dx);
  const ady = Math.abs(dy);
  const faceDir = dx >= 0 ? 1 : -1;

  if (p.state === 'attack') {
    if (p.action !== 'attack4' && b.state !== 'guard') cmd.attack = true;
    return cmd;
  }
  if (p.state !== 'idle' && p.state !== 'walk') return cmd;

  const threat = activeThreat(view);
  if (threat) {
    const target = escapeTargetY(threat.laneY, threat.needed, p.y);
    if (Math.abs(target - p.y) > 2) {
      cmd.moveY = target > p.y ? 1 : -1;
      return cmd;
    }
    if (ady > 8) cmd.moveY = dy > 0 ? 1 : -1;
    return cmd;
  }

  if (isPunishable(b)) {
    if (dist <= 168 && ady <= 32 && p.facing === faceDir) {
      cmd.attack = true;
      return cmd;
    }
    approach(cmd, p, b, faceDir, dist, dy, ady, 150);
    return cmd;
  }

  if (p.facing !== faceDir) {
    cmd.moveX = faceDir;
    if (ady > 8) cmd.moveY = dy > 0 ? 1 : -1;
    return cmd;
  }
  if (ady > 8) cmd.moveY = dy > 0 ? 1 : -1;
  if (b.invulnerable && dist > 165) cmd.moveX = faceDir;
  return cmd;
}

/**
 * Drives the browser bot with real Playwright keyboard events until the duel
 * ends or the deadline passes. Calls hooks.onSnapshot(view, meta) periodically
 * so the scenario can capture screenshots and phase/move coverage.
 */
export async function playWithKeyboard(page, opts = {}) {
  const {
    deadlineMs = 260_000,
    onSnapshot = null,
    pollMs = 22,
    tapEveryTicks = 4,
  } = opts;
  const held = new Set();
  let lastTapTick = -999;
  let iterations = 0;
  const start = Date.now();
  let snap = await page.evaluate(() => window.__duel.snapshot());
  const phasesSeen = new Set([snap.view.phase]);
  const movesSeen = new Set();
  const warningsSeen = new Set();
  const statesSeen = new Set();
  let sawResult = false;
  let resultMode = false;

  const setHeld = async (wanted) => {
    for (const key of Array.from(held)) {
      if (!wanted.has(key)) {
        await page.keyboard.up(key);
        held.delete(key);
      }
    }
    for (const key of wanted) {
      if (!held.has(key)) {
        await page.keyboard.down(key);
        held.add(key);
      }
    }
  };

  while (Date.now() - start < deadlineMs) {
    iterations++;
    snap = await page.evaluate(() => window.__duel.snapshot());
    const view = snap.view;
    phasesSeen.add(view.phase);
    if (view.boss.telegraph) {
      warningsSeen.add(view.boss.telegraph.kind);
      if (view.boss.telegraph.kind !== 'guard') movesSeen.add(view.boss.telegraph.kind);
    }
    if (snap.mode === 'paused') {
      // Should not happen in a full playthrough (no blur), but recover explicitly.
      await page.keyboard.press('Enter');
      await page.waitForTimeout(60);
      continue;
    }
    if (snap.mode === 'result') {
      resultMode = true;
      break;
    }
    if (view.result) {
      sawResult = true;
      await setHeld(new Set());
      if (onSnapshot) await onSnapshot(view, { snap, phasesSeen, movesSeen, warningsSeen, iterations, sawResult });
      await page.waitForTimeout(40);
      continue;
    }
    const cmd = browserBotCommand(view);
    const wantedKeys = new Set();
    if (cmd.moveX < 0) wantedKeys.add('KeyA');
    if (cmd.moveX > 0) wantedKeys.add('KeyD');
    if (cmd.moveY < 0) wantedKeys.add('KeyW');
    if (cmd.moveY > 0) wantedKeys.add('KeyS');
    await setHeld(wantedKeys);

    if (cmd.attack && view.tick - lastTapTick >= tapEveryTicks) {
      lastTapTick = view.tick;
      await page.keyboard.down('KeyJ');
      await page.waitForTimeout(6);
      await page.keyboard.up('KeyJ');
    }
    if (onSnapshot) {
      const custom = await onSnapshot(view, { snap, phasesSeen, movesSeen, warningsSeen, iterations, sawResult });
      if (custom === 'stop') break;
    }
    await page.waitForTimeout(pollMs);
  }
  await setHeld(new Set());
  snap = await page.evaluate(() => window.__duel.snapshot());
  return {
    snap,
    phasesSeen: [...phasesSeen],
    movesSeen: [...movesSeen],
    warningsSeen: [...warningsSeen],
    statesSeen: [...statesSeen],
    iterations,
    reachedResultOverlay: resultMode,
    sawResult,
    wallSeconds: (Date.now() - start) / 1000,
  };
}
