import { RECORDS_KEY } from './constants';

export interface DuelRecords {
  fastestVictoryMs: number | null;
  longestCombo: number;
  muted: boolean;
}

export interface StorageLike {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export const DEFAULT_RECORDS: DuelRecords = Object.freeze({
  fastestVictoryMs: null,
  longestCombo: 0,
  muted: false,
});

export interface RecordRunResult {
  newFastest: boolean;
  newLongest: boolean;
  records: DuelRecords;
}

/** Resolve localStorage without assuming it is accessible (it can throw). */
export function browserLocalStorage(): StorageLike | null {
  try {
    if (typeof globalThis === 'undefined') return null;
    const storage = (globalThis as { localStorage?: StorageLike }).localStorage;
    if (!storage) return null;
    // Probe access; some privacy modes allow the getter but throw on use.
    const probe = '__huarong_probe__';
    storage.setItem(probe, '1');
    storage.removeItem?.(probe);
    return storage;
  } catch {
    return null;
  }
}

function sanitize(input: unknown, fallback: DuelRecords): DuelRecords {
  if (typeof input !== 'object' || input === null) return { ...fallback };
  const raw = input as Record<string, unknown>;
  const fastest = raw.fastestVictoryMs;
  const fastestVictoryMs =
    typeof fastest === 'number' && Number.isFinite(fastest) && fastest >= 0 ? Math.round(fastest) : null;
  const longest = raw.longestCombo;
  const longestCombo =
    typeof longest === 'number' && Number.isFinite(longest) && longest >= 0 ? Math.floor(longest) : 0;
  const muted = typeof raw.muted === 'boolean' ? raw.muted : fallback.muted;
  return { fastestVictoryMs, longestCombo, muted };
}

/**
 * Local records with an in-memory fallback. Reading or writing storage is
 * always wrapped so a missing, blocked or full localStorage never breaks play.
 */
export class RecordStore {
  private _records: DuelRecords;
  private readonly provider: () => StorageLike | null;

  constructor(provider: () => StorageLike | null = browserLocalStorage) {
    this.provider = provider;
    this._records = { ...DEFAULT_RECORDS };
    this.load();
  }

  get records(): Readonly<DuelRecords> {
    return this._records;
  }

  load(): Readonly<DuelRecords> {
    let storage: StorageLike | null = null;
    try {
      storage = this.provider();
    } catch {
      storage = null;
    }
    if (!storage) {
      // Keep any in-memory records accumulated this session.
      return this._records;
    }
    try {
      const raw = storage.getItem(RECORDS_KEY);
      if (raw) {
        const parsed: unknown = JSON.parse(raw);
        this._records = sanitize(parsed, this._records);
      }
    } catch {
      // Corrupt JSON or blocked reads: keep in-memory records; gameplay continues.
    }
    return this._records;
  }

  private save(): void {
    let storage: StorageLike | null = null;
    try {
      storage = this.provider();
    } catch {
      storage = null;
    }
    if (!storage) return;
    try {
      storage.setItem(RECORDS_KEY, JSON.stringify(this._records));
    } catch {
      // Quota or security error: in-memory values remain authoritative.
    }
  }

  setMuted(muted: boolean): Readonly<DuelRecords> {
    this._records = { ...this._records, muted: !!muted };
    this.save();
    return this._records;
  }

  /**
   * Record a finished duel. Only victories update the fastest time; any
   * result can update the longest combo.
   */
  recordRun(result: 'victory' | 'defeat' | 'draw', elapsedMs: number, bestCombo: number): RecordRunResult {
    const combo = Math.max(0, Math.floor(Number.isFinite(bestCombo) ? bestCombo : 0));
    const time = Math.max(0, Math.round(Number.isFinite(elapsedMs) ? elapsedMs : 0));
    const newLongest = combo > this._records.longestCombo;
    let newFastest = false;
    const next: DuelRecords = {
      ...this._records,
      longestCombo: newLongest ? combo : this._records.longestCombo,
      fastestVictoryMs: this._records.fastestVictoryMs,
    };
    if (result === 'victory') {
      if (next.fastestVictoryMs === null || time < next.fastestVictoryMs) {
        next.fastestVictoryMs = time;
        newFastest = true;
      }
    }
    this._records = next;
    this.save();
    return { newFastest, newLongest, records: this._records };
  }
}
