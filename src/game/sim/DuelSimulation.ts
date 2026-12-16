import {
  ARENA,
  BOSS,
  MAX_HP,
  PLAYER,
  START_POS,
  TICK_MS,
  type AttackSpec,
} from '../constants';
import {
  broadSwingZone,
  grabZone,
  pointInZone,
  spinZone,
} from '../combatZones';
import { Rng, hashSeed } from './rng';
import {
  NEUTRAL_COMMAND,
  type BossMove,
  type BossState,
  type DuelEvent,
  type DuelEventType,
  type DuelResult,
  type DuelView,
  type FighterId,
  type FighterView,
  type PlayerCommand,
  type PlayerState,
  type TelegraphView,
} from './types';

type Facing = 1 | -1;

export interface PlayerFighter {
  x: number;
  y: number;
  z: number;
  vz: number;
  facing: Facing;
  hp: number;
  state: PlayerState;
  stateTick: number;
  invulnTicks: number;
  wakeProtected: boolean;
  downedByThrow: boolean;

  attackIndex: number;
  hitApplied: boolean;
  attackResolved: boolean;
  queuedAttack: boolean;
  chainConfirmed: boolean;
  chainNext: number;
  chainGrace: number;

  dashDir: Facing;
  dashCooldown: number;
  /** Direction locked at Shoulder Rush start; facing keeps tracking the opponent. */
  rushDir: Facing;
  kickMoveX: number;
  kickMoveY: number;
  kickHit: boolean;

  knockVx: number;
  throwVx: number;
}

export interface TelegraphState {
  kind: BossMove | 'phaseShift';
  total: number;
  x: number;
  y: number;
  facing: Facing;
  range?: number;
  depth?: number;
  rushTravel?: number;
  radiusX?: number;
  radiusY?: number;
}

export interface BossFighter {
  x: number;
  y: number;
  facing: Facing;
  /** Attack direction locked when a move starts; `facing` always tracks Guan Yu. */
  attackDir: Facing;
  hp: number;
  state: BossState;
  stateTick: number;
  invulnTicks: number;
  wakeProtected: boolean;

  hitApplied: boolean;
  guardActive: boolean;
  grabLanded: boolean;
  grabReleaseDone: boolean;
  spinRecoverEmitted: boolean;

  rushDir: Facing;
  rushLaneY: number;
  rushStartX: number;
  rushTraveled: number;
  rushStopAfter: number;
  rushEndPending: boolean;
  rushWallEmitted: boolean;

  knockVx: number;

  decisionTimer: number;
  guardCooldown: number;
  rushCooldown: number;
  grabCooldown: number;
  spinCooldown: number;
  lastMoves: BossMove[];
  pressureTicks: number;
  pendingPhaseShifts: number;
  telegraph: TelegraphState | null;
  lockedMove: BossMove | null;
}

type PlayerStrikeKind = 'attack' | 'rush' | 'jumpKick' | 'burst';
type BossStrikeKind = 'broadSwing' | 'rush' | 'spin' | 'grab';

interface PlayerStrikeSpec {
  range: number;
  depth: number;
  height: number;
  damage: number;
  heavy: boolean;
  knockback: number;
}

// After a light stagger, Lü Bu needs a moment to reset his guard. This window
// is long enough that a fully confirmed four-hit chain lands before he can
// start a new move, which is what makes "confirmed hits" meaningful.
const HITSTUN_NEUTRAL_GAP: readonly [number, number] = [40, 48];
const SHORT_NEUTRAL_GAP: readonly [number, number] = [12, 22];

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function signOr(v: number, fallback: Facing): Facing {
  return v > 0 ? 1 : v < 0 ? -1 : fallback;
}

/** Pure 60 Hz duel simulation: no DOM, no Phaser, no timers. */
export class DuelSimulation {
  player!: PlayerFighter;
  boss!: BossFighter;
  result: DuelResult = null;
  winner: FighterId | null = null;
  tickCount = 0;
  resultDelayTicks = 0;
  combo = 0;
  bestCombo = 0;
  comboTimer = 0;
  phase: 1 | 2 | 3 = 1;
  thresholdsHit: [boolean, boolean] = [false, false];

  private rng!: Rng;
  private events: DuelEvent[] = [];
  private bossAiFrozen = false;

  private pendingPlayerStrike: PlayerStrikeKind | null = null;
  private pendingBossStrike: BossStrikeKind | null = null;

  constructor(seed = 20261216) {
    this.reset(seed);
  }

  /** Start a completely fresh duel with all combat state reset. */
  reset(seed: number = 20261216): void {
    this.rng = new Rng(seed);
    this.events = [];
    this.result = null;
    this.winner = null;
    this.tickCount = 0;
    this.resultDelayTicks = 0;
    this.combo = 0;
    this.bestCombo = 0;
    this.comboTimer = 0;
    this.phase = 1;
    this.thresholdsHit = [false, false];
    this.pendingPlayerStrike = null;
    this.pendingBossStrike = null;
    this.bossAiFrozen = false;

    this.player = {
      x: START_POS.player.x,
      y: START_POS.player.y,
      z: 0,
      vz: 0,
      facing: 1,
      hp: MAX_HP.player,
      state: 'idle',
      stateTick: 0,
      invulnTicks: 0,
      wakeProtected: false,
      downedByThrow: false,
      attackIndex: 0,
      hitApplied: false,
      attackResolved: false,
      queuedAttack: false,
      chainConfirmed: false,
      chainNext: 0,
      chainGrace: 0,
      dashDir: 1,
      dashCooldown: 0,
      rushDir: 1,
      kickMoveX: 0,
      kickMoveY: 0,
      kickHit: false,
      knockVx: 0,
      throwVx: 0,
    };

    this.boss = {
      x: START_POS.boss.x,
      y: START_POS.boss.y,
      facing: -1,
      attackDir: -1,
      hp: MAX_HP.boss,
      state: 'idle',
      stateTick: 0,
      invulnTicks: 0,
      wakeProtected: false,
      hitApplied: false,
      guardActive: false,
      grabLanded: false,
      grabReleaseDone: false,
      spinRecoverEmitted: false,
      rushDir: -1,
      rushLaneY: START_POS.boss.y,
      rushStartX: START_POS.boss.x,
      rushTraveled: 0,
      rushStopAfter: -1,
      rushEndPending: false,
      rushWallEmitted: false,
      knockVx: 0,
      decisionTimer: 40,
      guardCooldown: 0,
      rushCooldown: 0,
      grabCooldown: 0,
      spinCooldown: 0,
      lastMoves: [],
      pressureTicks: 0,
      pendingPhaseShifts: 0,
      telegraph: null,
      lockedMove: null,
    };
  }

  resetWithSeedText(seedText: string): void {
    this.reset(hashSeed(seedText));
  }

  /** Drain and return events emitted since the previous call. */
  drainEvents(): DuelEvent[] {
    const out = this.events;
    this.events = [];
    return out;
  }

  get elapsedMs(): number {
    return this.tickCount * TICK_MS;
  }

  get elapsedSeconds(): number {
    return this.tickCount / 60;
  }

  /** Debug/E2E helper: set boss HP and recompute phase without queuing shifts. */
  forceBossHp(hp: number): void {
    this.boss.hp = clamp(Math.round(hp), 1, MAX_HP.boss);
    const ratio = this.boss.hp / MAX_HP.boss;
    this.phase = ratio > 0.6 ? 1 : ratio > 0.3 ? 2 : 3;
    this.thresholdsHit = [ratio <= 0.6, ratio <= 0.3];
    this.boss.pendingPhaseShifts = 0;
  }

