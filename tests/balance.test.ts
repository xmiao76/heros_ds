import { describe, expect, it } from 'vitest';
import { DuelSimulation } from '../src/game/sim/DuelSimulation';
import { practiceBotCommand } from './practiceBot';

interface RunSummary {
  seed: number;
  result: string;
  seconds: number;
  hpLeft: number;
  bestCombo: number;
  phasesSeen: Set<number>;
  moves: Set<string>;
}

function runSeed(seed: number, maxSeconds = 420): RunSummary {
  const sim = new DuelSimulation(seed);
  const phasesSeen = new Set<number>([1]);
  const moves = new Set<string>();
  let seconds = 0;
  for (let t = 0; t < maxSeconds * 60 && !sim.result; t++) {
    sim.step(practiceBotCommand(sim));
    for (const e of sim.drainEvents()) {
      if (e.type === 'phaseChange' && e.phase) phasesSeen.add(e.phase);
      if (e.type === 'aiMove' && e.move) moves.add(e.move);
      if (e.type === 'phaseShiftStart' && e.phase) phasesSeen.add(e.phase);
    }
    seconds = sim.elapsedSeconds;
  }
  return {
    seed,
    result: sim.result ?? 'timeout',
    seconds,
    hpLeft: sim.player.hp,
    bestCombo: sim.bestCombo,
    phasesSeen,
    moves,
  };
}

describe('practiced-player balance', () => {
  it('a practiced player wins in the 90–150 s target window across seeds', () => {
    const seeds = [101, 202, 303, 404, 505, 606, 707, 808, 909, 1010, 1111, 1212];
    const runs = seeds.map((s) => runSeed(s));
    // eslint-disable-next-line no-console
    console.log(
      runs
        .map(
          (r) =>
            `seed ${r.seed}: ${r.result} ${r.seconds.toFixed(1)}s hp=${r.hpLeft} combo=${r.bestCombo} phases=${[...r.phasesSeen].join(',')} moves=${[...r.moves].sort().join(',')}`,
        )
        .join('\n'),
    );
    const wins = runs.filter((r) => r.result === 'victory');
    const avg = runs.reduce((a, r) => a + r.seconds, 0) / runs.length;
    const min = Math.min(...runs.map((r) => r.seconds));
    const max = Math.max(...runs.map((r) => r.seconds));
    // eslint-disable-next-line no-console
    console.log(`wins=${wins.length}/${runs.length} avg=${avg.toFixed(1)}s range=${min.toFixed(1)}-${max.toFixed(1)}s`);
    expect(wins.length).toBeGreaterThanOrEqual(runs.length - 1);
    expect(avg).toBeGreaterThanOrEqual(85);
    expect(avg).toBeLessThanOrEqual(155);
    for (const r of runs) {
      if (r.result === 'victory') {
        expect(r.phasesSeen.has(2)).toBe(true);
        expect(r.phasesSeen.has(3)).toBe(true);
      }
    }
  });
});
