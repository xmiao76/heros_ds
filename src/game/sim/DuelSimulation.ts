import {
  ARENA, START_POS, DT, GUANYU_MAX_HP, LUBU_MAX_HP, PHASE_2_HP, PHASE_3_HP,
  GY_SPEED_X, GY_SPEED_Y, GY_DIAGONAL_FACTOR, GY_AIR_CONTROL, GY_KICK_CONTROL,
  GRAVITY, JUMP_V0, LAND_TICKS, DASH_TICKS, DASH_SPEED,
  RUSH_TOTAL, RUSH_STARTUP, RUSH_ACTIVE_END, RUSH_SPEED, RUSH_REACH_BACK, RUSH_REACH_FRONT,
  RUSH_DEPTH, RUSH_DAMAGE, RUSH_HITSTUN, RUSH_PUSH,
  JUMP_KICK_STARTUP, JUMP_KICK_END, JUMP_KICK_REACH, JUMP_KICK_DEPTH, JUMP_KICK_DAMAGE,
  JUMP_KICK_HITSTUN, JUMP_KICK_PUSH, JUMP_KICK_MIN_Z, CHAIN_GRACE_TICKS,
  BURST_TOTAL, BURST_HIT_TICK, BURST_PROTECT_TICKS, BURST_DAMAGE, BURST_COST,
  BURST_RADIUS_X, BURST_RADIUS_Y, BURST_Z_MAX, BURST_LAUNCH_VX, BURST_LAUNCH_VZ,
  GY_DOWN_TICKS, GY_GETUP_TICKS, WAKEUP_TICKS, COMBO_TIMEOUT_TICKS, SEPARATION_X, SEPARATION_Y,
  LB_X_SPEED, LB_DEPTH_SPEED, LB_APPROACH_DISTANCE, LB_GAP_RANGES, LB_INITIAL_GAP,
  LB_HITSTUN, LB_AFTER_HIT_GAP, LB_GUARD_TOTAL, LB_GUARD_RAISE, LB_GUARD_ACTIVE_END, LB_GUARD_COOLDOWN,
  LB_BROAD_WINDUP, LB_BROAD_TOTAL, LB_BROAD_REACH, LB_BROAD_BACK, LB_BROAD_DEPTH, LB_BROAD_Z_MAX,
  LB_BROAD_DAMAGE, LB_BROAD_HITSTUN, LB_BROAD_PUSH,
  LB_RUSH_WINDUP, LB_RUSH_SPEED, LB_RUSH_MAX_TICKS, LB_RUSH_RECOVERY, LB_RUSH_DEPTH, LB_RUSH_Z_MAX,
  LB_RUSH_CONTACT_BACK, LB_RUSH_CONTACT_FRONT, LB_RUSH_DAMAGE, LB_RUSH_HITSTUN, LB_RUSH_PUSH,
  LB_GRAB_WINDUP, LB_GRAB_HOLD_END_T, LB_GRAB_MISS_TOTAL, LB_GRAB_SUCCESS_TOTAL, LB_GRAB_REACH_BACK,
  LB_GRAB_REACH_FRONT, LB_GRAB_DEPTH, LB_GRAB_Z_MAX, LB_THROW_Z0, LB_THROW_VX, LB_THROW_VZ, LB_THROW_DAMAGE,
  LB_SPIN_WINDUP, LB_SPIN_TOTAL, LB_SPIN_RADIUS_X, LB_SPIN_RADIUS_Y, LB_SPIN_Z_MAX, LB_SPIN_DAMAGE,
  LB_SPIN_LAUNCH_VX, LB_SPIN_LAUNCH_VZ, LB_SPIN_COOLDOWN,
  LB_DOWN_TICKS, LB_GETUP_TICKS, LB_PHASE_SHIFT_TICKS, LB_KD_LAUNCH_VZ, LB_KD_LAUNCH_VX, LB_STAGGER_PUSH,
  LB_BASE_SEED,
} from '../constants';
import { GUANYU_ATTACKS, LB_TELEGRAPH_TICKS } from './moves';
import { Rng } from './rng';
import type {
  ChainAttackDef, DuelPhase, GuanYuRuntime, GuanYuState, LuBuMoveId, LuBuRuntime, PlayerIntent,
  SimEvent, Winner,
} from './types';

type GyAttempt =
  | { kind: 'chain'; step: number; def: ChainAttackDef }
  | { kind: 'rush' }
  | { kind: 'jumpKick' }
  | { kind: 'burst' };

type LbAttempt =
  | { kind: 'broadSwing' }
  | { kind: 'rushContact' }
  | { kind: 'grab' }
  | { kind: 'spin' };

type Outcome = 'hit' | 'block' | 'miss' | 'grab';

interface GyResult {
  result: Outcome;
  damage?: number;
  hitstun?: number;
  push?: number;
  knockDown?: boolean;
  heavy?: boolean;
  dir?: 1 | -1;
  launchVx?: number;
  launchVz?: number;
}

interface LbResult {
  result: Outcome;
  damage?: number;
  hitstun?: number;
  push?: number;
  knockDown?: boolean;
  heavy?: boolean;
  dir?: 1 | -1;
  launchVx?: number;
  launchVz?: number;
}

const clamp = (v: number, lo: number, hi: number): number => (v < lo ? lo : v > hi ? hi : v);

/**
 * Pure, deterministic 60 Hz duel simulation.  No rendering, DOM or audio code
 * lives here: `tick(intent)` advances the fight by exactly one tick and returns
 * the events produced by that tick for presentation layers to consume.
 */
export class DuelSimulation {
  seed: number;
  rng: Rng;
  phase: DuelPhase = 'ready';
  now = 0;
  elapsedTicks = 0;
  winner: Winner | null = null;
  combo = 0;
  bestCombo = 0;
  comboTimerUntil = -1;
  gy!: GuanYuRuntime;
  lb!: LuBuRuntime;
  events: SimEvent[] = [];

  private gyAttempt: GyAttempt | null = null;
  private lbAttempt: LbAttempt | null = null;

  constructor(seed: number = LB_BASE_SEED) {
    this.seed = seed >>> 0;
    this.rng = new Rng(this.seed);
    this.reset('ready');
  }

