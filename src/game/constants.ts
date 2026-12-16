/**
 * Duel on Huarong Road — design constants.
 *
 * All combat timing is expressed in 60 Hz simulation ticks. Positions are in
 * the 1280×720 logical playfield; `x` runs left→right, `y` is ground depth
 * (top→bottom of the clearing) and `z` is height above the ground.
 */
export const TICK_HZ = 60;
export const TICK_MS = 1000 / TICK_HZ;

export const VIEW_W = 1280;
export const VIEW_H = 720;

/** Ground-plane bounds for both fighters' feet. */
export const ARENA = {
  left: 92,
  right: 1188,
  depthMin: 498,
  depthMax: 650,
  // Throw landings are clamped to this horizontal band so the wide lying
  // frames (~220 px each side of the pivot) stay fully inside the 1280px
  // stage. Central throws still travel the full 444 px separation.
  throwLandLeft: 232,
  throwLandRight: 1048,
};

export const START_POS = {
  player: { x: 424, y: 586 },
  boss: { x: 856, y: 592 },
} as const;

export const MAX_HP = {
  player: 100,
  boss: 600,
} as const;

/** Remaining-HP ratios at which Lü Bu enters phases II and III. */
export const PHASE_THRESHOLDS = [0.6, 0.3] as const;

export interface AttackSpec {
  id: string;
  damage: number;
  hitTick: number;
  activeStart: number;
  activeEnd: number;
  total: number;
  chainAt: number;
  range: number;
  depth: number;
  height: number;
  knockback: number;
  heavy: boolean;
}

export const PLAYER = {
  walkSpeedX: 218,
  walkSpeedY: 162,
  bodyRadius: 30,

  doubleTapTicks: 14,
  dash: {
    ticks: 18,
    speed: 540,
    cooldownTicks: 8,
  },
  rush: {
    total: 34,
    activeStart: 6,
    activeEnd: 12,
    speed: 430,
    damage: 10,
    range: 138,
    depth: 48,
    height: 88,
    knockback: 128,
    heavy: false,
  },
  attacks: [
    {
      id: 'attack1',
      damage: 6,
      hitTick: 20,
      activeStart: 20,
      activeEnd: 22,
      total: 50,
      chainAt: 34,
      range: 184,
      depth: 52,
      height: 88,
      knockback: 88,
      heavy: false,
    },
    {
      id: 'attack2',
      damage: 6,
      hitTick: 22,
      activeStart: 22,
      activeEnd: 24,
      total: 52,
      chainAt: 36,
      range: 188,
      depth: 54,
      height: 88,
      knockback: 88,
      heavy: false,
    },
    {
      id: 'attack3',
      damage: 8,
      hitTick: 25,
      activeStart: 25,
      activeEnd: 27,
      total: 58,
      chainAt: 40,
      range: 194,
      depth: 56,
      height: 88,
      knockback: 96,
      heavy: false,
    },
    {
      id: 'attack4',
      damage: 14,
      hitTick: 36,
      activeStart: 36,
      activeEnd: 38,
      total: 76,
      chainAt: 0,
      range: 204,
      depth: 62,
      height: 92,
      knockback: 188,
      heavy: true,
    },
  ] as const satisfies readonly AttackSpec[],
  chainGraceTicks: 14,
  comboIdleTicks: 180,

  jump: {
    velocity: 11.2,
    gravity: 0.52,
    airSpeedX: 168,
    airSpeedY: 66,
    landTicks: 8,
    kick: {
      hitTick: 8,
      activeStart: 8,
      activeEnd: 12,
      damage: 12,
      range: 122,
      depth: 50,
      height: 170,
      knockback: 128,
      lungeSpeedX: 305,
      lungeSpeedY: 112,
      lungeTicks: 12,
    },
  },

  burst: {
    total: 52,
    hitTick: 18,
    activeStart: 18,
    activeEnd: 21,
    protectedTicks: 24,
    damage: 20,
    selfCost: 5,
    range: 164,
    depth: 68,
    height: 104,
    knockback: 190,
  },

  hitTicks: 16,
  knockdownTicks: 32,
  getupTicks: 36,
  wakeExtraTicks: 10,
} as const;

export const BOSS = {
  walkSpeedX: 156,
  walkSpeedY: 104,
  phase3SpeedBonus: 1.12,
  bodyRadius: 36,
  idleGapTicks: {
    1: [46, 78],
    2: [38, 64],
    3: [22, 38],
  },

  broadSwing: {
    windup: 40,
    activeEnd: 44,
    total: 96,
    damage: 14,
    range: 206,
    depth: 46,
    height: 92,
    knockback: 142,
  },
  guard: {
    total: 58,
    raise: 7,
    lowerAt: 46,
    cooldown: 112,
  },
  rush: {
    windup: 36,
    speed: 620,
    maxTravel: 392,
    hitReachFront: 96,
    hitReachBack: 18,
    depth: 40,
    height: 88,
    damage: 13,
    knockback: 122,
    stopAfterHitTicks: 4,
    recover: 44,
  },
  grab: {
    windup: 30,
    range: 128,
    depth: 34,
    hold: 26,
    throwTotal: 46,
    releaseTick: 12,
    flightTicks: 24,
    landingDamage: 15,
    damageRadius: 0,
    missRecover: 34,
    // Held at arm's length in front of Lü Bu (his extended hand reaches the
    // victim's collar around 190 px from his pivot), then thrown well clear:
    // 204 px hold offset + 600 px/s * 24 ticks = 444 px landing separation.
    holdOffset: 204,
    knockbackSpeed: 600,
    arcHeight: 92,
  },
  spin: {
    windup: 34,
    activeStart: 2,
    activeEnd: 6,
    total: 84,
    radiusX: 160,
    radiusY: 40,
    height: 90,
    damage: 14,
    knockback: 150,
    cooldown: 100,
  },

  phaseShiftTicks: 34,
  hitTicks: 16,
  knockdownTicks: 40,
  getupTicks: 34,
  wakeExtraTicks: 10,
  victoryPoseDelay: 34,
} as const;

export const RECORDS_KEY = 'huarong-duel.v2.records';
