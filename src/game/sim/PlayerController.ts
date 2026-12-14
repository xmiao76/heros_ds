import type { PlayerIntent } from './types';

export interface KeySample {
  left: boolean;
  right: boolean;
  up: boolean;
  down: boolean;
  j: boolean;
  k: boolean;
}

export const EMPTY_KEYS: KeySample = Object.freeze({
  left: false,
  right: false,
  up: false,
  down: false,
  j: false,
  k: false,
});

/**
 * Turns held keyboard state sampled once per 60 Hz tick into edge-triggered
 * intents:
 *  - J + K pressed within CHORD_WINDOW_TICKS of each other become `burst`
 *    (prioritised over the individual J or K action);
 *  - a single J / K is delayed by at most CHORD_WINDOW_TICKS ticks so the chord
 *    can be recognised;
 *  - double-tapping left or right becomes a dash in that direction.
 */
export class PlayerController {
  static readonly CHORD_WINDOW_TICKS = 2;
  static readonly DOUBLE_TAP_TICKS = 16;

  private prev: KeySample = { ...EMPTY_KEYS };
  private tickCount = 0;
  private pending: 'j' | 'k' | null = null;
  private pendingAge = 0;
  private lastTapLeft = -999;
  private lastTapRight = -999;

  /** Clear every held key, pending press and tap history (pause, blur, restart). */
  reset(): void {
    this.prev = { ...EMPTY_KEYS };
    this.tickCount = 0;
    this.pending = null;
    this.pendingAge = 0;
    this.lastTapLeft = -999;
    this.lastTapRight = -999;
  }

  tick(keys: KeySample): PlayerIntent {
    this.tickCount++;
    const prev = this.prev;
    const leftEdge = keys.left && !prev.left;
    const rightEdge = keys.right && !prev.right;
    const jEdge = keys.j && !prev.j;
    const kEdge = keys.k && !prev.k;

    let attack = false;
    let jump = false;
    let burst = false;

    if (jEdge && kEdge) {
      burst = true;
      this.pending = null;
    } else if (jEdge || kEdge) {
      const key: 'j' | 'k' = jEdge ? 'j' : 'k';
      if (this.pending !== null && this.pending !== key) {
        burst = true;
        this.pending = null;
      } else {
        this.pending = key;
        this.pendingAge = 0;
      }
    } else if (this.pending !== null) {
      this.pendingAge++;
      if (this.pendingAge >= PlayerController.CHORD_WINDOW_TICKS) {
        if (this.pending === 'j') attack = true;
        else jump = true;
        this.pending = null;
      }
    }

    let dash: -1 | 0 | 1 = 0;
    if (leftEdge) {
      if (this.tickCount - this.lastTapLeft <= PlayerController.DOUBLE_TAP_TICKS) {
        dash = -1;
        this.lastTapLeft = -999;
      } else {
        this.lastTapLeft = this.tickCount;
      }
    }
    if (rightEdge) {
      if (this.tickCount - this.lastTapRight <= PlayerController.DOUBLE_TAP_TICKS) {
        dash = 1;
        this.lastTapRight = -999;
      } else {
        this.lastTapRight = this.tickCount;
      }
    }

    const moveX = (keys.right ? 1 : 0) - (keys.left ? 1 : 0);
    const moveY = (keys.down ? 1 : 0) - (keys.up ? 1 : 0);
    this.prev = { ...keys };
    return {
      moveX: moveX as -1 | 0 | 1,
      moveY: moveY as -1 | 0 | 1,
      jump,
      attack,
      burst,
      dash,
    };
  }
}