  /**
   * A Grab/Throw needs room for the held victim and the 24-tick throw flight
   * (hold offset 204 + 240 px flight) to land inside the screen-safe band.
   * The boss never starts a grab whose landing would be clamped or clipped at
   * a wall; facing into the arena still allows it. This keeps the throw
   * monotonic and avoids any position snapping at the arena edges.
   */
  private grabLandsSafely(): boolean {
    const b = this.boss;
    const facing: Facing = this.player.x >= b.x ? 1 : -1;
    const holdX = clamp(b.x + facing * BOSS.grab.holdOffset, ARENA.left, ARENA.right);
    const landingX = holdX + facing * (BOSS.grab.knockbackSpeed / 60) * BOSS.grab.flightTicks;
    return landingX >= ARENA.throwLandLeft && landingX <= ARENA.throwLandRight;
  }

  /** Debug/E2E helper: begin a specific Lü Bu move from a neutral state. */
  forceBossMove(move: BossMove): boolean {
    if (this.result) return false;
    if (this.boss.state !== 'idle' && this.boss.state !== 'walk') return false;
    if (move === 'grab' && !this.grabLandsSafely()) return false;
    this.startBossMove(move);
    return true;
  }

  /** Debug/E2E helper: silence the decision timer without changing move rules. */
  holdBossDecisions(): void {
    this.boss.decisionTimer = 999_999;
  }

  /** Debug/test helper: freeze boss movement and decisions (attacks still play). */
  freezeBossAi(frozen = true): void {
    this.bossAiFrozen = frozen;
  }

  /** Debug/test helper: list the moves eligible from the current state/range. */
  debugBossCandidates(dist: number, dy: number): BossMove[] {
    return this.eligibleBossMoves(dist, dy).map((c) => c.move);
  }

  view(): DuelView {
    const p = this.player;
    const b = this.boss;
    const playerView: FighterView = {
      id: 'player',
      x: p.x,
      y: p.y,
      z: p.z,
      facing: p.facing,
      hp: p.hp,
      maxHp: MAX_HP.player,
      state: p.state,
      stateTick: p.stateTick,
      action: this.playerActionName(),
      invulnerable: p.invulnTicks > 0,
      guardActive: false,
      airborne: p.z > 0.5 && (p.state === 'jump' || p.state === 'jumpKick' || p.state === 'thrown'),
      downedByThrow: p.downedByThrow,
    };
    const bossView = {
      id: 'boss' as const,
      x: b.x,
      y: b.y,
      z: 0,
      facing: b.facing,
      hp: b.hp,
      maxHp: MAX_HP.boss,
      state: b.state,
      stateTick: b.stateTick,
      action: this.bossActionName(),
      invulnerable: b.invulnTicks > 0,
      guardActive: b.guardActive,
      airborne: false,
      rushDir: b.rushDir,
      rushLaneY: b.rushLaneY,
      rushStartX: b.rushStartX,
      rushTraveled: b.rushTraveled,
      lockedMove: b.lockedMove,
      telegraph: this.telegraphView(),
    };
    return {
      tick: this.tickCount,
      elapsedMs: this.elapsedMs,
      result: this.result,
      resultDelayTicks: this.resultDelayTicks,
      combo: this.combo,
      bestCombo: this.bestCombo,
      phase: this.phase,
      thresholdsHit: [this.thresholdsHit[0], this.thresholdsHit[1]],
      player: playerView,
      boss: bossView,
      canRetry: this.result !== null,
    };
  }

  playerActionName(): string {
    const p = this.player;
    if (p.state === 'attack') return PLAYER.attacks[p.attackIndex].id;
    return p.state;
  }

  bossActionName(): string {
    const b = this.boss;
    switch (b.state) {
      case 'rushWindup':
      case 'rushCharge':
      case 'rushRecover':
        return 'rush';
      case 'grabWindup':
      case 'grabHold':
      case 'grabRecover':
      case 'throw':
        return 'grab';
      default:
        return b.state;
    }
  }

  telegraphView(): TelegraphView | null {
    const b = this.boss;
    const t = b.telegraph;
    if (!t) return null;
    return {
      kind: t.kind,
      ticksLeft: Math.max(0, t.total - b.stateTick),
      total: t.total,
      x: t.x,
      y: t.y,
      facing: t.facing,
      progress: clamp(b.stateTick / Math.max(1, t.total), 0, 1),
      rushTravel: t.rushTravel,
      radiusX: t.radiusX,
      radiusY: t.radiusY,
      range: t.range,
      depth: t.depth,
    };
  }

  // ──────────────────────────────────────────────────────────────────────
  // Main tick
  // ──────────────────────────────────────────────────────────────────────

  step(command: PlayerCommand = NEUTRAL_COMMAND): void {
    if (this.result) {
      this.endStep();
      return;
    }

    this.pendingPlayerStrike = null;
    this.pendingBossStrike = null;

    // Timers that tick down once per simulation step.
    this.decayProtection(this.player, 'player');
    this.decayProtection(this.boss, 'boss');

    if (this.combo > 0) {
      this.comboTimer--;
      if (this.comboTimer <= 0) {
        this.combo = 0;
        this.comboTimer = 0;
        this.emit('comboExpire');
      }
    }
    if (this.player.dashCooldown > 0) this.player.dashCooldown--;
    if (this.player.chainGrace > 0) {
      this.player.chainGrace--;
      if (this.player.chainGrace === 0) this.player.chainNext = 0;
    }
    if (this.boss.guardCooldown > 0) this.boss.guardCooldown--;
    if (this.boss.rushCooldown > 0) this.boss.rushCooldown--;
    if (this.boss.grabCooldown > 0) this.boss.grabCooldown--;
    if (this.boss.spinCooldown > 0) this.boss.spinCooldown--;
    if (this.boss.pressureTicks > 0) this.boss.pressureTicks--;

    this.advancePlayer(command);
    this.advanceBoss();
    this.resolveStrikes();

    // Owner rule: while fighting, both fighters always face each other. This
    // is the single place facing is decided each tick (movement/state code may
    // write a temporary facing, but it is never exposed after the step). The
    // locked mechanical directions for boss attacks and Shoulder Rush live in
    // attackDir/rushDir, so warnings, zones, guard sides and the locked Rush
    // direction stay stable even if a fighter crosses to the other side.
    this.faceEachOther();
    this.tickCount++;
  }

  private faceEachOther(): void {
    const p = this.player;
    const b = this.boss;
    if (p.x < b.x) {
      p.facing = 1;
      b.facing = -1;
    } else if (p.x > b.x) {
      p.facing = -1;
      b.facing = 1;
    } else if (p.facing === b.facing) {
      // Exactly overlapping: they cannot both point at each other, but keep
      // their facings opposite rather than mirrored the same way.
      b.facing = p.facing === 1 ? -1 : 1;
    }
  }

  /** After the duel ends, keep cosmetic animation clocks moving for the result. */
  private endStep(): void {
    this.resultDelayTicks++;
    for (const f of [this.player, this.boss]) {
      if (f.state === 'defeat' || f.state === 'victory') {
        f.stateTick = Math.min(f.stateTick + 1, 100_000);
      }
    }
    if (this.winner) {
      const w = this.winner === 'player' ? this.player : this.boss;
      if (this.resultDelayTicks === BOSS.victoryPoseDelay && w.state !== 'victory') {
        w.state = 'victory';
        w.stateTick = 0;
        this.emit('victoryPose', { who: this.winner });
      }
    }
  }

  private decayProtection(f: { invulnTicks: number; wakeProtected: boolean }, who: FighterId): void {
    if (f.invulnTicks > 0) {
      f.invulnTicks--;
      if (f.invulnTicks === 0 && f.wakeProtected) {
        f.wakeProtected = false;
        this.emit('wakeProtectionEnd', { who });
      }
    }
  }

  private emit(type: DuelEventType, extra: Omit<DuelEvent, 'tick' | 'type'> = {}): void {
    this.events.push({ tick: this.tickCount, type, ...extra });
  }

