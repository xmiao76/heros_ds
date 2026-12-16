import { ARENA, BOSS, PLAYER } from '../src/game/constants';
import type { BossFighter, DuelSimulation } from '../src/game/sim/DuelSimulation';
import type { PlayerCommand } from '../src/game/sim/types';

/**
 * A "practiced player" policy used only by balance tests. It uses the same
 * visible cues a human gets: positions, boss state, telegraphs and recoveries.
 * It never reads RNG state or hidden cooldowns.
 *
 * Strategy: keep cool, sidestep every telegraphed move in depth, then punish
 * the recovery window with a full four-hit chain. While Lü Bu is idle or
 * guarding it holds its ground and waits for the next commitment.
 */
export function practiceBotCommand(sim: DuelSimulation): PlayerCommand {
  const out: PlayerCommand = { moveX: 0, moveY: 0, attack: false, jump: false, burst: false, rush: false, dashDir: 0 };
  const p = sim.player;
  const b = sim.boss;
  if (sim.result) return out;

  const dx = b.x - p.x;
  const dy = b.y - p.y;
  const dist = Math.abs(dx);
  const ady = Math.abs(dy);
  const faceDir: 1 | -1 = dx >= 0 ? 1 : -1;
  const tv = sim.telegraphView();

  // Committed actions: only decide whether to queue the next confirmed link.
  if (p.state === 'attack') {
    if (p.chainConfirmed && p.attackIndex < 3) {
      out.attack = true;
    }
    return out;
  }
  if (p.state !== 'idle' && p.state !== 'walk') {
    return out;
  }

  // 1. Threat response. Move in depth to a lane outside the danger shape.
  const threat = activeThreat(sim, tv, faceDir);
  if (threat) {
    const target = escapeTargetY(threat.laneY, threat.needed, p.y);
    if (Math.abs(target - p.y) > 2) {
      out.moveY = target > p.y ? 1 : -1;
      return out;
    }
    // Already safely out of the shape; keep holding (do not walk back in).
    if (ady > 8) out.moveY = dy > 0 ? 1 : -1;
    return out;
  }

  // 2. Punish recovery windows (and the phase-shift stance) with the chain.
  if (isPunishable(b)) {
    if (dist <= 168 && ady <= 32 && p.facing === faceDir) {
      out.attack = true;
      return out;
    }
    approach(out, p.facing, faceDir, dist, dy, ady, 150, p, b);
    return out;
  }

  // 3. Everything else: hold a poised position, face Lü Bu, and wait.
  if (p.facing !== faceDir) {
    out.moveX = faceDir;
    if (ady > 8) out.moveY = dy > 0 ? 1 : -1;
    return out;
  }
  if (ady > 8) out.moveY = dy > 0 ? 1 : -1;
  // While Lü Bu is on the ground, drift toward a good striking distance so
  // the bot is ready for the moment he stands up. No attacks into invulnerability.
  if (b.invulnTicks > 0 && dist > 165) {
    out.moveX = faceDir;
  }
  return out;
}

interface Threat {
  laneY: number;
  needed: number;
}

function activeThreat(
  sim: DuelSimulation,
  tv: ReturnType<DuelSimulation['telegraphView']>,
  _faceDir: 1 | -1,
): Threat | null {
  const p = sim.player;
  const b = sim.boss;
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
  // Active frames that no longer carry a telegraph.
  if (b.state === 'spin' && b.stateTick < BOSS.spin.activeEnd) {
    const dx = Math.abs(p.x - b.x);
    const needed = BOSS.spin.radiusY + 18;
    if (Math.abs(p.y - b.y) < needed && dx <= BOSS.spin.radiusX + 26) {
      return { laneY: b.y, needed };
    }
  }
  if (b.state === 'rushCharge') {
    const rel = (p.x - b.x) * b.rushDir;
    const needed = BOSS.rush.depth + 16;
    if (ady < needed && rel >= -50 && rel <= BOSS.rush.maxTravel + 80) {
      return { laneY: b.rushLaneY, needed };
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

function isPunishable(b: BossFighter): boolean {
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

function approach(
  out: PlayerCommand,
  facing: number,
  faceDir: 1 | -1,
  dist: number,
  dy: number,
  ady: number,
  desired: number,
  _p: { x: number; y: number },
  _b: { x: number; y: number },
): void {
  if (facing !== faceDir) {
    out.moveX = faceDir;
    if (ady > 8) out.moveY = dy > 0 ? 1 : -1;
    return;
  }
  if (dist > desired + 6) {
    const stepPx = PLAYER.walkSpeedX / 60;
    if (dist - stepPx > desired - 14) out.moveX = faceDir;
  }
  if (ady > 8) out.moveY = dy > 0 ? 1 : -1;
}

export function escapeTargetY(laneY: number, needed: number, playerY: number): number {
  const options: Array<{ side: number; target: number; move: number }> = [];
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
