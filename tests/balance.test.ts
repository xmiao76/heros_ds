import { describe, expect, it } from 'vitest';
import { ARENA, LUBU_MAX_HP } from '../src/game/constants';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import { GUANYU_ATTACKS } from '../src/game/sim/moves';
import { EMPTY_KEYS, PlayerController, type KeySample } from '../src/game/sim/PlayerController';

type Mode = 'wait' | 'punish';
type BotKeys = KeySample & { attack?: boolean };

/**
 * A scripted "practiced player": reads only visible duel state and plays
 * through the same PlayerController key sampling as a human.  It baits Lü Bu's
 * moves at mid range, sidesteps them in depth, then punishes the recovery with
 * the four-hit chain, backing off during knockdown wake-up protection.
 */
class PracticedPlayer {
  keys: KeySample = { ...EMPTY_KEYS };
  private ctrl = new PlayerController();
  private jHold = 0;
  private mode: Mode = 'wait';
  private prevLbState = 'idle';
  private lbFreeAt = 0;
  private hitsTaken: string[] = [];

  private earliestHit(phase: number): number {
    // fastest hit Lü Bu can land once he is free to choose a move: spin 34, grab 36, rush/broad 41
    return phase === 3 ? 34 : phase === 2 ? 36 : 41;
  }

  private gapMin(phase: number): number {
    return phase === 1 ? 54 : phase === 2 ? 42 : 24;
  }

  /** Conservative tick at which Lü Bu can next choose an action. */
  private updateFreeAt(sim: DuelSimulation): void {
    const b = sim.lb;
    const now = sim.now;
    if (b.state === 'attack' && b.move) {
      let end = -1;
      if (b.move === 'broadSwing') end = 84;
      else if (b.move === 'rollingRush' && b.rushRecoverStart !== 0) end = b.rushRecoverStart + 46;
      else if (b.move === 'grab' && !b.grabConnected && b.moveTicks >= 36) end = 70;
      else if (b.move === 'spinningBreakaway' && b.moveTicks >= 54) end = 110;
      if (end > 0) this.lbFreeAt = now + (end - b.moveTicks) + this.gapMin(b.phase);
    } else if (b.state === 'guard') {
      this.lbFreeAt = now + (62 - b.ticks) + this.gapMin(b.phase);
    } else if (b.state === 'phaseShift') {
      this.lbFreeAt = now + (30 - b.ticks) + this.gapMin(b.phase);
    } else if (b.state === 'hit') {
      // after hit-stun ends Lü Bu waits LB_AFTER_HIT_GAP (14) ticks before choosing
      this.lbFreeAt = Math.max(this.lbFreeAt, now + (b.hitstunTotal - b.ticks) + 14);
    } else if ((b.state === 'idle' || b.state === 'walk') && this.prevLbState === 'hit') {
      this.lbFreeAt = now + 14;
    }
  }

  private deadline(sim: DuelSimulation): number {
    // Lü Bu's earliest possible hit after he becomes free, minus the ticks Guan Yu
    // needs afterwards to walk clear of its depth tolerance (~26 ticks for 62px).
    const DODGE_NEEDED = 26;
    return this.lbFreeAt + this.earliestHit(sim.lb.phase) - 2 - DODGE_NEEDED;
  }

  /** Only queue the next chain hit if the current attack will be over before Lü Bu's next hit can land. */
  private chainSafe(sim: DuelSimulation): boolean {
    const g = sim.gy;
    const s = g.attackStep as 1 | 2 | 3 | 4;
    if (s >= 4) return false;
    const cur = GUANYU_ATTACKS[s];
    const nxt = GUANYU_ATTACKS[(s + 1) as 1 | 2 | 3 | 4];
    return sim.now + (cur.ticks - g.ticks) + nxt.ticks + 2 < this.deadline(sim);
  }

  private startSafe(sim: DuelSimulation): boolean {
    return sim.now + 2 + GUANYU_ATTACKS[1].ticks + 2 < this.deadline(sim);
  }