  /** Reset every piece of combat state. `ready` waits for start(); `fighting` starts immediately. */
  reset(mode: 'ready' | 'fighting', seed?: number): void {
    if (seed !== undefined) this.seed = seed >>> 0;
    this.rng = new Rng(this.seed);
    this.phase = mode;
    this.now = 0;
    this.elapsedTicks = 0;
    this.winner = null;
    this.combo = 0;
    this.bestCombo = 0;
    this.comboTimerUntil = -1;
    this.events = [];
    this.gyAttempt = null;
    this.lbAttempt = null;

    this.gy = {
      x: START_POS.guanYu.x, y: START_POS.guanYu.y, z: 0, vz: 0, facing: 1, hp: GUANYU_MAX_HP,
      state: 'idle', ticks: 0,
      attackStep: 0, attackResolved: false, attackHit: false, attackBlocked: false, queuedChain: false,
      chainStep: 0, chainGrace: 0,
      dashDir: 1, rushResolved: false, rushHit: false,
      kickTicks: 0, kickResolved: false, kickStarted: false,
      burstResolved: false, burstProtectUntil: 0,
      wakeupUntil: 0, hitstunTotal: 0, kbVx: 0, throwDamage: 0,
      walkTicks: 0, hitsLanded: 0, hitsTaken: 0,
    };
    this.lb = {
      x: START_POS.luBu.x, y: START_POS.luBu.y, z: 0, facing: -1, hp: LUBU_MAX_HP,
      state: 'idle', ticks: 0, move: null, moveTicks: 0, moveDir: -1,
      rushTicks: 0, rushRecoverStart: 0, connectedHit: false, grabConnected: false,
      hitstunTotal: 0, kbVx: 0, vz: 0, wakeupUntil: 0,
      idleTicks: this.rng.range(LB_INITIAL_GAP[0], LB_INITIAL_GAP[1]),
      phase: 1, thresholds: { 60: false, 30: false }, history: [],
      guardReadyAt: 0, spinReadyAt: 0, guardActive: false,
      closeTicks: 0, lastPlayerHitAt: -999, pendingPhaseShift: false,
      walkTicks: 0, hitsLanded: 0, hitsTaken: 0,
    };
  }

  /** Begin the fight from the ready state (Enter on the title overlay). */
  start(): boolean {
    if (this.phase !== 'ready') return false;
    this.phase = 'fighting';
    return true;
  }

  /**
   * Testing / verification hook: force Lü Bu to begin a specific move from a
   * neutral state, facing Guan Yu.  Returns false if he is not neutral.
   */
  debugStartLuBuMove(id: LuBuMoveId): boolean {
    if (this.phase !== 'fighting') return false;
    const b = this.lb;
    if (b.state !== 'idle' && b.state !== 'walk') return false;
    b.facing = this.gy.x >= b.x ? 1 : -1;
    this.startLuBuMove(id);
    return true;
  }

  /** Advance the duel by one 60 Hz tick. */
  tick(intent: PlayerIntent): SimEvent[] {
    const events: SimEvent[] = [];
    this.events = events;
    if (this.phase !== 'fighting') return events;
    this.gyAttempt = null;
    this.lbAttempt = null;

    this.advanceGuanYu(intent);
    this.advanceLuBu();
    this.separateBodies();
    this.resolveAttempts();
    this.postTick();
    this.gyAttempt = null;
    this.lbAttempt = null;
    return events;
  }

  // -------------------------------------------------------------------------
  // Events / combo helpers
  // -------------------------------------------------------------------------

  private emit(ev: SimEvent): void {
    this.events.push(ev);
  }

  private registerComboHit(): void {
    this.combo++;
    if (this.combo > this.bestCombo) this.bestCombo = this.combo;
    this.comboTimerUntil = this.now + COMBO_TIMEOUT_TICKS;
  }

  private breakCombo(): void {
    this.combo = 0;
    this.comboTimerUntil = -1;
  }

  private resetChain(): void {
    this.gy.chainStep = 0;
    this.gy.chainGrace = 0;
    this.gy.queuedChain = false;
  }

  // -------------------------------------------------------------------------
  // Guan Yu
  // -------------------------------------------------------------------------

  private advanceGuanYu(intent: PlayerIntent): void {
    const g = this.gy;
    switch (g.state) {
      case 'idle':
      case 'walk': {
        const canContinue = g.chainStep > 0 && g.chainGrace > 0;
        if (intent.burst) { this.gyStartBurst(); break; }
        if (intent.jump) { this.gyStartJump(); break; }
        if (intent.dash !== 0) { this.gyStartDash(intent.dash); break; }
        if (intent.attack) {
          this.gyStartAttack(canContinue ? Math.min(g.chainStep + 1, 4) : 1);
          break;
        }
        if (g.chainGrace > 0) {
          g.chainGrace--;
          if (g.chainGrace === 0) g.chainStep = 0;
        }
        this.gyMoveGrounded(intent);
        break;
      }
      case 'dash': {
        if (intent.attack) { this.gyStartRush(); break; }
        g.x = clamp(g.x + g.dashDir * DASH_SPEED * DT, ARENA.xMin, ARENA.xMax);
        g.ticks++;
        if (g.ticks >= DASH_TICKS) { g.state = 'idle'; g.ticks = 0; }
        break;
      }
      case 'rush': {
        const t = g.ticks;
        if (t >= RUSH_STARTUP && t < RUSH_ACTIVE_END && !g.rushResolved) {
          g.x = clamp(g.x + g.facing * RUSH_SPEED * DT, ARENA.xMin, ARENA.xMax);
          this.gyAttempt = { kind: 'rush' };
        }
        if (t === RUSH_ACTIVE_END && !g.rushResolved) {
          g.rushResolved = true;
          this.breakCombo();
          this.emit({ type: 'miss', fighter: 'guanYu', move: 'shoulderRush', x: g.x, y: g.y });
        }
        g.ticks++;
        if (g.ticks >= RUSH_TOTAL) { g.state = 'idle'; g.ticks = 0; }
        break;
      }
      case 'attack': {
        this.gyUpdateAttack(intent);
        break;
      }
      case 'jump': {
        g.vz -= GRAVITY * DT;
        g.z += g.vz * DT;
        this.gyAirMove(intent, GY_AIR_CONTROL);
        if (g.z <= 0) { g.z = 0; this.gyLand(); break; }
        if (intent.attack) {
          g.state = 'jumpKick';
          g.kickTicks = 0;
          g.kickResolved = false;
          g.kickStarted = true;
          g.ticks = 0;
          break;
        }
        g.ticks++;
        break;
      }
      case 'jumpKick': {
        this.gyUpdateJumpKick(intent);
        break;
      }
      case 'land': {
        g.ticks++;
        if (g.ticks >= LAND_TICKS) { g.state = 'idle'; g.ticks = 0; }
        break;
      }
      case 'burst': {
        if (g.ticks === BURST_HIT_TICK && !g.burstResolved) this.gyAttempt = { kind: 'burst' };
        g.ticks++;
        if (g.ticks >= BURST_TOTAL) { g.state = 'idle'; g.ticks = 0; }
        break;
      }
      case 'hit': {
        g.x = clamp(g.x + g.kbVx * DT, ARENA.xMin, ARENA.xMax);
        g.kbVx *= 0.94;
        g.ticks++;
        if (g.ticks >= g.hitstunTotal) { g.state = 'idle'; g.ticks = 0; g.kbVx = 0; }
        break;
      }
      case 'launched': {
        g.vz -= GRAVITY * DT;
        g.z += g.vz * DT;
        g.x = clamp(g.x + g.kbVx * DT, ARENA.xMin, ARENA.xMax);
        if (g.z <= 0) {
          g.z = 0; g.vz = 0; g.kbVx = 0;
          g.state = 'down'; g.ticks = 0;
          this.emit({ type: 'land', fighter: 'guanYu', heavy: true, x: g.x, y: g.y });
        }
        break;
      }
      case 'down': {
        g.ticks++;
        if (g.ticks >= GY_DOWN_TICKS) { g.state = 'getup'; g.ticks = 0; }
        break;
      }
      case 'getup': {
        g.ticks++;
        if (g.ticks >= GY_GETUP_TICKS) {
          g.state = 'idle'; g.ticks = 0;
          g.wakeupUntil = this.now + WAKEUP_TICKS;
          this.emit({ type: 'getup', fighter: 'guanYu', x: g.x, y: g.y });
        }
        break;
      }
      case 'grabbed': {
        // Position is driven by Lü Bu's grab hold; inputs are ignored.
        break;
      }
      case 'thrown': {
        g.vz -= GRAVITY * DT;
        g.z += g.vz * DT;
        g.x = clamp(g.x + g.kbVx * DT, ARENA.xMin, ARENA.xMax);
        if (g.z <= 0) {
          g.z = 0; g.vz = 0; g.kbVx = 0;
          const dmg = g.throwDamage;
          g.throwDamage = 0;
          g.state = 'down'; g.ticks = 0;
          this.breakCombo();
          if (dmg > 0) {
            g.hp = Math.max(0, g.hp - dmg);
            g.hitsTaken++;
            this.emit({ type: 'throwLand', fighter: 'luBu', target: 'guanYu', amount: dmg, heavy: true, x: g.x, y: g.y });
          } else {
            this.emit({ type: 'land', fighter: 'guanYu', heavy: true, x: g.x, y: g.y });
          }
        }
        break;
      }
      case 'victory':
      case 'defeat':
        break;
    }
  }

