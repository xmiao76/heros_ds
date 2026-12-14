import type { ChainAttackDef } from './types';

/**
 * Guan Yu's four-hit chain.  Each entry has a single hit tick; a hit confirms
 * the chain, while a miss or a block breaks it (handled by DuelSimulation).
 */
export const GUANYU_ATTACKS: Record<1 | 2 | 3 | 4, ChainAttackDef> = {
  1: { step: 1, ticks: 22, hitTick: 6, damage: 5, reach: 132, depth: 44, hitstun: 16, push: 80, knockDown: false, lunge: 150 },
  2: { step: 2, ticks: 24, hitTick: 7, damage: 5, reach: 140, depth: 44, hitstun: 16, push: 80, knockDown: false, lunge: 140 },
  3: { step: 3, ticks: 28, hitTick: 9, damage: 6, reach: 148, depth: 46, hitstun: 18, push: 95, knockDown: false, lunge: 130 },
  4: { step: 4, ticks: 38, hitTick: 13, damage: 10, reach: 156, depth: 48, hitstun: 0, push: 215, knockDown: true, lunge: 120 },
};

/** Telegraph (warning) duration in ticks for Lü Bu's moves. */
export const LB_TELEGRAPH_TICKS = {
  broadSwing: 42,
  rollingRush: 40,
  grab: 36,
  spinningBreakaway: 34,
} as const;

/** Frame-data summaries exposed for tests, docs and the UI. */
export const MOVE_INFO = {
  guard: { total: 62, activeFrom: 6, activeTo: 48 },
  broadSwing: { total: 84, hitTick: 42 },
  rollingRush: { windup: 40, maxRushTicks: 36, recovery: 46 },
  grab: { windup: 36, releaseAt: 60, successTotal: 94, missTotal: 70 },
  spinningBreakaway: { windup: 34, hitTick: 34, total: 110 },
} as const;