  // ──────────────────────────────────────────────────────────────────────
  // Player
  // ──────────────────────────────────────────────────────────────────────

  private movePlayer(moveX: number, moveY: number, speedX: number, speedY: number): boolean {
    const p = this.player;
    if (moveX === 0 && moveY === 0) return false;
    const norm = moveX !== 0 && moveY !== 0 ? Math.SQRT1_2 : 1;
    if (moveX !== 0) {
      p.facing = moveX > 0 ? 1 : -1;
      p.x = clamp(p.x + moveX * (speedX / 60) * norm, ARENA.left, ARENA.right);
    }
    if (moveY !== 0) {
      p.y = clamp(p.y + moveY * (speedY / 60) * norm, ARENA.depthMin, ARENA.depthMax);
    }
    return true;
  }

  private resetPlayerChain(): void {
    const p = this.player;
    p.queuedAttack = false;
    p.chainConfirmed = false;
    p.chainNext = 0;
    p.chainGrace = 0;
  }

  private resetCombo(reason: string): void {
    if (this.combo > 0) this.emit('comboBreak', { detail: reason, amount: this.combo });
    this.combo = 0;
    this.comboTimer = 0;
  }

  private notePlayerAggression(): void {
    const dx = Math.abs(this.boss.x - this.player.x);
    const dy = Math.abs(this.boss.y - this.player.y);
    if (dx <= 200 && dy <= 110) {
      this.boss.pressureTicks = Math.max(this.boss.pressureTicks, 70);
    }
  }

  private startAttack(index: number): void {
    const p = this.player;
    const idx = clamp(index, 0, PLAYER.attacks.length - 1);
    p.state = 'attack';
    p.stateTick = 0;
    p.attackIndex = idx;
    p.hitApplied = false;
    p.attackResolved = false;
    p.queuedAttack = false;
    p.chainConfirmed = false;
    p.chainNext = 0;
    p.chainGrace = 0;
    p.knockVx = 0;
    this.emit('attackStart', { who: 'player', move: PLAYER.attacks[idx].id });
    this.notePlayerAggression();
  }

  private startDash(dir: Facing): void {
    const p = this.player;
    p.state = 'dash';
    p.stateTick = 0;
    p.dashDir = dir;
    p.facing = dir;
    p.attackResolved = true;
    p.queuedAttack = false;
    p.chainGrace = 0;
    p.chainNext = 0;
    p.knockVx = 0;
    this.emit('dashStart', { who: 'player', move: dir > 0 ? 'right' : 'left' });
  }

  private startRush(): void {
    const p = this.player;
    // Shoulder Rush always continues the dash direction (including a J buffered
    // late in the chord window and resolved after the dash ended), NOT the
    // auto-facing: dashing away from Lü Bu and pressing J must rush away even
    // though the sprite keeps facing him, and crossing him mid-chord must not
    // reverse the attack. `facing` still tracks the opponent every tick.
    p.rushDir = p.dashDir;
    p.state = 'rush';
    p.stateTick = 0;
    p.hitApplied = false;
    p.attackResolved = false;
    p.queuedAttack = false;
    p.chainConfirmed = false;
    p.chainNext = 0;
    p.chainGrace = 0;
    this.emit('rushStart', { who: 'player' });
    this.notePlayerAggression();
  }

  private startJump(): void {
    const p = this.player;
    p.state = 'jump';
    p.stateTick = 0;
    p.z = 0;
    p.vz = PLAYER.jump.velocity;
    p.hitApplied = false;
    p.attackResolved = true;
    p.queuedAttack = false;
    p.chainConfirmed = false;
    p.chainNext = 0;
    p.chainGrace = 0;
    p.knockVx = 0;
    this.emit('jumpStart', { who: 'player' });
  }

  private startJumpKick(moveX: number, moveY: number): void {
    const p = this.player;
    p.state = 'jumpKick';
    p.stateTick = 0;
    p.kickMoveX = moveX !== 0 ? Math.sign(moveX) : 0;
    p.kickMoveY = moveY !== 0 ? Math.sign(moveY) : 0;
    if (moveX !== 0) p.facing = moveX > 0 ? 1 : -1;
    p.kickHit = false;
    p.hitApplied = false;
    p.attackResolved = false;
    p.queuedAttack = false;
    p.chainConfirmed = false;
    p.chainNext = 0;
    p.chainGrace = 0;
    this.emit('jumpKickStart', { who: 'player' });
    this.notePlayerAggression();
  }

  private startBurst(): void {
    const p = this.player;
    p.state = 'burst';
    p.stateTick = 0;
    p.hitApplied = false;
    p.attackResolved = false;
    p.invulnTicks = PLAYER.burst.protectedTicks;
    p.wakeProtected = false;
    p.queuedAttack = false;
    p.chainConfirmed = false;
    p.chainNext = 0;
    p.chainGrace = 0;
    p.knockVx = 0;
    this.emit('burstStart', { who: 'player' });
    this.notePlayerAggression();
  }

  private playerStrikeSpec(kind: PlayerStrikeKind): PlayerStrikeSpec {
    const p = this.player;
    switch (kind) {
      case 'attack': {
        const a: AttackSpec = PLAYER.attacks[p.attackIndex];
        return { range: a.range, depth: a.depth, height: a.height, damage: a.damage, heavy: a.heavy, knockback: a.knockback };
      }
      case 'rush':
        return {
          range: PLAYER.rush.range,
          depth: PLAYER.rush.depth,
          height: PLAYER.rush.height,
          damage: PLAYER.rush.damage,
          heavy: PLAYER.rush.heavy,
          knockback: PLAYER.rush.knockback,
        };
      case 'jumpKick': {
        const k = PLAYER.jump.kick;
        return { range: k.range, depth: k.depth, height: k.height, damage: k.damage, heavy: false, knockback: k.knockback };
      }
      case 'burst':
        return {
          range: PLAYER.burst.range,
          depth: PLAYER.burst.depth,
          height: PLAYER.burst.height,
          damage: PLAYER.burst.damage,
          heavy: true,
          knockback: PLAYER.burst.knockback,
        };
    }
  }

  private playerStrikeMoveName(kind: PlayerStrikeKind): string {
    if (kind === 'attack') return PLAYER.attacks[this.player.attackIndex].id;
    return kind;
  }

  private playerActiveAttackMove(p: PlayerFighter): { start: number; end: number } | null {
    switch (p.state) {
      case 'attack': {
        const a = PLAYER.attacks[p.attackIndex];
        return { start: a.activeStart, end: a.activeEnd };
      }
      case 'rush':
        return { start: PLAYER.rush.activeStart, end: PLAYER.rush.activeEnd };
      case 'jumpKick': {
        const k = PLAYER.jump.kick;
        return { start: k.activeStart, end: k.activeEnd };
      }
      case 'burst':
        return { start: PLAYER.burst.activeStart, end: PLAYER.burst.activeEnd };
      default:
        return null;
    }
  }