  private gyMoveGrounded(intent: PlayerIntent): void {
    const g = this.gy;
    const dx = intent.moveX;
    const dy = intent.moveY;
    const moving = dx !== 0 || dy !== 0;
    if (dx !== 0) g.facing = dx > 0 ? 1 : -1;
    let fx = dx * GY_SPEED_X;
    let fy = dy * GY_SPEED_Y;
    if (dx !== 0 && dy !== 0) { fx *= GY_DIAGONAL_FACTOR; fy *= GY_DIAGONAL_FACTOR; }
    g.x = clamp(g.x + fx * DT, ARENA.xMin, ARENA.xMax);
    g.y = clamp(g.y + fy * DT, ARENA.depthMin, ARENA.depthMax);
    g.state = moving ? 'walk' : 'idle';
    if (moving) {
      g.walkTicks++;
      if (g.walkTicks % 20 === 10) {
        this.emit({ type: 'step', fighter: 'guanYu', x: g.x, y: g.y, side: Math.floor((g.walkTicks - 10) / 20) % 2 });
      }
    } else {
      g.walkTicks = 0;
    }
  }

  private gyAirMove(intent: PlayerIntent, control: number): void {
    const g = this.gy;
    const dx = intent.moveX;
    const dy = intent.moveY;
    if (dx === 0 && dy === 0) return;
    if (dx !== 0) g.facing = dx > 0 ? 1 : -1;
    let fx = dx * GY_SPEED_X * control;
    let fy = dy * GY_SPEED_Y * control;
    if (dx !== 0 && dy !== 0) { fx *= GY_DIAGONAL_FACTOR; fy *= GY_DIAGONAL_FACTOR; }
    g.x = clamp(g.x + fx * DT, ARENA.xMin, ARENA.xMax);
    g.y = clamp(g.y + fy * DT, ARENA.depthMin, ARENA.depthMax);
  }

  private gyStartAttack(step: number): void {
    const g = this.gy;
    g.state = 'attack';
    g.ticks = 0;
    g.attackStep = step;
    g.attackResolved = false;
    g.attackHit = false;
    g.attackBlocked = false;
    g.queuedChain = false;
    g.chainGrace = 0;
  }

  private gyUpdateAttack(intent: PlayerIntent): void {
    const g = this.gy;
    const t = g.ticks;
    const step = g.attackStep as 1 | 2 | 3 | 4;
    const def = GUANYU_ATTACKS[step];
    if (!def) { g.state = 'idle'; g.ticks = 0; g.attackStep = 0; return; }
    if (intent.attack && step < 4) g.queuedChain = true;
    if (t < def.hitTick) {
      g.x = clamp(g.x + g.facing * def.lunge * DT, ARENA.xMin, ARENA.xMax);
    }
    if (t === def.hitTick && !g.attackResolved) {
      g.attackResolved = true;
      this.gyAttempt = { kind: 'chain', step, def };
    }
    g.ticks++;
    if (g.ticks >= def.ticks) {
      if (step < 4 && g.attackHit && g.queuedChain) {
        g.attackStep = step + 1;
        g.ticks = 0;
        g.attackResolved = false;
        g.attackHit = false;
        g.attackBlocked = false;
        g.queuedChain = false;
      } else {
        if (g.attackHit && step < 4) {
          g.chainStep = step;
          g.chainGrace = CHAIN_GRACE_TICKS;
        } else {
          g.chainStep = 0;
          g.chainGrace = 0;
        }
        g.state = 'idle';
        g.ticks = 0;
        g.attackStep = 0;
        g.queuedChain = false;
      }
    }
  }

  private gyStartDash(dir: 1 | -1): void {
    const g = this.gy;
    g.state = 'dash';
    g.ticks = 0;
    g.dashDir = dir;
    g.facing = dir;
    g.kbVx = 0;
    this.resetChain();
    g.attackStep = 0;
    this.emit({ type: 'dash', fighter: 'guanYu', dir, x: g.x, y: g.y });
  }

  private gyStartRush(): void {
    const g = this.gy;
    g.state = 'rush';
    g.ticks = 0;
    g.rushResolved = false;
    g.rushHit = false;
    this.resetChain();
    g.attackStep = 0;
  }

  private gyStartJump(): void {
    const g = this.gy;
    g.state = 'jump';
    g.ticks = 0;
    g.vz = JUMP_V0;
    g.z = 0;
    g.kickTicks = 0;
    g.kickResolved = false;
    g.kickStarted = false;
    g.kbVx = 0;
    this.resetChain();
    g.attackStep = 0;
    this.emit({ type: 'jump', fighter: 'guanYu', x: g.x, y: g.y });
  }