  decide(sim: DuelSimulation): KeySample {
    const g = sim.gy;
    const b = sim.lb;
    const k: BotKeys = { ...EMPTY_KEYS };
    const dx = b.x - g.x;
    const adx = Math.abs(dx);
    const dy = b.y - g.y;
    const ady = Math.abs(dy);
    const lastLbState = this.prevLbState;

    // ---- classify Lü Bu's move ----
    let threat: 'broad' | 'rush' | 'grab' | 'spin' | null = null;
    let recovery = false;
    if (b.state === 'attack' && b.move) {
      const t = b.moveTicks;
      if (b.move === 'broadSwing') {
        if (t < 42) threat = 'broad'; else recovery = true;
      } else if (b.move === 'rollingRush') {
        if (t < 40) threat = 'rush';
        else if (b.rushRecoverStart === 0 || t < b.rushRecoverStart) threat = 'rush';
        else recovery = true;
      } else if (b.move === 'grab') {
        if (t < 36) threat = 'grab';
        else if (!b.grabConnected) recovery = true;
      } else if (b.move === 'spinningBreakaway') {
        if (t < 34) threat = 'spin';
        else if (t >= 54) recovery = true;
      }
    }

    // ---- mode transitions ----
    if (threat) this.mode = 'wait';
    else if (recovery) this.mode = 'punish';
    else if (b.state === 'down' || b.state === 'getup') this.mode = 'wait';
    else if (b.state === 'guard') this.mode = 'wait';
    else if (b.state === 'idle' || b.state === 'walk') {
      // a guard that just ended opens a punish window
      if (lastLbState === 'guard') this.mode = 'punish';
    }
    if (b.state === 'launched') this.mode = 'punish';
    this.updateFreeAt(sim);
    this.prevLbState = b.state;

    // ---- stunned / airborne / grabbed: no inputs ----
    if (['hit', 'launched', 'down', 'getup', 'grabbed', 'thrown', 'burst', 'jump', 'jumpKick', 'land', 'rush', 'dash'].includes(g.state)) {
      return this.commit(k);
    }

    // ---- dodge active threats in depth ----
    if (threat) {
      const safe = threat === 'broad' ? 56 : threat === 'rush' ? 50 : threat === 'grab' ? 52 : 74;
      let dirY = Math.sign(g.y - b.y);
      if (dirY === 0) dirY = (ARENA.depthMax - b.y) >= (b.y - ARENA.depthMin) ? 1 : -1;
      const wantY = Math.max(ARENA.depthMin, Math.min(ARENA.depthMax, b.y + dirY * (safe + 14)));
      if (Math.abs(g.y - b.y) < safe + 6 && Math.abs(g.y - wantY) > 2) {
        if (wantY > g.y) k.down = true; else k.up = true;
      }
      const depthRoom = dirY > 0 ? ARENA.depthMax - b.y : b.y - ARENA.depthMin;
      if ((threat === 'spin' || threat === 'rush' || threat === 'broad') && depthRoom < safe + 6) {
        const awayX = g.x >= b.x ? 1 : -1;
        if (awayX > 0) k.right = true; else k.left = true;
      }
      return this.commit(k);
    }

    // ---- guard: wait just outside, step in as it lowers ----
    if (b.state === 'guard') {
      const side = g.x <= b.x ? 1 : -1;
      const holdX = b.x - side * (b.ticks >= 48 ? 112 : 172);
      if (g.x < holdX - 6) k.right = true; else if (g.x > holdX + 6) k.left = true;
      if (g.y < b.y - 4) k.down = true; else if (g.y > b.y + 4) k.up = true;
      return this.commit(k);
    }

    // ---- mid-chain: keep facing and queue follow-ups only while it stays safe ----
    if (g.state === 'attack') {
      if (g.attackStep < 4 && !g.queuedChain && g.ticks >= 4 && this.chainSafe(sim)) k.attack = true;
      return this.commit(k);
    }

    // ---- movement target ----
    let mode = this.mode;
    if (mode === 'punish' && (b.state === 'idle' || b.state === 'walk') && (!this.startSafe(sim) || this.lbFreeAt - sim.now < 46)) {
      mode = 'wait'; // the opening is already closing; reset to baiting distance
      this.mode = 'wait';
    }
    const side = g.x <= b.x ? 1 : -1;
    let targetX: number;
    if (mode === 'punish') {
      targetX = b.x - side * 106;
    } else {
      // bait distance: stay ~185px away, but never kite away from an approaching Lü Bu
      targetX = b.x - side * 188;
      if (adx <= 196) targetX = g.x; // stand ground
    }
    targetX = Math.max(ARENA.xMin, Math.min(ARENA.xMax, targetX));
    if (g.x < targetX - 6) k.right = true; else if (g.x > targetX + 6) k.left = true;
    if (g.y < b.y - 4) k.down = true; else if (g.y > b.y + 4) k.up = true;

    // ---- attack decision ----
    const lbAttackable = (b.state === 'attack' && recovery) || b.state === 'phaseShift';
    const lbNeutral = b.state === 'idle' || b.state === 'walk';
    const protectedNow = sim.now < b.wakeupUntil || b.state === 'launched' || b.state === 'down' || b.state === 'getup';
    const canStart = (lbAttackable || (lbNeutral && mode === 'punish')) && !protectedNow && this.startSafe(sim);
    if (canStart && adx <= 126 && ady <= 24) k.attack = true;
    return this.commit(k);
  }