  private advancePlayer(cmd: PlayerCommand): void {
    const p = this.player;
    const j = PLAYER.jump;
    const k = j.kick;

    switch (p.state) {
      case 'idle':
      case 'walk': {
        if (p.chainGrace > 0 && (cmd.moveX !== 0 || cmd.moveY !== 0)) {
          p.chainGrace = 0;
          p.chainNext = 0;
        }
        if (cmd.burst) {
          this.startBurst();
          break;
        }
        if (cmd.rush) {
          // A J press made during a dash resolves after the chord window; the
          // dash may already have ended, but the press still means Shoulder Rush.
          this.startRush();
          break;
        }
        if (cmd.dashDir !== 0 && p.dashCooldown <= 0) {
          this.startDash(cmd.dashDir > 0 ? 1 : -1);
          break;
        }
        if (cmd.jump) {
          this.startJump();
          break;
        }
        if (cmd.attack) {
          this.startAttack(p.chainGrace > 0 ? p.chainNext : 0);
          break;
        }
        const moving = this.movePlayer(cmd.moveX, cmd.moveY, PLAYER.walkSpeedX, PLAYER.walkSpeedY);
        const next = moving ? 'walk' : 'idle';
        if (next === p.state) p.stateTick++;
        else {
          p.state = next;
          p.stateTick = 0;
        }
        if (p.state === 'walk' && p.stateTick > 0 && p.stateTick % 16 === 0) {
          this.emit('step', { who: 'player', x: p.x, y: p.y });
        }
        break;
      }

      case 'dash': {
        if (cmd.burst) {
          this.startBurst();
          break;
        }
        if (cmd.attack || cmd.rush) {
          this.startRush();
          break;
        }
        p.stateTick++;
        p.x = clamp(p.x + p.dashDir * (PLAYER.dash.speed / 60), ARENA.left, ARENA.right);
        if (p.stateTick >= PLAYER.dash.ticks) {
          p.state = 'idle';
          p.stateTick = 0;
          p.dashCooldown = PLAYER.dash.cooldownTicks;
        }
        break;
      }

      case 'attack': {
        if (cmd.attack) p.queuedAttack = true;
        const spec = PLAYER.attacks[p.attackIndex];
        if (p.queuedAttack && p.chainConfirmed && p.attackIndex < PLAYER.attacks.length - 1 && p.stateTick >= spec.chainAt) {
          this.startAttack(p.attackIndex + 1);
          break;
        }
        p.stateTick++;
        if (p.stateTick >= spec.activeStart && p.stateTick < spec.activeEnd && !p.hitApplied) {
          this.pendingPlayerStrike = 'attack';
        }
        if (p.stateTick >= spec.total) {
          p.state = 'idle';
          p.stateTick = 0;
          if (p.chainConfirmed && p.attackIndex < PLAYER.attacks.length - 1) {
            p.chainGrace = PLAYER.chainGraceTicks;
            p.chainNext = p.attackIndex + 1;
          } else {
            p.chainGrace = 0;
            p.chainNext = 0;
          }
          p.queuedAttack = false;
          p.chainConfirmed = false;
        }
        break;
      }

      case 'rush': {
        p.stateTick++;
        const rs = PLAYER.rush;
        if (p.stateTick >= rs.activeStart && p.stateTick < rs.activeEnd) {
          p.x = clamp(p.x + p.rushDir * (rs.speed / 60), ARENA.left, ARENA.right);
          if (!p.hitApplied) this.pendingPlayerStrike = 'rush';
        }
        if (p.stateTick >= rs.total) {
          p.state = 'idle';
          p.stateTick = 0;
        }
        break;
      }

      case 'jump': {
        if (cmd.attack) {
          this.startJumpKick(cmd.moveX, cmd.moveY);
          break;
        }
        if (cmd.moveX !== 0 || cmd.moveY !== 0) {
          const norm = cmd.moveX !== 0 && cmd.moveY !== 0 ? Math.SQRT1_2 : 1;
          if (cmd.moveX !== 0) {
            p.facing = cmd.moveX > 0 ? 1 : -1;
            p.x = clamp(p.x + Math.sign(cmd.moveX) * (j.airSpeedX / 60) * norm, ARENA.left, ARENA.right);
          }
          if (cmd.moveY !== 0) {
            p.y = clamp(p.y + Math.sign(cmd.moveY) * (j.airSpeedY / 60) * norm, ARENA.depthMin, ARENA.depthMax);
          }
        }
        p.stateTick++;
        const landed = this.applyPlayerAirPhysics();
        if (landed) this.enterPlayerLand();
        break;
      }

      case 'jumpKick': {
        p.stateTick++;
        const lungeTicks = k.lungeTicks;
        if (p.stateTick <= lungeTicks && (p.kickMoveX !== 0 || p.kickMoveY !== 0)) {
          const norm = p.kickMoveX !== 0 && p.kickMoveY !== 0 ? Math.SQRT1_2 : 1;
          if (p.kickMoveX !== 0) p.x = clamp(p.x + p.kickMoveX * (k.lungeSpeedX / 60) * norm, ARENA.left, ARENA.right);
          if (p.kickMoveY !== 0) p.y = clamp(p.y + p.kickMoveY * (k.lungeSpeedY / 60) * norm, ARENA.depthMin, ARENA.depthMax);
        }
        if (p.stateTick >= k.activeStart && p.stateTick < k.activeEnd && p.z > 4 && !p.hitApplied) {
          this.pendingPlayerStrike = 'jumpKick';
        }
        const landed = this.applyPlayerAirPhysics();
        if (landed) {
          if (!p.hitApplied && !p.attackResolved) this.markPlayerMiss('jumpKick');
          this.enterPlayerLand();
        }
        break;
      }

      case 'land': {
        p.stateTick++;
        if (p.stateTick >= j.landTicks) {
          p.state = 'idle';
          p.stateTick = 0;
        }
        break;
      }

      case 'burst': {
        p.stateTick++;
        const b = PLAYER.burst;
        if (p.stateTick >= b.activeStart && p.stateTick < b.activeEnd && !p.hitApplied) {
          this.pendingPlayerStrike = 'burst';
        }
        if (p.stateTick >= b.total) {
          p.state = 'idle';
          p.stateTick = 0;
        }
        break;
      }

      case 'hit': {
        p.stateTick++;
        p.x = clamp(p.x + p.knockVx, ARENA.left, ARENA.right);
        p.knockVx *= 0.86;
        if (Math.abs(p.knockVx) < 0.04) p.knockVx = 0;
        if (p.stateTick >= PLAYER.hitTicks) {
          p.state = 'idle';
          p.stateTick = 0;
        }
        break;
      }

      case 'knockdown': {
        p.stateTick++;
        p.x = clamp(p.x + p.knockVx, ARENA.left, ARENA.right);
        p.knockVx *= 0.84;
        if (Math.abs(p.knockVx) < 0.04) p.knockVx = 0;
        if (p.stateTick >= PLAYER.knockdownTicks) {
          p.state = 'getup';
          p.stateTick = 0;
          p.downedByThrow = false;
          this.emit('getup', { who: 'player' });
        }
        break;
      }

      case 'getup': {
        p.stateTick++;
        if (p.stateTick >= PLAYER.getupTicks) {
          p.state = 'idle';
          p.stateTick = 0;
        }
        break;
      }

      case 'grabbed': {
        p.stateTick++;
        // Position is held by Lü Bu in advanceBoss(); safety escape if the hold vanished.
        if (this.boss.state !== 'grabHold' && !(this.boss.state === 'throw' && !this.boss.grabReleaseDone)) {
          p.state = 'idle';
          p.stateTick = 0;
        }
        break;
      }

      case 'thrown': {
        p.stateTick++;
        p.x = clamp(p.x + p.throwVx, ARENA.left, ARENA.right);
        const f = Math.min(1, p.stateTick / BOSS.grab.flightTicks);
        p.z = 4 * BOSS.grab.arcHeight * f * (1 - f);
        if (p.stateTick >= BOSS.grab.flightTicks) {
          p.z = 0;
          p.vz = 0;
          p.throwVx = 0;
          this.resetCombo('thrown');
          this.resetPlayerChain();
          this.emit('throwLand', { who: 'player', damage: BOSS.grab.landingDamage, x: p.x, y: p.y });
          p.hp = Math.max(0, p.hp - BOSS.grab.landingDamage);
          if (p.hp > 0) {
            p.state = 'knockdown';
            p.stateTick = 0;
            p.downedByThrow = true;
            p.invulnTicks = PLAYER.knockdownTicks + PLAYER.getupTicks + PLAYER.wakeExtraTicks;
            p.wakeProtected = true;
            p.knockVx = 0;
            this.emit('knockdown', { who: 'player', move: 'throw' });
          } else {
            p.state = 'defeat';
            p.stateTick = 0;
          }
        }
        break;
      }

      case 'victory':
      case 'defeat':
        break;
    }
  }