  private gyLand(): void {
    const g = this.gy;
    g.z = 0;
    g.vz = 0;
    g.state = 'land';
    g.ticks = 0;
    this.emit({ type: 'land', fighter: 'guanYu', x: g.x, y: g.y });
  }

  private gyUpdateJumpKick(intent: PlayerIntent): void {
    const g = this.gy;
    const t = g.kickTicks;
    g.vz -= GRAVITY * DT;
    g.z += g.vz * DT;
    this.gyAirMove(intent, GY_KICK_CONTROL);
    if (t >= JUMP_KICK_STARTUP && t < JUMP_KICK_END && !g.kickResolved && g.z >= JUMP_KICK_MIN_Z) {
      this.gyAttempt = { kind: 'jumpKick' };
    }
    if (t === JUMP_KICK_END && !g.kickResolved) {
      g.kickResolved = true;
      this.breakCombo();
      this.emit({ type: 'miss', fighter: 'guanYu', move: 'jumpKick', x: g.x, y: g.y });
    }
    g.kickTicks++;
    g.ticks++;
    if (g.z <= 0) {
      g.z = 0;
      if (!g.kickResolved) {
        g.kickResolved = true;
        this.breakCombo();
        this.emit({ type: 'miss', fighter: 'guanYu', move: 'jumpKick', x: g.x, y: g.y });
      }
      this.gyLand();
    }
  }

  private gyStartBurst(): void {
    const g = this.gy;
    g.state = 'burst';
    g.ticks = 0;
    g.burstResolved = false;
    g.burstProtectUntil = this.now + BURST_PROTECT_TICKS;
    g.kbVx = 0;
    this.resetChain();
    g.attackStep = 0;
    this.emit({ type: 'burst', fighter: 'guanYu', x: g.x, y: g.y });
  }

  // -------------------------------------------------------------------------
  // Lü Bu
  // -------------------------------------------------------------------------

  private advanceLuBu(): void {
    const b = this.lb;
    switch (b.state) {
      case 'idle':
      case 'walk':
        this.lbNeutral();
        break;
      case 'guard': {
        const t = b.ticks;
        b.guardActive = t >= LB_GUARD_RAISE && t < LB_GUARD_ACTIVE_END;
        b.moveTicks = t + 1;
        b.ticks = t + 1;
        if (b.ticks >= LB_GUARD_TOTAL) {
          b.guardActive = false;
          b.guardReadyAt = this.now + LB_GUARD_COOLDOWN;
          this.emit({ type: 'guardEnd', fighter: 'luBu', x: b.x, y: b.y });
          this.finishMove();
        }
        break;
      }
      case 'attack':
        this.updateLuBuMove();
        break;
      case 'hit': {
        b.x = clamp(b.x + b.kbVx * DT, ARENA.xMin, ARENA.xMax);
        b.kbVx *= 0.93;
        b.ticks++;
        if (b.ticks >= b.hitstunTotal) {
          b.state = 'idle'; b.ticks = 0; b.kbVx = 0;
          b.idleTicks = Math.max(b.idleTicks, LB_AFTER_HIT_GAP);
        }
        break;
      }
      case 'launched': {
        b.vz -= GRAVITY * DT;
        b.z += b.vz * DT;
        b.x = clamp(b.x + b.kbVx * DT, ARENA.xMin, ARENA.xMax);
        if (b.z <= 0) {
          b.z = 0; b.vz = 0; b.kbVx = 0;
          b.state = 'down'; b.ticks = 0;
          this.emit({ type: 'land', fighter: 'luBu', heavy: true, x: b.x, y: b.y });
        }
        break;
      }
      case 'down': {
        b.ticks++;
        if (b.ticks >= LB_DOWN_TICKS) { b.state = 'getup'; b.ticks = 0; }
        break;
      }
      case 'getup': {
        b.ticks++;
        if (b.ticks >= LB_GETUP_TICKS) {
          b.state = 'idle'; b.ticks = 0;
          b.wakeupUntil = this.now + WAKEUP_TICKS;
          b.idleTicks = WAKEUP_TICKS;
          this.emit({ type: 'getup', fighter: 'luBu', x: b.x, y: b.y });
        }
        break;
      }
      case 'phaseShift': {
        b.ticks++;
        if (b.ticks >= LB_PHASE_SHIFT_TICKS) {
          b.state = 'idle'; b.ticks = 0;
          b.idleTicks = this.lbGap();
        }
        break;
      }
      case 'victory':
      case 'defeat':
        break;
    }

    // Pressure meter: how long Guan Yu has been in Lü Bu's personal space.
    if (this.phase === 'fighting') {
      const g = this.gy;
      if (Math.abs(g.x - b.x) <= 175 && Math.abs(g.y - b.y) <= 66) b.closeTicks++;
      else b.closeTicks = 0;
    }
  }

  private lbGap(): number {
    const b = this.lb;
    const range = LB_GAP_RANGES[b.phase];
    return this.rng.range(range[0], range[1]);
  }

  private lbNeutral(): void {
    const b = this.lb;
    const g = this.gy;
    const dx = g.x - b.x;
    const adx = Math.abs(dx);
    const dy = g.y - b.y;
    const ady = Math.abs(dy);

    if (Math.abs(dx) > 0.5) b.facing = dx > 0 ? 1 : -1;
    if (b.pendingPhaseShift) {
      b.pendingPhaseShift = false;
      this.beginPhaseShift();
      return;
    }

    let moved = false;
    if (ady > 3) {
      const step = Math.min(ady - 3, LB_DEPTH_SPEED * DT);
      b.y = clamp(b.y + Math.sign(dy) * step, ARENA.depthMin, ARENA.depthMax);
      moved = true;
    }
    const want = LB_APPROACH_DISTANCE[b.phase] ?? 150;
    if (adx > want + 0.5) {
      const step = Math.min(adx - want, LB_X_SPEED * DT);
      b.x = clamp(b.x + Math.sign(dx) * step, ARENA.xMin, ARENA.xMax);
      moved = true;
    }
    b.state = moved ? 'walk' : 'idle';
    if (moved) {
      b.walkTicks++;
      if (b.walkTicks % 28 === 14) {
        this.emit({ type: 'step', fighter: 'luBu', x: b.x, y: b.y, side: Math.floor((b.walkTicks - 14) / 28) % 2 });
      }
    } else {
      b.walkTicks = 0;
    }

    if (b.idleTicks > 0) b.idleTicks--;
    if (b.idleTicks <= 0) this.chooseLuBuAction();
  }

