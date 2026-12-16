import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import {
  NEUTRAL_COMMAND,
  type BossMove,
  type DuelEvent,
  type PlayerCommand,
} from '../src/game/sim/types';

export function makeSim(seed = 1234): DuelSimulation {
  return new DuelSimulation(seed);
}

/** Place both fighters on the ground plane with facing toward each other. */
export function place(sim: DuelSimulation, px: number, py: number, bx: number, by: number): void {
  sim.player.x = px;
  sim.player.y = py;
  sim.player.z = 0;
  sim.player.vz = 0;
  sim.boss.x = bx;
  sim.boss.y = by;
  sim.player.facing = px <= bx ? 1 : -1;
  sim.boss.facing = px <= bx ? -1 : 1;
}

export function cmd(partial: Partial<PlayerCommand> = {}): PlayerCommand {
  return { ...NEUTRAL_COMMAND, ...partial };
}

/** Step the simulation, drain events, return them. `partial` is applied to every tick. */
export function run(
  sim: DuelSimulation,
  ticks: number,
  partial: Partial<PlayerCommand> = {},
): DuelEvent[] {
  const events: DuelEvent[] = [];
  const command = cmd(partial);
  for (let i = 0; i < ticks; i++) {
    sim.step(command);
    events.push(...sim.drainEvents());
  }
  return events;
}

/** Step with a per-tick command factory; tickIndex is 0-based within this call. */
export function runWith(
  sim: DuelSimulation,
  ticks: number,
  factory: (tickIndex: number, sim: DuelSimulation) => Partial<PlayerCommand>,
): DuelEvent[] {
  const events: DuelEvent[] = [];
  for (let i = 0; i < ticks; i++) {
    sim.step(cmd(factory(i, sim)));
    events.push(...sim.drainEvents());
  }
  return events;
}

export function ofType(events: DuelEvent[], type: DuelEvent['type']): DuelEvent[] {
  return events.filter((e) => e.type === type);
}

export function playerHits(events: DuelEvent[]): DuelEvent[] {
  return events.filter((e) => e.type === 'hit' && e.who === 'boss');
}

export function bossHits(events: DuelEvent[]): DuelEvent[] {
  return events.filter((e) => e.type === 'hit' && e.who === 'player');
}

/** Begin a boss move from a neutral state (test helper). */
export function startBossMove(sim: DuelSimulation, move: BossMove): void {
  const ok = sim.forceBossMove(move);
  if (!ok) throw new Error(`Could not force boss move ${move} from state ${sim.boss.state}`);
}

/** Run with a held controller key against a live controller; returns events. */
export function runTicks(sim: DuelSimulation, ticks: number, command: PlayerCommand): DuelEvent[] {
  const events: DuelEvent[] = [];
  for (let i = 0; i < ticks; i++) {
    sim.step(command);
    events.push(...sim.drainEvents());
  }
  return events;
}