  private commit(k: BotKeys): KeySample {
    if (this.jHold > 0) {
      k.j = false;
      this.jHold--;
    } else if (k.attack) {
      k.j = true;
      this.jHold = 1;
    }
    const out: KeySample = { left: k.left, right: k.right, up: k.up, down: k.down, j: k.j, k: k.k };
    this.keys = out;
    return out;
  }

  step(sim: DuelSimulation): void {
    const ev = sim.tick(this.ctrl.tick(this.keys));
    for (const e of ev) {
      if (!e.blocked && (e.type === 'hit' || e.type === 'throwLand') && (e.target === 'guanYu' || e.fighter === 'luBu')) {
        this.hitsTaken.push(`${e.type}:${e.move ?? ''}@${(sim.elapsedTicks / 60).toFixed(1)}`);
      }
    }
  }

  get taken(): string[] {
    return this.hitsTaken;
  }
}

function runOne(seed: number, maxSeconds = 420) {
  const sim = new DuelSimulation(seed);
  sim.reset('fighting', seed);
  const bot = new PracticedPlayer();
  let phases = 1;
  const moveCounts: Record<string, number> = {};
  let prevKey = '';
  while (sim.phase === 'fighting' && sim.elapsedTicks < maxSeconds * 60) {
    bot.decide(sim);
    bot.step(sim);
    if (sim.lb.phase > phases) phases = sim.lb.phase;
    const key = `${sim.lb.move ?? ''}:${sim.lb.state}`;
    if (key !== prevKey) {
      if (sim.lb.state === 'attack' && sim.lb.move && sim.lb.moveTicks <= 1) {
        moveCounts[sim.lb.move] = (moveCounts[sim.lb.move] ?? 0) + 1;
      }
      prevKey = key;
    }
  }
  return {
    winner: sim.winner ?? 'timeout', seconds: sim.elapsedTicks / 60, gyHp: sim.gy.hp, lbHp: sim.lb.hp,
    bestCombo: sim.bestCombo, phases, taken: bot.taken.length, moves: moveCounts,
  };
}

describe('balance: practiced-player bot', () => {
  it('reports victory times and move usage', () => {
    const seeds = [11, 22, 33, 44, 55, 66, 77, 88, 99, 111, 222, 333];
    const rows = seeds.map((s) => ({ seed: s, ...runOne(s) }));
    for (const r of rows) {
      console.log(`seed ${String(r.seed).padStart(4)}: ${r.winner.padEnd(7)} ${r.seconds.toFixed(1).padStart(6)}s  gyHp ${String(r.gyHp).padStart(3)}  lbHp ${String(r.lbHp).padStart(3)}  combo ${r.bestCombo}  phases ${r.phases}  taken ${r.taken}  moves ${JSON.stringify(r.moves)}`);
    }
    const wins = rows.filter((r) => r.winner === 'guanYu');
    const avg = wins.reduce((a, r) => a + r.seconds, 0) / Math.max(1, wins.length);
    console.log(`wins ${wins.length}/${rows.length}, avg win ${avg.toFixed(1)}s, LUBU_MAX_HP ${LUBU_MAX_HP}`);
    // Balance regression: a patient practiced-player policy should beat Lü Bu on nearly every seed,
    // with a typical victory inside the 90-150 second target window.
    expect(wins.length).toBeGreaterThanOrEqual(11);
    expect(avg).toBeGreaterThanOrEqual(80);
    expect(avg).toBeLessThanOrEqual(150);
    for (const w of wins) expect(w.phases).toBe(3);
    for (const w of wins) expect(Object.keys(w.moves).length).toBeGreaterThanOrEqual(3);
  }, 60000);
});
