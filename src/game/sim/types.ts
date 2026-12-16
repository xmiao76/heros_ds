export type FighterId = 'player' | 'boss';
export type DuelResult = 'victory' | 'defeat' | 'draw' | null;

export type PlayerState =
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
  | 'knockdown'
  | 'getup'
  | 'grabbed'
  | 'thrown'
  | 'victory'
  | 'defeat';

export type BossMove = 'broadSwing' | 'guard' | 'rush' | 'grab' | 'spin';

export type BossState =
  | 'idle'
  | 'walk'
  | 'broadSwing'
  | 'guard'
  | 'rushWindup'
  | 'rushCharge'
  | 'rushRecover'
  | 'grabWindup'
  | 'grabHold'
  | 'grabRecover'
  | 'throw'
  | 'spinWindup'
  | 'spin'
  | 'hit'
  | 'knockdown'
  | 'getup'
  | 'phaseShift'
  | 'victory'
  | 'defeat';

/** High-level command produced by the input layer for one simulation tick. */
export interface PlayerCommand {
  moveX: number; // -1, 0 or 1
  moveY: number; // -1, 0 or 1
  attack: boolean; // J (ground attack, air→jump kick)
  jump: boolean; // K
  burst: boolean; // J+K chord
  rush: boolean; // a J press that landed while dashing (resolves even if the dash ended)
  dashDir: number; // -1, 0 or 1
}

export const NEUTRAL_COMMAND: PlayerCommand = Object.freeze({
  moveX: 0,
  moveY: 0,
  attack: false,
  jump: false,
  burst: false,
  rush: false,
  dashDir: 0,
});

export type DuelEventType =
  | 'attackStart'
  | 'attackSwing'
  | 'attackMiss'
  | 'attackBlocked'
  | 'rushStart'
  | 'rushHit'
  | 'jumpStart'
  | 'jumpKickStart'
  | 'land'
  | 'dashStart'
  | 'burstStart'
  | 'burstHit'
  | 'burstCost'
  | 'hit'
  | 'knockdown'
  | 'getup'
  | 'wakeProtectionEnd'
  | 'grabWindup'
  | 'grabConnect'
  | 'grabRelease'
  | 'grabMiss'
  | 'throwLand'
  | 'guardStart'
  | 'guardEnd'
  | 'broadSwingWindup'
  | 'rushWindup'
  | 'rushCharge'
  | 'rushWall'
  | 'rushRecover'
  | 'spinWindup'
  | 'spinActive'
  | 'spinRecover'
  | 'phaseChange'
  | 'phaseShiftStart'
  | 'phaseShiftEnd'
  | 'aiMove'
  | 'comboBreak'
  | 'comboExpire'
  | 'ko'
  | 'result'
  | 'victoryPose'
  | 'step'
  | 'bossStep';

export interface DuelEvent {
  tick: number;
  type: DuelEventType;
  who?: FighterId;
  move?: string;
  damage?: number;
  heavy?: boolean;
  x?: number;
  y?: number;
  phase?: number;
  amount?: number;
  detail?: string;
}

/** Serializable state exposed for HUD/tests/debug. */
export interface FighterView {
  id: FighterId;
  x: number;
  y: number;
  z: number;
  facing: number;
  hp: number;
  maxHp: number;
  state: PlayerState | BossState;
  stateTick: number;
  action: string;
  invulnerable: boolean;
  guardActive: boolean;
  airborne: boolean;
  downedByThrow?: boolean;
  /** Boss-only: locked Rolling Rush geometry, exposed for UI/tests. */
  rushDir?: number;
  rushLaneY?: number;
  rushStartX?: number;
  rushTraveled?: number;
}

export interface DuelView {
  tick: number;
  elapsedMs: number;
  result: DuelResult;
  resultDelayTicks: number;
  combo: number;
  bestCombo: number;
  phase: 1 | 2 | 3;
  thresholdsHit: [boolean, boolean];
  player: FighterView;
  boss: FighterView & { lockedMove: BossMove | null; telegraph: TelegraphView | null };
  canRetry: boolean;
}

export interface TelegraphView {
  kind: BossMove | 'phaseShift';
  ticksLeft: number;
  total: number;
  x: number;
  y: number;
  facing: number;
  progress: number;
  // locked geometry
  rushTravel?: number;
  radiusX?: number;
  radiusY?: number;
  range?: number;
  depth?: number;
}