  /** Returns true when the player lands during this tick. */
  private applyPlayerAirPhysics(): boolean {
    const p = this.player;
    p.z += p.vz;
    p.vz -= PLAYER.jump.gravity;
    if (p.z <= 0 && p.vz < 0) {
      p.z = 0;
      p.vz = 0;
      return true;
    }
    return false;
  }

  private enterPlayerLand(): void {
    const p = this.player;
    p.z = 0;
    p.vz = 0;
    p.state = 'land';
    p.stateTick = 0;
    this.emit('land', { who: 'player', x: p.x, y: p.y });
  }

  private markPlayerMiss(kind: PlayerStrikeKind): void {
    const p = this.player;
    if (p.attackResolved) return;
    p.attackResolved = true;
    p.queuedAttack = false;
    p.chainConfirmed = false;
    p.chainNext = 0;
    p.chainGrace = 0;
    this.emit('attackMiss', { who: 'player', move: this.playerStrikeMoveName(kind) });
    this.resetCombo('miss');
  }

  // ──────────────────────────────────────────────────────────────────────
  // Lü Bu
  // ──────────────────────────────────────────────────────────────────────

  private enterBossNeutral(gap: readonly [number, number] = SHORT_NEUTRAL_GAP): void {
    const b = this.boss;
    b.state = 'idle';
    b.stateTick = 0;
    b.decisionTimer = this.rng.int(gap[0], gap[1]);
    b.guardActive = false;
    b.telegraph = null;
    b.lockedMove = null;
    b.hitApplied = false;
    b.grabLanded = false;
    b.grabReleaseDone = false;
    b.rushStopAfter = -1;
    b.rushEndPending = false;
    b.spinRecoverEmitted = false;
  }

  private bossApproach(dx: number, dy: number): void {
    const b = this.boss;
    const speedMul = this.phase === 3 ? BOSS.phase3SpeedBonus : 1;
    let moved = false;
    const stopDist = 150;
    if (Math.abs(dx) > stopDist) {
      b.x = clamp(b.x + Math.sign(dx) * (BOSS.walkSpeedX * speedMul) / 60, ARENA.left, ARENA.right);
      moved = true;
    }
    if (Math.abs(dy) > 7) {
      b.y = clamp(b.y + Math.sign(dy) * (BOSS.walkSpeedY * speedMul) / 60, ARENA.depthMin, ARENA.depthMax);
      moved = true;
    }
    const next: BossState = moved ? 'walk' : 'idle';
    if (next === b.state) b.stateTick++;
    else {
      b.state = next;
      b.stateTick = 0;
    }
    if (b.state === 'walk' && b.stateTick > 0 && b.stateTick % 22 === 0) {
      this.emit('bossStep', { who: 'boss', x: b.x, y: b.y });
    }
  }

  private advanceBossNeutral(): void {
    const b = this.boss;
    const p = this.player;
    if (b.pendingPhaseShifts > 0) {
      this.startPhaseShift();
      return;
    }
    if (this.bossAiFrozen) {
      b.stateTick++;
      return;
    }
    const dx = p.x - b.x;
    const dy = p.y - b.y;
    const dist = Math.abs(dx);
    if (dx !== 0) b.facing = dx > 0 ? 1 : -1;

    if (b.decisionTimer > 0) {
      b.decisionTimer--;
      this.bossApproach(dx, dy);
      return;
    }

    const move = this.chooseBossMove(dist, dy);
    if (move) {
      this.startBossMove(move);
      return;
    }
    b.decisionTimer = 6;
    this.bossApproach(dx, dy);
  }

  private playerIsThreateningBoss(dist: number): boolean {
    const p = this.player;
    if (p.state === 'attack' || p.state === 'rush' || p.state === 'jumpKick' || p.state === 'burst') {
      return dist <= 260;
    }
    return false;
  }

  private playerCanBeGrabbed(): boolean {
    const p = this.player;
    if (p.z > 0.5 || p.invulnTicks > 0) return false;
    return !['knockdown', 'getup', 'grabbed', 'thrown', 'defeat', 'victory'].includes(p.state);
  }

  private eligibleBossMoves(dist: number, dy: number): Array<{ move: BossMove; weight: number }> {
    const b = this.boss;
    const phase = this.phase;
    const out: Array<{ move: BossMove; weight: number }> = [];

    if (dist <= 238 && Math.abs(dy) <= 66) {
      out.push({ move: 'broadSwing', weight: phase === 1 ? 46 : phase === 2 ? 39 : 38 });
    }
    if (b.guardCooldown <= 0 && dist <= 280) {
      const reactive = this.playerIsThreateningBoss(dist) ? 22 : 0;
      out.push({ move: 'guard', weight: (phase === 1 ? 16 : phase === 2 ? 12 : 8) + reactive });
    }
    if (b.rushCooldown <= 0 && dist >= 150 && dist <= 440) {
      out.push({ move: 'rush', weight: phase === 1 ? 34 : phase === 2 ? 32 : 36 });
    }
    if (
      phase >= 2 &&
      b.grabCooldown <= 0 &&
      dist <= BOSS.grab.range + 6 &&
      Math.abs(dy) <= BOSS.grab.depth + 14 &&
      this.playerCanBeGrabbed() &&
      this.grabLandsSafely()
    ) {
      out.push({ move: 'grab', weight: phase === 2 ? 44 : 42 });
    }
    if (
      phase >= 3 &&
      b.spinCooldown <= 0 &&
      b.pressureTicks > 0 &&
      dist <= BOSS.spin.radiusX + 14 &&
      Math.abs(dy) <= 76
    ) {
      out.push({ move: 'spin', weight: 58 });
    }
    return out;
  }

  private chooseBossMove(dist: number, dy: number): BossMove | null {
    const b = this.boss;
    const forbidden: BossMove | null =
      b.lastMoves.length >= 2 && b.lastMoves[0] === b.lastMoves[1] ? b.lastMoves[0] : null;
    const candidates = this.eligibleBossMoves(dist, dy).filter((c) => c.move !== forbidden);
    if (candidates.length === 0) return null;
    let total = 0;
    for (const c of candidates) total += c.weight;
    let roll = this.rng.next() * total;
    let chosen = candidates[candidates.length - 1];
    for (const c of candidates) {
      roll -= c.weight;
      if (roll <= 0) {
        chosen = c;
        break;
      }
    }
    b.lastMoves.push(chosen.move);
    if (b.lastMoves.length > 2) b.lastMoves.shift();
    return chosen.move;
  }

