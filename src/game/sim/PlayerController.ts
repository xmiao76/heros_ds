import { PLAYER } from '../constants';
import type { PlayerCommand } from './types';

export const CHORD_WINDOW_TICKS = 3;

export type ControlCode =
  | 'KeyW'
  | 'KeyA'
  | 'KeyS'
  | 'KeyD'
  | 'ArrowUp'
  | 'ArrowLeft'
  | 'ArrowDown'
  | 'ArrowRight'
  | 'KeyJ'
  | 'KeyK';

const MOVEMENT_CODES: ReadonlySet<string> = new Set<ControlCode>([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ArrowUp',
  'ArrowLeft',
  'ArrowDown',
  'ArrowRight',
]);

const LEFT_CODES = ['KeyA', 'ArrowLeft'] as const;
const RIGHT_CODES = ['KeyD', 'ArrowRight'] as const;
const UP_CODES = ['KeyW', 'ArrowUp'] as const;
const DOWN_CODES = ['KeyS', 'ArrowDown'] as const;

/**
 * Turns raw key edges and held movement keys into one `PlayerCommand` per
 * 60 Hz tick.
 *
 * - J and K pressed within `CHORD_WINDOW_TICKS` of each other become a burst,
 *   regardless of which was pressed first. A single J or K resolves after the
 *   short chord window, so burst always wins over the individual actions.
 * - K, wait, J is not a chord: K resolves into a jump and the later J becomes
 *   a jump kick through the simulation.
 * - A second press of the same horizontal direction within the double-tap
 *   window produces a dash command.
 */
export class PlayerController {
  private readonly held = new Set<string>();
  private pending: { kind: 'attack' | 'jump'; tick: number; fromDash: boolean } | null = null;
  private pendingBurst = false;
  private pendingDashDir: -1 | 0 | 1 = 0;
  private lastTapDir: -1 | 0 | 1 = 0;
  private lastTapTick = -10_000;

  get heldCodes(): ReadonlySet<string> {
    return this.held;
  }

  /** True while J or K is waiting out the chord window. */
  get hasPendingInput(): boolean {
    return this.pending !== null;
  }

  /**
   * Press a gameplay key. `context.dashActive` records whether the player was
   * dashing at the moment of the press, so a J press late in the chord window
   * still resolves into a shoulder rush after the dash ends.
   */
  press(code: string, tick: number, context?: { dashActive?: boolean }): void {
    if (this.held.has(code)) return;
    this.held.add(code);

    if (code === 'KeyJ') {
      if (this.pending?.kind === 'jump' && tick - this.pending.tick <= CHORD_WINDOW_TICKS) {
        this.pendingBurst = true;
        this.pending = null;
      } else if (this.pending?.kind === 'attack') {
        // Already waiting to attack; ignore the extra press.
      } else {
        this.pending = { kind: 'attack', tick, fromDash: context?.dashActive === true };
      }
      return;
    }

    if (code === 'KeyK') {
      if (this.pending?.kind === 'attack' && tick - this.pending.tick <= CHORD_WINDOW_TICKS) {
        this.pendingBurst = true;
        this.pending = null;
      } else if (this.pending?.kind === 'jump') {
        // Already waiting to jump.
      } else {
        this.pending = { kind: 'jump', tick, fromDash: false };
      }
      return;
    }

    if (LEFT_CODES.includes(code as (typeof LEFT_CODES)[number])) this.registerTap(-1, tick);
    if (RIGHT_CODES.includes(code as (typeof RIGHT_CODES)[number])) this.registerTap(1, tick);
  }

  release(code: string): void {
    this.held.delete(code);
  }

  private registerTap(dir: -1 | 1, tick: number): void {
    if (this.lastTapDir === dir && tick - this.lastTapTick <= PLAYER.doubleTapTicks) {
      this.pendingDashDir = dir;
      this.lastTapDir = 0;
      this.lastTapTick = -10_000;
    } else {
      this.lastTapDir = dir;
      this.lastTapTick = tick;
    }
  }

  /** Forget every held key and buffered input (used on pause/focus loss). */
  reset(): void {
    this.held.clear();
    this.pending = null;
    this.pendingBurst = false;
    this.pendingDashDir = 0;
    this.lastTapDir = 0;
    this.lastTapTick = -10_000;
  }

  step(tick: number): PlayerCommand {
    let moveX = 0;
    let moveY = 0;
    if (LEFT_CODES.some((c) => this.held.has(c))) moveX -= 1;
    if (RIGHT_CODES.some((c) => this.held.has(c))) moveX += 1;
    if (UP_CODES.some((c) => this.held.has(c))) moveY -= 1;
    if (DOWN_CODES.some((c) => this.held.has(c))) moveY += 1;

    const command: PlayerCommand = {
      moveX,
      moveY,
      attack: false,
      jump: false,
      burst: false,
      rush: false,
      dashDir: 0,
    };

    if (this.pending && tick - this.pending.tick >= CHORD_WINDOW_TICKS) {
      if (this.pending.kind === 'attack') {
        if (this.pending.fromDash) command.rush = true;
        else command.attack = true;
      } else {
        command.jump = true;
      }
      this.pending = null;
    }
    if (this.pendingBurst) {
      command.burst = true;
      this.pendingBurst = false;
    }
    if (this.pendingDashDir !== 0) {
      command.dashDir = this.pendingDashDir;
      this.pendingDashDir = 0;
    }
    return command;
  }
}

export { MOVEMENT_CODES };