  private isUnderPressure(): boolean {
    const b = this.lb;
    const g = this.gy;
    if (Math.abs(g.x - b.x) > 175 || Math.abs(g.y - b.y) > 66) return false;
    if (this.now - b.lastPlayerHitAt <= 45) return true;
    if (g.state === 'attack' || g.state === 'rush' || g.state === 'jumpKick' || g.state === 'burst') return true;
    return b.closeTicks >= 30;
  }

  private chooseLuBuAction(): boolean {
    const b = this.lb;
    const g = this.gy;
    const now = this.now;
    const dx = g.x - b.x;
    const dy = g.y - b.y;
    const adx = Math.abs(dx);
    const ady = Math.abs(dy);
    const face: 1 | -1 = dx >= 0 ? 1 : -1;
    const repeatedTwice = (id: LuBuMoveId): boolean =>
      b.history.length >= 2 && b.history[b.history.length - 1] === id && b.history[b.history.length - 2] === id;

    const candidates: { id: LuBuMoveId; weight: number }[] = [];
    if (adx <= 205 && ady <= 50 && !repeatedTwice('broadSwing')) {
      candidates.push({ id: 'broadSwing', weight: 1.3 });
    }
    if (adx <= 235 && ady <= 80 && now >= b.guardReadyAt && !repeatedTwice('guard')) {
      candidates.push({ id: 'guard', weight: b.phase === 1 ? 0.42 : b.phase === 2 ? 0.32 : 0.22 });
    }
    const rushDir: 1 | -1 = dx >= 0 ? 1 : -1;
    const space = rushDir > 0 ? ARENA.xMax - b.x : b.x - ARENA.xMin;
    if (adx >= 64 && adx <= 500 && ady <= 80 && space >= 90 && !repeatedTwice('rollingRush')) {
      candidates.push({ id: 'rollingRush', weight: 0.9 });
    }
    if (b.phase >= 2 && adx <= 128 && ady <= 26 && g.z <= 4 && !repeatedTwice('grab')) {
      candidates.push({ id: 'grab', weight: b.phase === 2 ? 0.95 : 0.65 });
    }
    if (b.phase === 3 && now >= b.spinReadyAt && this.isUnderPressure() && !repeatedTwice('spinningBreakaway')) {
      candidates.push({ id: 'spinningBreakaway', weight: 2.0 });
    }
    if (candidates.length === 0) return false;
    const id = this.rng.pickWeighted(candidates);
    if (!id) return false;
    b.facing = face;
    this.startLuBuMove(id);
    return true;
  }

  private startLuBuMove(id: LuBuMoveId): void {
    const b = this.lb;
    b.history.push(id);
    if (b.history.length > 2) b.history.shift();
    b.idleTicks = 0;
    b.ticks = 0;
    b.moveTicks = 0;
    b.rushTicks = 0;
    b.rushRecoverStart = 0;
    b.connectedHit = false;
    b.grabConnected = false;
    b.moveDir = b.facing;
    if (id === 'guard') {
      b.state = 'guard';
      b.move = 'guard';
      b.guardActive = false;
      this.emit({ type: 'guardStart', fighter: 'luBu', x: b.x, y: b.y });
      return;
    }
    b.state = 'attack';
    b.move = id;
    if (id === 'rollingRush') {
      // Lock the rush direction when the warning begins.
      b.moveDir = this.gy.x >= b.x ? 1 : -1;
      b.facing = b.moveDir;
    }
    this.emit({
      type: 'telegraph', fighter: 'luBu', move: id, ticks: LB_TELEGRAPH_TICKS[id], dir: b.moveDir, x: b.x, y: b.y,
    });
  }

  private finishMove(): void {
    const b = this.lb;
    b.move = null;
    b.moveTicks = 0;
    b.ticks = 0;
    b.state = 'idle';
    b.guardActive = false;
    b.rushRecoverStart = 0;
    b.rushTicks = 0;
    b.grabConnected = false;
    b.connectedHit = false;
    b.idleTicks = this.lbGap();
  }

  private updateLuBuMove(): void {
    const b = this.lb;
    const g = this.gy;
    const t = b.moveTicks;
    switch (b.move) {
      case 'broadSwing': {
        if (t === LB_BROAD_WINDUP) this.lbAttempt = { kind: 'broadSwing' };
        b.moveTicks = t + 1;
        b.ticks = t + 1;
        if (b.moveTicks >= LB_BROAD_TOTAL) this.finishMove();
        break;
      }
      case 'rollingRush': {
        if (t < LB_RUSH_WINDUP) {
          // Telegraph; direction stays locked.
          b.moveTicks = t + 1;
          b.ticks = t + 1;
        } else if (b.rushRecoverStart === 0) {
          b.x = clamp(b.x + b.moveDir * LB_RUSH_SPEED * DT, ARENA.xMin, ARENA.xMax);
          b.rushTicks++;
          if (!b.connectedHit) this.lbAttempt = { kind: 'rushContact' };
          const atWall = (b.moveDir > 0 && b.x >= ARENA.xMax - 1e-6) || (b.moveDir < 0 && b.x <= ARENA.xMin + 1e-6);
          if (b.rushTicks >= LB_RUSH_MAX_TICKS || atWall) b.rushRecoverStart = t + 1;
          b.moveTicks = t + 1;
          b.ticks = t + 1;
        } else {
          if (t === b.rushRecoverStart && !b.connectedHit) {
            b.connectedHit = true;
            this.emit({ type: 'miss', fighter: 'luBu', move: 'rollingRush', x: b.x, y: b.y });
          }
          if (t + 1 >= b.rushRecoverStart + LB_RUSH_RECOVERY) { this.finishMove(); break; }
          b.moveTicks = t + 1;
          b.ticks = t + 1;
        }
        break;
      }
      case 'grab': {
        if (t === LB_GRAB_WINDUP) this.lbAttempt = { kind: 'grab' };
        if (b.grabConnected) {
          if (t > LB_GRAB_WINDUP && t < LB_GRAB_HOLD_END_T) {
            // Hold Guan Yu aloft in the free hand while the throw winds up.
            g.x = clamp(b.x + b.facing * 44, ARENA.xMin, ARENA.xMax);
            g.y = clamp(b.y, ARENA.depthMin, ARENA.depthMax);
            g.z = LB_THROW_Z0;
            g.ticks++;
          } else if (t === LB_GRAB_HOLD_END_T) {
            // Release: Guan Yu becomes an airborne projectile; damage applies only on landing.
            g.state = 'thrown';
            g.ticks = 0;
            g.attackStep = 0;
            g.attackResolved = true;
            g.queuedChain = false;
            g.kickResolved = true;
            g.rushResolved = true;
            g.burstResolved = true;
            g.x = clamp(b.x + b.facing * 48, ARENA.xMin, ARENA.xMax);
            g.y = clamp(b.y, ARENA.depthMin, ARENA.depthMax);
            g.z = LB_THROW_Z0;
            g.vz = LB_THROW_VZ;
            g.kbVx = b.facing * LB_THROW_VX;
            g.throwDamage = LB_THROW_DAMAGE;
            g.facing = b.facing === 1 ? -1 : 1;
            this.emit({
              type: 'throwRelease', fighter: 'luBu', target: 'guanYu', x: g.x, y: g.y, z: g.z, dir: b.facing,
            });
          }
        }
        b.moveTicks = t + 1;
        b.ticks = t + 1;
        if (b.grabConnected) {
          if (b.moveTicks >= LB_GRAB_SUCCESS_TOTAL) this.finishMove();
        } else if (b.moveTicks >= LB_GRAB_MISS_TOTAL) {
          this.finishMove();
        }
        break;
      }
      case 'spinningBreakaway': {
        if (t === LB_SPIN_WINDUP) this.lbAttempt = { kind: 'spin' };
        b.moveTicks = t + 1;
        b.ticks = t + 1;
        if (b.moveTicks >= LB_SPIN_TOTAL) {
          b.spinReadyAt = this.now + LB_SPIN_COOLDOWN;
          this.finishMove();
        }
        break;
      }
      default:
        this.finishMove();
        break;
    }
  }

