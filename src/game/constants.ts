/** Tuning constants for "Duel on Huarong Road". All timings are in 60 Hz ticks. */

export const TICK_HZ = 60;
export const DT = 1 / TICK_HZ;
export const MS_PER_TICK = 1000 / TICK_HZ;

/** Logical render resolution (16:9). The whole arena is always in view. */
export const VIEW_W = 1280;
export const VIEW_H = 720;

/** Walkable ground rectangle in logical coordinates (y = ground depth, drawn at the feet). */
export const ARENA = {
  xMin: 132,
  xMax: 1148,
  depthMin: 500,
  depthMax: 644,
} as const;

export const START_POS = {
  guanYu: { x: 466, y: 558 },
  luBu: { x: 814, y: 558 },
} as const;

export const GUANYU_MAX_HP = 100;
export const LUBU_MAX_HP = 240;
/** Remaining-HP ratios that start Lü Bu's second and third phases (60% and 30%). */
export const PHASE_2_RATIO = 0.6;
export const PHASE_3_RATIO = 0.3;
/** Absolute HP thresholds derived from LUBU_MAX_HP so the UI and simulation always agree. */
export const PHASE_2_HP = Math.floor(LUBU_MAX_HP * PHASE_2_RATIO + 1e-9);
export const PHASE_3_HP = Math.floor(LUBU_MAX_HP * PHASE_3_RATIO + 1e-9);

// ---------------------------------------------------------------------------
// Guan Yu
// ---------------------------------------------------------------------------
export const GY_SPEED_X = 215;
export const GY_SPEED_Y = 142;
export const GY_DIAGONAL_FACTOR = 0.78;
export const GY_AIR_CONTROL = 0.85;
export const GY_KICK_CONTROL = 0.6;
export const GRAVITY = 1744;
export const JUMP_V0 = 575;
export const LAND_TICKS = 7;

export const DASH_TICKS = 14;
export const DASH_SPEED = 640;

export const RUSH_TOTAL = 30;
export const RUSH_STARTUP = 3;
export const RUSH_ACTIVE_END = 18;
export const RUSH_SPEED = 520;
export const RUSH_REACH_BACK = -6;
export const RUSH_REACH_FRONT = 72;
export const RUSH_DEPTH = 42;
export const RUSH_DAMAGE = 8;
export const RUSH_HITSTUN = 16;
export const RUSH_PUSH = 125;

export const JUMP_KICK_STARTUP = 2;
export const JUMP_KICK_END = 11;
export const JUMP_KICK_REACH = 112;
export const JUMP_KICK_DEPTH = 44;
export const JUMP_KICK_DAMAGE = 9;
export const JUMP_KICK_HITSTUN = 16;
export const JUMP_KICK_PUSH = 135;
export const JUMP_KICK_MIN_Z = 4;

export const CHAIN_GRACE_TICKS = 12;

export const BURST_TOTAL = 46;
export const BURST_HIT_TICK = 18;
export const BURST_PROTECT_TICKS = 28;
export const BURST_DAMAGE = 16;
export const BURST_COST = 5;
export const BURST_RADIUS_X = 160;
export const BURST_RADIUS_Y = 66;
export const BURST_Z_MAX = 60;
export const BURST_LAUNCH_VX = 250;
export const BURST_LAUNCH_VZ = 190;

export const GY_DOWN_TICKS = 28;
export const GY_GETUP_TICKS = 18;
export const WAKEUP_TICKS = 36;
export const COMBO_TIMEOUT_TICKS = 180;

/** Body separation for grounded fighters (skipped while dashing / rushing / grabbed etc.). */
export const SEPARATION_X = 54;
export const SEPARATION_Y = 30;

// ---------------------------------------------------------------------------
// Lü Bu
// ---------------------------------------------------------------------------
export const LB_X_SPEED = 108;
export const LB_DEPTH_SPEED = 86;
/** Preferred distance after approaching, indexed by phase (index 0 unused). */
export const LB_APPROACH_DISTANCE: readonly number[] = [0, 150, 118, 108];
/** Idle gap between moves, inclusive tick ranges, indexed by phase. */
export const LB_GAP_RANGES: Record<1 | 2 | 3, readonly [number, number]> = {
  1: [54, 84],
  2: [42, 66],
  3: [24, 40],
};
export const LB_INITIAL_GAP: readonly [number, number] = [46, 68];

export const LB_HITSTUN = 16;
export const LB_AFTER_HIT_GAP = 14;

export const LB_GUARD_TOTAL = 62;
export const LB_GUARD_RAISE = 6;
export const LB_GUARD_ACTIVE_END = 48;
export const LB_GUARD_COOLDOWN = 90;

export const LB_BROAD_WINDUP = 42;
export const LB_BROAD_TOTAL = 84;
export const LB_BROAD_REACH = 190;
export const LB_BROAD_BACK = -8;
export const LB_BROAD_DEPTH = 48;
export const LB_BROAD_Z_MAX = 62;
export const LB_BROAD_DAMAGE = 14;
export const LB_BROAD_HITSTUN = 20;
export const LB_BROAD_PUSH = 135;

export const LB_RUSH_WINDUP = 40;
export const LB_RUSH_SPEED = 560;
export const LB_RUSH_MAX_TICKS = 36;
export const LB_RUSH_RECOVERY = 46;
export const LB_RUSH_DEPTH = 40;
export const LB_RUSH_Z_MAX = 38;
export const LB_RUSH_CONTACT_BACK = -10;
export const LB_RUSH_CONTACT_FRONT = 64;
export const LB_RUSH_DAMAGE = 13;
export const LB_RUSH_HITSTUN = 22;
export const LB_RUSH_PUSH = 150;

export const LB_GRAB_WINDUP = 36;
export const LB_GRAB_HOLD_END_T = 60; // release happens at this move tick
export const LB_GRAB_WHIFF_RECOVERY = 34;
export const LB_GRAB_MISS_TOTAL = LB_GRAB_WINDUP + LB_GRAB_WHIFF_RECOVERY; // 70
export const LB_GRAB_SUCCESS_TOTAL = 94;
export const LB_GRAB_REACH_BACK = -6;
export const LB_GRAB_REACH_FRONT = 112;
export const LB_GRAB_DEPTH = 40;
export const LB_GRAB_Z_MAX = 4;
export const LB_THROW_Z0 = 46;
export const LB_THROW_VX = 330;
export const LB_THROW_VZ = 200;
export const LB_THROW_DAMAGE = 15;

export const LB_SPIN_WINDUP = 34;
export const LB_SPIN_ACTIVE_END = 54;
export const LB_SPIN_TOTAL = 110;
export const LB_SPIN_RADIUS_X = 150;
export const LB_SPIN_RADIUS_Y = 62;
export const LB_SPIN_Z_MAX = 52;
export const LB_SPIN_DAMAGE = 14;
export const LB_SPIN_LAUNCH_VX = 250;
export const LB_SPIN_LAUNCH_VZ = 200;
export const LB_SPIN_COOLDOWN = 80;

export const LB_DOWN_TICKS = 32;
export const LB_GETUP_TICKS = 18;
export const LB_PHASE_SHIFT_TICKS = 30;
export const LB_KD_LAUNCH_VZ = 175;
export const LB_KD_LAUNCH_VX = 215;
export const LB_STAGGER_PUSH = 70;

export const LB_BASE_SEED = 0x51a7c0de;