  private startBossMove(move: BossMove): void {
    const b = this.boss;
    const p = this.player;
    const lockedFacing: Facing = p.x >= b.x ? 1 : -1;
    b.lockedMove = move;
    b.attackDir = lockedFacing;
    b.hitApplied = false;
    b.guardActive = false;
    b.grabLanded = false;
    b.grabReleaseDone = false;
    b.knockVx = 0;
    b.telegraph = null;
    b.stateTick = 0;
    b.facing = lockedFacing;
    this.emit('aiMove', { who: 'boss', move });

    switch (move) {
      case 'broadSwing':
        b.state = 'broadSwing';
        b.telegraph = {
          kind: 'broadSwing',
          total: BOSS.broadSwing.windup,
          x: b.x,
          y: b.y,
          facing: lockedFacing,
          range: BOSS.broadSwing.range,
          depth: BOSS.broadSwing.depth,
        };
        this.emit('broadSwingWindup', { who: 'boss', x: b.x, y: b.y });
        break;
      case 'guard':
        b.state = 'guard';
        b.guardActive = false;
        b.guardCooldown = BOSS.guard.cooldown + BOSS.guard.total;
        b.telegraph = { kind: 'guard', total: BOSS.guard.total, x: b.x, y: b.y, facing: lockedFacing };
        this.emit('guardStart', { who: 'boss' });
        break;
      case 'rush':
        b.state = 'rushWindup';
        b.rushDir = lockedFacing;
        b.rushLaneY = b.y;
        b.rushStartX = b.x;
        b.rushTraveled = 0;
        b.rushEndPending = false;
        b.rushStopAfter = -1;
        b.rushWallEmitted = false;
        b.telegraph = {
          kind: 'rush',
          total: BOSS.rush.windup,
          x: b.x,
          y: b.y,
          facing: lockedFacing,
          rushTravel: BOSS.rush.maxTravel,
          depth: BOSS.rush.depth,
          range: BOSS.rush.hitReachFront,
        };
        this.emit('rushWindup', { who: 'boss', x: b.x, y: b.y });
        break;
      case 'grab':
        b.state = 'grabWindup';
        b.telegraph = {
          kind: 'grab',
          total: BOSS.grab.windup,
          x: b.x,
          y: b.y,
          facing: lockedFacing,
          range: BOSS.grab.range,
          depth: BOSS.grab.depth,
        };
        this.emit('grabWindup', { who: 'boss', x: b.x, y: b.y });
        break;
      case 'spin':
        b.state = 'spinWindup';
        b.spinRecoverEmitted = false;
        b.telegraph = {
          kind: 'spin',
          total: BOSS.spin.windup,
          x: b.x,
          y: b.y,
          facing: lockedFacing,
          radiusX: BOSS.spin.radiusX,
          radiusY: BOSS.spin.radiusY,
        };
        this.emit('spinWindup', { who: 'boss', x: b.x, y: b.y });
        break;
    }
  }

  private startPhaseShift(): void {
    const b = this.boss;
    b.pendingPhaseShifts = Math.max(0, b.pendingPhaseShifts - 1);
    b.state = 'phaseShift';
    b.stateTick = 0;
    b.guardActive = false;
    b.telegraph = null;
    b.lockedMove = null;
    b.hitApplied = false;
    b.knockVx = 0;
    this.emit('phaseShiftStart', { who: 'boss', phase: this.phase });
  }

  private enterBossRushRecover(): void {
    const b = this.boss;
    b.state = 'rushRecover';
    b.stateTick = 0;
    b.telegraph = null;
    b.rushEndPending = false;
    b.rushStopAfter = -1;
    b.rushCooldown = 24;
    this.emit('rushRecover', { who: 'boss' });
  }

  private advanceBoss(): void {
    const b = this.boss;
    const p = this.player;

    switch (b.state) {
      case 'idle':
      case 'walk': {
        this.advanceBossNeutral();
        break;
      }

      case 'broadSwing': {
        b.stateTick++;
        const spec = BOSS.broadSwing;
        if (b.stateTick === spec.windup) {
          this.pendingBossStrike = 'broadSwing';
          this.emit('attackSwing', { who: 'boss', move: 'broadSwing' });
        }
        if (b.stateTick >= spec.activeEnd && b.telegraph) {
          b.telegraph = null;
        }
        if (b.stateTick >= spec.total) {
          this.enterBossNeutral(BOSS.idleGapTicks[this.phase]);
        }
        break;
      }

      case 'guard': {
        b.stateTick++;
        const g = BOSS.guard;
        if (b.stateTick === g.raise) {
          b.guardActive = true;
        }
        if (b.stateTick === g.lowerAt) {
          b.guardActive = false;
          this.emit('guardEnd', { who: 'boss' });
        }
        if (b.stateTick >= g.total) {
          b.guardActive = false;
          this.enterBossNeutral(SHORT_NEUTRAL_GAP);
        }
        break;
      }

      case 'rushWindup': {
        b.stateTick++;
        if (b.stateTick >= BOSS.rush.windup) {
          b.state = 'rushCharge';
          b.stateTick = 0;
          b.telegraph = null;
          b.hitApplied = false;
          b.rushTraveled = 0;
          b.rushStartX = b.x;
          b.rushEndPending = false;
          b.rushStopAfter = -1;
          b.rushWallEmitted = false;
          this.emit('rushCharge', { who: 'boss', x: b.x, y: b.y });
        }
        break;
      }

      case 'rushCharge': {
        if (b.hitApplied) {
          b.rushStopAfter--;
          if (b.rushStopAfter <= 0) this.enterBossRushRecover();
          break;
        }
        if (b.rushEndPending) {
          this.enterBossRushRecover();
          break;
        }
        b.stateTick++;
        const stepDist = BOSS.rush.speed / 60;
        const remaining = BOSS.rush.maxTravel - b.rushTraveled;
        const desired = Math.min(stepDist, remaining);
        const oldX = b.x;
        const targetX = clamp(b.x + b.rushDir * desired, ARENA.left, ARENA.right);
        const actual = Math.abs(targetX - oldX);
        b.x = targetX;
        b.rushTraveled += actual;
        const hitWall = actual < desired - 0.001;
        if (hitWall && !b.rushWallEmitted) {
          b.rushWallEmitted = true;
          this.emit('rushWall', { who: 'boss', x: b.x, y: b.y });
        }
        this.pendingBossStrike = 'rush';
        if (b.rushTraveled >= BOSS.rush.maxTravel - 0.001 || hitWall) {
          b.rushEndPending = true;
        }
        break;
      }

      case 'rushRecover': {
        b.stateTick++;
        if (b.stateTick >= BOSS.rush.recover) {
          this.enterBossNeutral(BOSS.idleGapTicks[this.phase]);
        }
        break;
      }

      case 'grabWindup': {
        b.stateTick++;
        if (b.stateTick === BOSS.grab.windup) {
          this.pendingBossStrike = 'grab';
        }
        break;
      }

      case 'grabHold': {
        b.stateTick++;
        if (p.state === 'grabbed') {
          p.x = clamp(b.x + b.attackDir * BOSS.grab.holdOffset, ARENA.left, ARENA.right);
          p.y = b.y;
        }
        if (b.stateTick >= BOSS.grab.hold) {
          b.state = 'throw';
          b.stateTick = 0;
          b.grabReleaseDone = false;
        }
        break;
      }

      case 'throw': {
        b.stateTick++;
        if (!b.grabReleaseDone) {
          if (p.state === 'grabbed') {
            p.x = clamp(b.x + b.attackDir * BOSS.grab.holdOffset, ARENA.left, ARENA.right);
            p.y = b.y;
          }
          if (b.stateTick >= BOSS.grab.releaseTick) {
            this.releaseThrownPlayer();
          }
        }
        if (b.stateTick >= BOSS.grab.throwTotal) {
          b.grabCooldown = Math.max(b.grabCooldown, 70);
          this.enterBossNeutral(BOSS.idleGapTicks[this.phase]);
        }
        break;
      }

      case 'grabRecover': {
        b.stateTick++;
        if (b.stateTick >= BOSS.grab.missRecover) {
          this.enterBossNeutral(BOSS.idleGapTicks[this.phase]);
        }
        break;
      }

      case 'spinWindup': {
        b.stateTick++;
        if (b.stateTick >= BOSS.spin.windup) {
          b.state = 'spin';
          b.stateTick = 0;
          b.hitApplied = false;
          b.spinRecoverEmitted = false;
          b.telegraph = null;
          this.emit('spinActive', { who: 'boss', x: b.x, y: b.y });
        }
        break;
      }

      case 'spin': {
        b.stateTick++;
        const s = BOSS.spin;
        if (b.stateTick >= s.activeStart && b.stateTick < s.activeEnd && !b.hitApplied) {
          this.pendingBossStrike = 'spin';
        }
        if (b.stateTick >= s.activeEnd && !b.spinRecoverEmitted) {
          b.spinRecoverEmitted = true;
          this.emit('spinRecover', { who: 'boss' });
        }
        if (b.stateTick >= s.total) {
          b.spinCooldown = s.cooldown;
          this.enterBossNeutral(BOSS.idleGapTicks[this.phase]);
        }
        break;
      }

      case 'phaseShift': {
        b.stateTick++;
        if (b.stateTick >= BOSS.phaseShiftTicks) {
          this.emit('phaseShiftEnd', { who: 'boss', phase: this.phase });
          this.enterBossNeutral([14, 24]);
        }
        break;
      }

      case 'hit': {
        b.stateTick++;
        b.x = clamp(b.x + b.knockVx, ARENA.left, ARENA.right);
        b.knockVx *= 0.84;
        if (Math.abs(b.knockVx) < 0.04) b.knockVx = 0;
        if (b.stateTick >= BOSS.hitTicks) {
          this.enterBossNeutral(HITSTUN_NEUTRAL_GAP);
        }
        break;
      }

      case 'knockdown': {
        b.stateTick++;
        b.x = clamp(b.x + b.knockVx, ARENA.left, ARENA.right);
        b.knockVx *= 0.84;
        if (Math.abs(b.knockVx) < 0.04) b.knockVx = 0;
        if (b.stateTick >= BOSS.knockdownTicks) {
          b.state = 'getup';
          b.stateTick = 0;
          this.emit('getup', { who: 'boss' });
        }
        break;
      }

      case 'getup': {
        b.stateTick++;
        if (b.stateTick >= BOSS.getupTicks) {
          this.enterBossNeutral(HITSTUN_NEUTRAL_GAP);
        }
        break;
      }

      case 'victory':
      case 'defeat':
        break;
    }
  }