  private beginPhaseShift(): void {
    const b = this.lb;
    b.state = 'phaseShift';
    b.ticks = 0;
    b.move = null;
    b.moveTicks = 0;
    b.guardActive = false;
    b.rushRecoverStart = 0;
    b.rushTicks = 0;
    b.grabConnected = false;
    b.connectedHit = false;
    b.pendingPhaseShift = false;
    b.idleTicks = 0;
    b.kbVx = 0;
    b.vz = 0;
    b.z = 0;
  }

  /** Called after damage resolution: fires each phase threshold exactly once. */
  private handlePhaseThresholds(): void {
    const b = this.lb;
    if (b.hp <= 0) return;
    let to: 1 | 2 | 3 = b.phase;
    if (b.phase === 1 && b.hp <= PHASE_2_HP && !b.thresholds[60]) {
      b.thresholds[60] = true;
      to = 2;
    }
    if (b.phase < 3 && b.hp <= PHASE_3_HP && !b.thresholds[30]) {
      b.thresholds[60] = true;
      b.thresholds[30] = true;
      to = 3;
    }
    if (to > b.phase) {
      const from = b.phase;
      b.phase = to;
      this.emit({ type: 'phase', fighter: 'luBu', phase: to, amount: from, x: b.x, y: b.y });
      const busy = b.state === 'launched' || b.state === 'down' || b.state === 'getup' || b.state === 'hit';
      if (busy) b.pendingPhaseShift = true;
      else if (b.state === 'phaseShift') b.ticks = 0;
      else this.beginPhaseShift();
    }
  }

  // -------------------------------------------------------------------------
  // Collision & hit resolution
  // -------------------------------------------------------------------------

  private separateBodies(): void {
    const g = this.gy;
    const b = this.lb;
    if (g.z > 4 || b.z > 4) return;
    const ghost = (s: string): boolean => s === 'dash' || s === 'rush' || s === 'thrown' || s === 'grabbed' || s === 'launched' || s === 'victory' || s === 'defeat';
    if (ghost(g.state) || ghost(b.state)) return;
    if (b.state === 'attack' && b.move === 'rollingRush') return;
    if (Math.abs(g.y - b.y) >= SEPARATION_Y) return;
    const dx = b.x - g.x;
    const adx = Math.abs(dx);
    if (adx >= SEPARATION_X) return;
    const overlap = SEPARATION_X - adx;
    const dir: 1 | -1 = dx > 0 ? 1 : dx < 0 ? -1 : g.facing;
    let nxg = clamp(g.x - dir * overlap * 0.5, ARENA.xMin, ARENA.xMax);
    let nxb = clamp(b.x + dir * overlap * 0.5, ARENA.xMin, ARENA.xMax);
    const remaining = SEPARATION_X - Math.abs(nxb - nxg);
    if (remaining > 0.01) {
      const bPinned = (dir > 0 && nxb >= ARENA.xMax - 1e-6) || (dir < 0 && nxb <= ARENA.xMin + 1e-6);
      if (bPinned) nxg = clamp(nxg - dir * remaining, ARENA.xMin, ARENA.xMax);
      else nxb = clamp(nxb + dir * remaining, ARENA.xMin, ARENA.xMax);
    }
    g.x = nxg;
    b.x = nxb;
  }

  private guardBlocks(): boolean {
    const b = this.lb;
    const g = this.gy;
    if (b.state !== 'guard' || !b.guardActive) return false;
    // Guard only covers the front; attacking from behind bypasses it.
    return (g.x - b.x) * b.facing >= -6;
  }

  private isGuanYuInvulnerable(): boolean {
    const g = this.gy;
    if (g.state === 'launched' || g.state === 'down' || g.state === 'getup' || g.state === 'grabbed'
      || g.state === 'thrown' || g.state === 'victory' || g.state === 'defeat') return true;
    if (this.now < g.wakeupUntil) return true;
    if (g.state === 'burst' && this.now < g.burstProtectUntil) return true;
    return false;
  }

  private isLuBuHittable(): boolean {
    const b = this.lb;
    if (b.state === 'launched' || b.state === 'down' || b.state === 'getup') return false;
    if (this.now < b.wakeupUntil) return false;
    return true;
  }

  private resolveAttempts(): void {
    const gyAttempt = this.gyAttempt;
    const lbAttempt = this.lbAttempt;
    const gyRes = gyAttempt ? this.evaluateGyAttempt(gyAttempt) : null;
    const lbRes = lbAttempt ? this.evaluateLbAttempt(lbAttempt) : null;
    if (gyAttempt && gyRes) this.applyGyResolution(gyAttempt, gyRes);
    if (lbAttempt && lbRes) this.applyLbResolution(lbAttempt, lbRes);
    this.handlePhaseThresholds();
  }

