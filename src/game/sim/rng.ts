/** Small deterministic PRNG (mulberry32) so Lü Bu's decisions are reproducible. */
export class Rng {
  private state: number;

  constructor(seed: number) {
    this.state = seed >>> 0 || 1;
  }

  next(): number {
    this.state = (this.state + 0x6d2b79f5) >>> 0;
    let t = this.state;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  }

  /** Inclusive integer range. */
  range(min: number, max: number): number {
    if (max <= min) return min;
    return min + Math.floor(this.next() * (max - min + 1));
  }

  chance(p: number): boolean {
    return this.next() < p;
  }

  pickWeighted<T>(items: readonly { id: T; weight: number }[]): T | null {
    let total = 0;
    for (const it of items) total += it.weight;
    if (total <= 0 || items.length === 0) return null;
    let roll = this.next() * total;
    for (const it of items) {
      roll -= it.weight;
      if (roll < 0) return it.id;
    }
    return items[items.length - 1].id;
  }
}