  private releaseThrownPlayer(): void {
    const b = this.boss;
    const p = this.player;
    b.grabReleaseDone = true;
    p.state = 'thrown';
    p.stateTick = 0;
    p.z = 0;
    p.vz = 0;
    p.knockVx = 0;
    p.throwVx = b.attackDir * (BOSS.grab.knockbackSpeed / 60);
    p.facing = b.attackDir === 1 ? -1 : 1; p.rushDir = p.facing;
    p.attackResolved = true;
    this.resetPlayerChain();
    this.emit('grabRelease', { who: 'boss', x: b.x, y: b.y });
  }

  // ──────────────────────────────────────────────────────────────────────
  // Strike resolution
  // ──────────────────────────────────────────────────────────────────────

  private resolveStrikes(): void {
    const p = this.player;
    const b = this.boss;

    // A player attack whose active window has passed without a hit is a miss.
    const active = this.playerActiveAttackMove(p);
    if (active && !p.hitApplied && !p.attackResolved && p.stateTick >= active.end) {
      const kind: PlayerStrikeKind =
        p.state === 'attack' ? 'attack' : (p.state as PlayerStrikeKind);
      this.markPlayerMiss(kind);
    }

    if (this.pendingPlayerStrike) {
      this.resolvePlayerStrike(this.pendingPlayerStrike);
    }

    if (this.pendingBossStrike) {
      const kind = this.pendingBossStrike;
      const stillValid =
        (kind === 'broadSwing' && b.state === 'broadSwing') ||
        (kind === 'rush' && b.state === 'rushCharge') ||
        (kind === 'spin' && b.state === 'spin') ||
        (kind === 'grab' && b.state === 'grabWindup');
      if (stillValid) {
        switch (kind) {
          case 'broadSwing':
            this.resolveBroadSwing();
            break;
          case 'rush':
            this.resolveRush();
            break;
          case 'spin':
            this.resolveSpin();
            break;
          case 'grab':
            this.resolveGrab();
            break;
        }
      }
    }

    const playerDead = p.hp <= 0;
    const bossDead = b.hp <= 0;
    if (playerDead || bossDead) {
      const outcome: DuelResult = playerDead && bossDead ? 'draw' : bossDead ? 'victory' : 'defeat';
      this.finishDuel(outcome);
    }
  }

  private resolvePlayerStrike(kind: PlayerStrikeKind): void {
    const p = this.player;
    const b = this.boss;
    const spec = this.playerStrikeSpec(kind);

    // Shoulder Rush keeps the direction locked when it started; all other
    // strikes face the opponent via the per-tick mutual-facing rule.
    const strikeDir = kind === 'rush' ? p.rushDir : p.facing;
    const forward = (b.x - p.x) * strikeDir;
    const dy = Math.abs(b.y - p.y);
    // Shoulder Rush only strikes along its locked dash direction: a target
    // already passed (behind the rusher) must not be hit by the generic -18 px
    // overlap allowance. Other strikes keep that small tolerance.
    const backReach = kind === 'rush' ? 0 : -18;
    if (kind === 'burst') {
      // Dragon Burst is a spinning strike: its footprint is a 360-degree
      // ellipse (full weapon reach on both sides, half-depth front and back).
      const ex = (b.x - p.x) / spec.range;
      const ey = (b.y - p.y) / spec.depth;
      if (ex * ex + ey * ey > 1) return;
    } else if (forward < backReach || forward > spec.range || dy > spec.depth) {
      return;
    }
    if (b.invulnTicks > 0) return;

    const move = this.playerStrikeMoveName(kind);

    // Guard blocks frontal attacks only. Dragon Burst is radial, so it is
    // blocked only when Guan Yu is on Lü Bu's guarded side.
    const inFrontOfGuard = (p.x - b.x) * b.attackDir >= -12;
    if (b.state === 'guard' && b.guardActive && inFrontOfGuard) {
      p.hitApplied = true;
      p.attackResolved = true;
      p.queuedAttack = false;
      p.chainConfirmed = false;
      p.chainNext = 0;
      p.chainGrace = 0;
      this.emit('attackBlocked', { who: 'player', move, x: b.x, y: b.y });
      this.resetCombo('block');
      return;
    }

    p.hitApplied = true;
    p.kickHit = true;

    const damage = Math.min(spec.damage, b.hp);
    b.hp = Math.max(0, b.hp - spec.damage);
    this.boss.pressureTicks = 140;

    if (kind === 'attack') {
      p.chainConfirmed = true;
      p.chainNext = p.attackIndex < PLAYER.attacks.length - 1 ? p.attackIndex + 1 : 0;
      if (p.chainNext === 0) p.queuedAttack = false;
    }

    this.combo++;
    if (this.combo > this.bestCombo) this.bestCombo = this.combo;
    this.comboTimer = PLAYER.comboIdleTicks;

    if (kind === 'burst') {
      const cost = Math.min(PLAYER.burst.selfCost, Math.max(0, p.hp - 1));
      if (cost > 0) {
        p.hp -= cost;
        this.emit('burstCost', { who: 'player', amount: cost });
      }
    }

    this.emit('hit', {
      who: 'boss',
      move,
      damage,
      heavy: spec.heavy,
      amount: this.combo,
      x: b.x,
      y: b.y - 120,
    });

    if (b.hp > 0) this.afterBossDamage();

    if (b.hp > 0 && spec.heavy) {
      this.knockdownBoss(strikeDir, spec.knockback);
    } else if (b.hp > 0 && (b.state === 'idle' || b.state === 'walk' || b.state === 'hit')) {
      b.state = 'hit';
      b.stateTick = 0;
      b.telegraph = null;
      b.lockedMove = null;
      b.guardActive = false;
      b.knockVx = strikeDir * (spec.knockback / 60) * 0.55;
      b.hitApplied = false;
      b.grabLanded = false;
    }
  }