  private evaluateGyAttempt(attempt: GyAttempt): GyResult {
    const g = this.gy;
    const b = this.lb;
    const block = this.guardBlocks();
    if (attempt.kind === 'chain') {
      const def = attempt.def;
      const s = (b.x - g.x) * g.facing;
      if (s < -14 || s > def.reach || Math.abs(b.y - g.y) > def.depth) return { result: 'miss' };
      if (!this.isLuBuHittable()) return { result: 'miss' };
      if (block) return { result: 'block' };
      return {
        result: 'hit', damage: def.damage, hitstun: def.hitstun, push: def.push,
        knockDown: def.knockDown, heavy: def.knockDown, dir: g.facing,
        launchVx: LB_KD_LAUNCH_VX, launchVz: LB_KD_LAUNCH_VZ,
      };
    }
    if (attempt.kind === 'rush') {
      const s = (b.x - g.x) * g.facing;
      if (s < RUSH_REACH_BACK || s > RUSH_REACH_FRONT || Math.abs(b.y - g.y) > RUSH_DEPTH) return { result: 'miss' };
      if (!this.isLuBuHittable()) return { result: 'miss' };
      if (block) return { result: 'block' };
      return { result: 'hit', damage: RUSH_DAMAGE, hitstun: RUSH_HITSTUN, push: RUSH_PUSH, heavy: false, dir: g.facing };
    }
    if (attempt.kind === 'jumpKick') {
      const s = (b.x - g.x) * g.facing;
      if (s < -12 || s > JUMP_KICK_REACH || Math.abs(b.y - g.y) > JUMP_KICK_DEPTH) return { result: 'miss' };
      if (!this.isLuBuHittable()) return { result: 'miss' };
      if (block) return { result: 'block' };
      return {
        result: 'hit', damage: JUMP_KICK_DAMAGE, hitstun: JUMP_KICK_HITSTUN, push: JUMP_KICK_PUSH,
        heavy: false, dir: g.facing,
      };
    }
    // Dragon Burst: radial spinning strike.
    const dx = b.x - g.x;
    const dy = b.y - g.y;
    const within = (dx * dx) / (BURST_RADIUS_X * BURST_RADIUS_X) + (dy * dy) / (BURST_RADIUS_Y * BURST_RADIUS_Y) <= 1;
    if (!within || b.z > BURST_Z_MAX) return { result: 'miss' };
    if (!this.isLuBuHittable()) return { result: 'miss' };
    if (block) return { result: 'block' };
    const dir: 1 | -1 = dx > 0 ? 1 : dx < 0 ? -1 : g.facing;
    return {
      result: 'hit', damage: BURST_DAMAGE, knockDown: true, heavy: true, dir,
      launchVx: BURST_LAUNCH_VX, launchVz: BURST_LAUNCH_VZ,
    };
  }

  private applyGyResolution(attempt: GyAttempt, res: GyResult): void {
    const g = this.gy;
    const b = this.lb;
    const moveName = attempt.kind === 'chain' ? `attack${attempt.step}`
      : attempt.kind === 'jumpKick' ? 'jumpKick'
        : attempt.kind === 'burst' ? 'dragonBurst' : 'shoulderRush';

    if (attempt.kind === 'chain') {
      if (res.result === 'hit') {
        g.attackHit = true;
        g.attackBlocked = false;
      } else if (res.result === 'block') {
        g.attackHit = false;
        g.attackBlocked = true;
        this.resetChain();
      } else {
        g.attackHit = false;
        g.attackBlocked = false;
        this.resetChain();
      }
    } else if (attempt.kind === 'rush') {
      if (res.result !== 'miss') { g.rushResolved = true; g.rushHit = res.result === 'hit'; }
    } else if (attempt.kind === 'jumpKick') {
      if (res.result !== 'miss') g.kickResolved = true;
    } else {
      g.burstResolved = true;
    }

    if (res.result === 'miss') {
      if (attempt.kind === 'chain' || attempt.kind === 'burst') {
        this.breakCombo();
        this.emit({ type: 'miss', fighter: 'guanYu', move: moveName, x: g.x, y: g.y });
      }
      return;
    }
    if (res.result === 'block') {
      this.breakCombo();
      this.emit({ type: 'block', fighter: 'guanYu', target: 'luBu', move: moveName, x: b.x, y: b.y });
      return;
    }

    const damage = res.damage ?? 0;
    const dir: 1 | -1 = res.dir ?? g.facing;
    b.hp = Math.max(0, b.hp - damage);
    b.hitsTaken++;
    g.hitsLanded++;
    b.lastPlayerHitAt = this.now;
    this.registerComboHit();

    if (res.knockDown) {
      this.knockDownLuBu(dir, res.launchVx ?? LB_KD_LAUNCH_VX, res.launchVz ?? LB_KD_LAUNCH_VZ);
    } else {
      this.staggerLuBu(dir, res.hitstun ?? 16, res.push ?? LB_STAGGER_PUSH);
    }
    this.emit({
      type: 'hit', fighter: 'guanYu', target: 'luBu', move: moveName, amount: damage, blocked: false,
      heavy: res.heavy === true || res.knockDown === true,
      x: (g.x + b.x) / 2 + dir * 24, y: b.y - 62,
    });

    if (attempt.kind === 'burst' && g.hp > 0) {
      // Dragon Burst: a landed hit costs 5 HP once and can never drop Guan Yu below 1 HP.
      const before = g.hp;
      g.hp = Math.max(1, g.hp - BURST_COST);
      this.emit({ type: 'burstCost', fighter: 'guanYu', amount: before - g.hp, x: g.x, y: g.y });
    }
  }

  private knockDownLuBu(dir: 1 | -1, launchVx: number, launchVz: number): void {
    const b = this.lb;
    b.state = 'launched';
    b.ticks = 0;
    b.vz = launchVz;
    b.kbVx = dir * launchVx;
    b.z = 0;
    b.move = null;
    b.moveTicks = 0;
    b.guardActive = false;
    b.rushRecoverStart = 0;
    b.rushTicks = 0;
    b.grabConnected = false;
    b.connectedHit = false;
    b.idleTicks = 0;
    this.emit({ type: 'knockdown', fighter: 'luBu', x: b.x, y: b.y });
  }

  private staggerLuBu(dir: 1 | -1, hitstun: number, push: number): void {
    const b = this.lb;
    // Attacks and the phase-shift stance have super armor against light hits.
    if (b.state === 'attack' || b.state === 'phaseShift') return;
    // Guard hit from behind or outside the active window also breaks into stagger.
    b.state = 'hit';
    b.ticks = 0;
    b.hitstunTotal = Math.max(hitstun, LB_HITSTUN);
    b.kbVx = dir * push;
    b.guardActive = false;
    b.move = null;
  }

