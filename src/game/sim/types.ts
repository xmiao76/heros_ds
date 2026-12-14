/** Shared types for the pure 60 Hz combat simulation. */

export type FighterId = 'guanYu' | 'luBu';
export type DuelPhase = 'ready' | 'fighting' | 'ended';
export type Winner = 'guanYu' | 'luBu' | 'draw';
export type LuaFacing = 1 | -1;

export type GuanYuState =
  | 'idle'
  | 'walk'
  | 'dash'
  | 'rush'
  | 'attack'
  | 'jump'
  | 'jumpKick'
  | 'land'
  | 'burst'
  | 'hit'
  | 'launched'
  | 'down'
  | 'getup'
  | 'grabbed'
  | 'thrown'
  | 'victory'
  | 'defeat';

export type LuBuState =
  | 'idle'
  | 'walk'
  | 'guard'
  | 'attack'
  | 'hit'
  | 'launched'
  | 'down'
  | 'getup'
  | 'phaseShift'
  | 'victory'
  | 'defeat';

export type LuBuMoveId = 'broadSwing' | 'guard' | 'rollingRush' | 'grab' | 'spinningBreakaway';

/** High-level intent for one 60 Hz tick, produced by PlayerController. */
export interface PlayerIntent {
  moveX: -1 | 0 | 1;
  moveY: -1 | 0 | 1;
  /** Single K press (chord-resolved). */
  jump: boolean;
  /** Single J press (chord-resolved). */
  attack: boolean;
  /** J + K pressed together. */
  burst: boolean;
  /** Double-tap dash direction. */
  dash: -1 | 0 | 1;
}

export const NO_INTENT: PlayerIntent = Object.freeze({
  moveX: 0,
  moveY: 0,
  jump: false,
  attack: false,
  burst: false,
  dash: 0,
});

export interface SimEvent {
  type:
    | 'hit'
    | 'block'
    | 'miss'
    | 'burstCost'
    | 'jump'
    | 'land'
    | 'dash'
    | 'step'
    | 'knockdown'
    | 'getup'
    | 'telegraph'
    | 'guardStart'
    | 'guardEnd'
    | 'grabConnect'
    | 'grabMiss'
    | 'throwRelease'
    | 'throwLand'
    | 'phase'
    | 'burst'
    | 'ko';
  fighter?: FighterId;
  target?: FighterId;
  move?: string;
  amount?: number;
  blocked?: boolean;
  heavy?: boolean;
  x?: number;
  y?: number;
  z?: number;
  dir?: number;
  /** Extra numeric metadata (ticks, threshold, phase, side). */
  ticks?: number;
  phase?: number;
  side?: number;
  winner?: Winner;
}

/** Per-attack frame data for Guan Yu's four-hit chain. */
export interface ChainAttackDef {
  step: 1 | 2 | 3 | 4;
  ticks: number;
  hitTick: number;
  damage: number;
  reach: number;
  depth: number;
  hitstun: number;
  push: number;
  knockDown: boolean;
  /** forward lunge speed (px/s) during startup */
  lunge: number;
}

export interface GuanYuRuntime {
  x: number;
  y: number;
  z: number;
  vz: number;
  facing: LuaFacing;
  hp: number;
  state: GuanYuState;
  /** tick index inside the current state (0-based) */
  ticks: number;
  attackStep: number;
  attackResolved: boolean;
  attackHit: boolean;
  attackBlocked: boolean;
  queuedChain: boolean;
  /** last completed confirmed chain step (1..3) available for grace continuation */
  chainStep: number;
  chainGrace: number;
  dashDir: LuaFacing;
  rushResolved: boolean;
  rushHit: boolean;
  kickTicks: number;
  kickResolved: boolean;
  kickStarted: boolean;
  burstResolved: boolean;
  burstProtectUntil: number;
  wakeupUntil: number;
  hitstunTotal: number;
  kbVx: number;
  throwDamage: number;
  walkTicks: number;
  hitsLanded: number;
  hitsTaken: number;
}

export interface LuBuRuntime {
  x: number;
  y: number;
  /** visual hop height during knockdown launches (physics-driven; no jump actions) */
  z: number;
  facing: LuaFacing;
  hp: number;
  state: LuBuState;
  ticks: number;
  move: LuBuMoveId | null;
  moveTicks: number;
  moveDir: LuaFacing;
  rushTicks: number;
  rushRecoverStart: number;
  connectedHit: boolean;
  grabConnected: boolean;
  hitstunTotal: number;
  kbVx: number;
  vz: number;
  wakeupUntil: number;
  idleTicks: number;
  phase: 1 | 2 | 3;
  thresholds: { 60: boolean; 30: boolean };
  history: LuBuMoveId[];
  guardReadyAt: number;
  spinReadyAt: number;
  guardActive: boolean;
  closeTicks: number;
  lastPlayerHitAt: number;
  pendingPhaseShift: boolean;
  walkTicks: number;
  hitsLanded: number;
  hitsTaken: number;
}