  private afterBossDamage(): void {
    const b = this.boss;
    if (b.hp <= 0) return;
    const ratio = b.hp / MAX_HP.boss;
    const newPhase: 1 | 2 | 3 = ratio > 0.6 ? 1 : ratio > 0.3 ? 2 : 3;
    if (newPhase <= this.phase) return;
    for (let next = this.phase + 1; next <= newPhase; next++) {
      this.thresholdsHit[next - 2] = true;
      b.pendingPhaseShifts++;
      this.emit('phaseChange', { who: 'boss', phase: next, amount: ratio });
    }
    this.phase = newPhase;
  }

  private knockdownBoss(direction: Facing, knockback: number): void {
    const b = this.boss;
    b.state = 'knockdown';
    b.stateTick = 0;
    b.invulnTicks = BOSS.knockdownTicks + BOSS.getupTicks + BOSS.wakeExtraTicks;
    b.wakeProtected = true;
    b.guardActive = false;
    b.telegraph = null;
    b.lockedMove = null;
    b.hitApplied = false;
    b.grabLanded = false;
    b.rushEndPending = false;
    b.knockVx = direction * (knockback / 60) * 0.72;
    this.emit('knockdown', { who: 'boss', x: b.x, y: b.y });
  }

  private damagePlayer(
    amount: number,
    direction: Facing,
    knockback: number,
    knockdown: boolean,
    move: string,
  ): void {
    const p = this.player;
    this.resetCombo('player-hit');
    this.resetPlayerChain();
    p.attackResolved = true;
    p.queuedAttack = false;
    p.hitApplied = false;
    p.kickHit = false;

    const dealt = Math.min(amount, p.hp);
    p.hp = Math.max(0, p.hp - amount);
    this.emit('hit', {
      who: 'player',
      move,
      damage: dealt,
      heavy: knockdown,
      x: p.x,
      y: p.y - 110,
    });

    p.z = 0;
    p.vz = 0;
    p.knockVx = direction * (knockback / 60);

    if (knockdown) {
      p.state = 'knockdown';
      p.stateTick = 0;
      p.downedByThrow = false;
      p.invulnTicks = PLAYER.knockdownTicks + PLAYER.getupTicks + PLAYER.wakeExtraTicks;
      p.wakeProtected = true;
      p.knockVx *= 0.8;
      this.emit('knockdown', { who: 'player', move });
    } else {
      p.state = 'hit';
      p.stateTick = 0;
    }
  }

  private resolveBroadSwing(): void {
    const b = this.boss;
    const p = this.player;
    const spec = BOSS.broadSwing;
    if (p.invulnTicks > 0 || this.playerUnhittable()) return;
    if (!pointInZone(broadSwingZone(b.x, b.y, b.attackDir), p.x, p.y) || p.z > spec.height) return;
    b.hitApplied = true;
    this.damagePlayer(spec.damage, b.attackDir, spec.knockback, false, 'broadSwing');
  }

  private resolveRush(): void {
    const b = this.boss;
    const p = this.player;
    const spec = BOSS.rush;
    if (b.hitApplied) return;
    if (p.invulnTicks > 0 || this.playerUnhittable()) return;
    const rel = (p.x - b.x) * b.rushDir;
    const dy = Math.abs(p.y - b.rushLaneY);
    if (rel < -spec.hitReachBack || rel > spec.hitReachFront || dy > spec.depth || p.z > spec.height) return;
    b.hitApplied = true;
    b.rushStopAfter = spec.stopAfterHitTicks;
    this.damagePlayer(spec.damage, b.rushDir, spec.knockback, false, 'rush');
  }

  private resolveSpin(): void {
    const b = this.boss;
    const p = this.player;
    const spec = BOSS.spin;
    if (b.hitApplied) return;
    if (p.invulnTicks > 0 || this.playerUnhittable()) return;
    const dx = p.x - b.x;
    if (!pointInZone(spinZone(b.x, b.y), p.x, p.y) || p.z > spec.height) return;
    b.hitApplied = true;
    this.damagePlayer(spec.damage, signOr(dx, b.attackDir), spec.knockback, true, 'spin');
  }

  private resolveGrab(): void {
    const b = this.boss;
    const p = this.player;
    const valid = this.playerCanBeGrabbed();
    if (valid && pointInZone(grabZone(b.x, b.y, b.attackDir), p.x, p.y)) {
      b.grabLanded = true;
      b.state = 'grabHold';
      b.stateTick = 0;
      b.telegraph = null;
      b.lockedMove = 'grab';
      b.hitApplied = false;
      b.grabCooldown = Math.max(b.grabCooldown, 50);

      this.resetCombo('grabbed');
      this.resetPlayerChain();
      p.state = 'grabbed';
      p.stateTick = 0;
      p.z = 0;
      p.vz = 0;
      p.knockVx = 0;
      p.throwVx = 0;
      p.invulnTicks = 0;
      p.wakeProtected = false;
      p.attackResolved = true;
      p.hitApplied = false;
      p.x = clamp(b.x + b.attackDir * BOSS.grab.holdOffset, ARENA.left, ARENA.right);
      p.y = b.y;
      this.emit('grabConnect', { who: 'boss', x: b.x, y: b.y });
    } else {
      if (b.state === 'grabWindup') {
        b.state = 'grabRecover';
        b.stateTick = 0;
        b.telegraph = null;
        b.lockedMove = null;
        b.grabCooldown = Math.max(b.grabCooldown, 55);
        this.emit('grabMiss', { who: 'boss', x: b.x, y: b.y });
      }
    }
  }

  private playerUnhittable(): boolean {
    const s = this.player.state;
    return s === 'knockdown' || s === 'getup' || s === 'grabbed' || s === 'thrown' || s === 'defeat' || s === 'victory';
  }

  // ──────────────────────────────────────────────────────────────────────
  // End of duel
  // ──────────────────────────────────────────────────────────────────────

  private finishDuel(outcome: Exclude<DuelResult, null>): void {
    if (this.result) return;
    const p = this.player;
    const b = this.boss;
    this.result = outcome;
    this.winner = outcome === 'victory' ? 'player' : outcome === 'defeat' ? 'boss' : null;
    this.resultDelayTicks = 0;
    this.pendingPlayerStrike = null;
    this.pendingBossStrike = null;
    this.comboTimer = 0;

    const playerDead = p.hp <= 0;
    const bossDead = b.hp <= 0;

    // Freeze every attack and clear combat flags.
    this.resetPlayerChain();
    p.knockVx = 0;
    p.throwVx = 0;
    p.z = 0;
    p.vz = 0;
    p.invulnTicks = 0;
    p.wakeProtected = false;
    p.downedByThrow = false;
    if (playerDead) {
      p.state = 'defeat';
      p.stateTick = 0;
    } else {
      p.state = 'idle';
      p.stateTick = 0;
      if (b.x !== p.x) p.facing = b.x > p.x ? 1 : -1;
    }

    b.guardActive = false;
    b.telegraph = null;
    b.lockedMove = null;
    b.pendingPhaseShifts = 0;
    b.knockVx = 0;
    b.rushEndPending = false;
    b.hitApplied = false;
    b.grabLanded = false;
    b.invulnTicks = 0;
    b.wakeProtected = false;
    if (bossDead) {
      b.state = 'defeat';
      b.stateTick = 0;
    } else {
      b.state = 'idle';
      b.stateTick = 0;
      if (p.x !== b.x) b.facing = p.x > b.x ? 1 : -1;
    }

    if (playerDead) this.emit('ko', { who: 'player' });
    if (bossDead) this.emit('ko', { who: 'boss' });
    this.emit('result', { detail: outcome, phase: this.phase });
  }
}