  private evaluateLbAttempt(attempt: LbAttempt): LbResult {
    const g = this.gy;
    const b = this.lb;
    const invuln = this.isGuanYuInvulnerable();
    if (attempt.kind === 'broadSwing') {
      const s = (g.x - b.x) * b.facing;
      const inRange = s >= LB_BROAD_BACK && s <= LB_BROAD_REACH && Math.abs(g.y - b.y) <= LB_BROAD_DEPTH && g.z <= LB_BROAD_Z_MAX;
      if (invuln || !inRange) return { result: 'miss' };
      return {
        result: 'hit', damage: LB_BROAD_DAMAGE, hitstun: LB_BROAD_HITSTUN, push: LB_BROAD_PUSH, heavy: true, dir: b.facing,
      };
    }
    if (attempt.kind === 'rushContact') {
      const s = (g.x - b.x) * b.moveDir;
      const inRange = s >= LB_RUSH_CONTACT_BACK && s <= LB_RUSH_CONTACT_FRONT
        && Math.abs(g.y - b.y) <= LB_RUSH_DEPTH && g.z <= LB_RUSH_Z_MAX;
      if (invuln || !inRange) return { result: 'miss' };
      return {
        result: 'hit', damage: LB_RUSH_DAMAGE, hitstun: LB_RUSH_HITSTUN, push: LB_RUSH_PUSH, heavy: false, dir: b.moveDir,
      };
    }
    if (attempt.kind === 'grab') {
      const s = (g.x - b.x) * b.facing;
      const inRange = s >= LB_GRAB_REACH_BACK && s <= LB_GRAB_REACH_FRONT
        && Math.abs(g.y - b.y) <= LB_GRAB_DEPTH && g.z <= LB_GRAB_Z_MAX;
      const grounded = g.state !== 'launched' && g.state !== 'down' && g.state !== 'getup';
      if (invuln || !inRange || !grounded) return { result: 'miss' };
      return { result: 'grab' };
    }
    // Spinning Breakaway
    const dx = g.x - b.x;
    const dy = g.y - b.y;
    const within = (dx * dx) / (LB_SPIN_RADIUS_X * LB_SPIN_RADIUS_X) + (dy * dy) / (LB_SPIN_RADIUS_Y * LB_SPIN_RADIUS_Y) <= 1;
    if (invuln || !within || g.z > LB_SPIN_Z_MAX) return { result: 'miss' };
    const dir: 1 | -1 = dx > 0 ? 1 : dx < 0 ? -1 : b.facing;
    return {
      result: 'hit', damage: LB_SPIN_DAMAGE, knockDown: true, heavy: true, dir,
      launchVx: LB_SPIN_LAUNCH_VX, launchVz: LB_SPIN_LAUNCH_VZ,
    };
  }

  private applyLbResolution(attempt: LbAttempt, res: LbResult): void {
    const g = this.gy;
    const b = this.lb;
    const moveName = attempt.kind === 'spin' ? 'spinningBreakaway'
      : attempt.kind === 'rushContact' ? 'rollingRush'
        : attempt.kind === 'grab' ? 'grab' : 'broadSwing';

    if (attempt.kind === 'grab') {
      const bCanHold = res.result === 'grab' && b.state !== 'launched' && b.state !== 'down'
        && b.state !== 'getup' && b.hp > 0 && g.hp > 0;
      if (bCanHold) {
        g.state = 'grabbed';
        g.ticks = 0;
        g.z = 0;
        g.vz = 0;
        g.kbVx = 0;
        g.throwDamage = 0;
        g.attackStep = 0;
        g.attackResolved = true;
        g.queuedChain = false;
        g.kickResolved = true;
        g.rushResolved = true;
        g.burstResolved = true;
        g.wakeupUntil = 0;
        g.burstProtectUntil = 0;
        this.resetChain();
        this.breakCombo();
        b.grabConnected = true;
        this.emit({ type: 'grabConnect', fighter: 'luBu', target: 'guanYu', x: g.x, y: g.y });
      } else {
        this.emit({ type: 'grabMiss', fighter: 'luBu', x: b.x, y: b.y });
      }
      return;
    }

    if (res.result === 'miss') {
      if (attempt.kind === 'rushContact') return; // contact is tested every active tick until it lands
      this.emit({ type: 'miss', fighter: 'luBu', move: moveName, x: b.x, y: b.y });
      return;
    }

    const dir: 1 | -1 = res.dir ?? b.facing;
    const damage = res.damage ?? 0;
    if (attempt.kind === 'rushContact') b.connectedHit = true;
    g.hp = Math.max(0, g.hp - damage);
    g.hitsTaken++;
    b.hitsLanded++;
    this.breakCombo();
    this.resetChain();
    g.attackStep = 0;
    g.attackResolved = true;
    g.queuedChain = false;
    g.kickResolved = true;
    g.rushResolved = true;
    g.burstResolved = true;
    g.throwDamage = 0;

    if (res.knockDown) {
      g.state = 'launched';
      g.ticks = 0;
      g.vz = res.launchVz ?? 200;
      g.kbVx = dir * (res.launchVx ?? 250);
      this.emit({
        type: 'hit', fighter: 'luBu', target: 'guanYu', move: moveName, amount: damage, blocked: false, heavy: true,
        x: g.x + dir * 14, y: g.y - 58,
      });
      this.emit({ type: 'knockdown', fighter: 'guanYu', x: g.x, y: g.y });
    } else {
      g.state = 'hit';
      g.ticks = 0;
      g.hitstunTotal = res.hitstun ?? 16;
      g.kbVx = dir * (res.push ?? 120);
      g.z = 0;
      g.vz = 0;
      this.emit({
        type: 'hit', fighter: 'luBu', target: 'guanYu', move: moveName, amount: damage, blocked: false,
        heavy: res.heavy === true, x: g.x + dir * 14, y: g.y - 58,
      });
    }
  }

  // -------------------------------------------------------------------------
  // End of tick
  // -------------------------------------------------------------------------

  private postTick(): void {
    const g = this.gy;
    const b = this.lb;
    if (g.hp <= 0 || b.hp <= 0) {
      const gyDead = g.hp <= 0;
      const lbDead = b.hp <= 0;
      const winner: Winner = gyDead && lbDead ? 'draw' : lbDead ? 'guanYu' : 'luBu';
      this.winner = winner;
      this.phase = 'ended';
      b.move = null;
      b.moveTicks = 0;
      b.guardActive = false;
      b.pendingPhaseShift = false;
      b.kbVx = 0;
      b.vz = 0;
      this.gyAttempt = null;
      this.lbAttempt = null;
      if (winner === 'guanYu') { g.state = 'victory'; b.state = 'defeat'; }
      else if (winner === 'luBu') { g.state = 'defeat'; b.state = 'victory'; }
      else { g.state = 'defeat'; b.state = 'defeat'; }
      this.now++;
      this.elapsedTicks = this.now;
      this.emit({
        type: 'ko', winner, x: (g.x + b.x) / 2, y: Math.min(g.y, b.y),
      });
      return;
    }
    this.now++;
    this.elapsedTicks = this.now;
    if (this.combo > 0 && this.now > this.comboTimerUntil) this.combo = 0;
  }
}

/** Convenience helper for tests and UI: list of states that can be interrupted by a new input. */
export function isGuanYuActionable(state: GuanYuState): boolean {
  return state === 'idle' || state === 'walk';
}
