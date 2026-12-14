/** Local record storage (fastest victory, longest combo, mute) that never breaks the game. */

export interface DuelRecords {
  bestTimeMs: number | null;
  longestCombo: number;
  muted: boolean;
}

export interface KeyValueStore {
  getItem(key: string): string | null;
  setItem(key: string, value: string): void;
  removeItem?(key: string): void;
}

export const STORAGE_KEY = 'huarong-duel:v1';
export const DEFAULT_RECORDS: DuelRecords = Object.freeze({
  bestTimeMs: null,
  longestCombo: 0,
  muted: false,
});

/** Probe window.localStorage; returns null when unavailable (private mode, blocked, throwing getters). */
export function detectLocalStorage(): KeyValueStore | null {
  try {
    if (typeof window === 'undefined') return null;
    const s = window.localStorage;
    if (!s) return null;
    const probe = 'huarong-duel:probe';
    s.setItem(probe, '1');
    s.removeItem(probe);
    return s;
  } catch {
    return null;
  }
}

/** Tolerant parser: corrupt, partial or hostile JSON falls back to safe defaults. */
export function parseRecords(raw: string | null): DuelRecords {
  const out: DuelRecords = { ...DEFAULT_RECORDS };
  if (!raw) return out;
  try {
    const data = JSON.parse(raw) as Partial<DuelRecords> | null;
    if (data && typeof data === 'object') {
      if (typeof data.bestTimeMs === 'number' && Number.isFinite(data.bestTimeMs) && data.bestTimeMs > 0) {
        out.bestTimeMs = data.bestTimeMs;
      }
      if (typeof data.longestCombo === 'number' && Number.isFinite(data.longestCombo) && data.longestCombo >= 0) {
        out.longestCombo = Math.floor(data.longestCombo);
      }
      if (typeof data.muted === 'boolean') out.muted = data.muted;
    }
  } catch {
    // keep defaults
  }
  return out;
}

export class RecordStore {
  private records: DuelRecords;
  private readonly store: KeyValueStore | null;
  private storageFailed = false;

  constructor(store: KeyValueStore | null = detectLocalStorage()) {
    this.store = store;
    this.records = { ...DEFAULT_RECORDS };
    if (store) {
      try {
        this.records = parseRecords(store.getItem(STORAGE_KEY));
      } catch {
        this.records = { ...DEFAULT_RECORDS };
        this.storageFailed = true;
      }
    }
  }

  /** True while the backing store is usable (reads and writes have not failed). */
  get available(): boolean {
    return this.store !== null && !this.storageFailed;
  }

  get(): DuelRecords {
    return { ...this.records };
  }

  setMuted(muted: boolean): DuelRecords {
    this.records.muted = muted;
    this.persist();
    return this.get();
  }

  /**
   * Record a finished run.  Only a Guan Yu victory can set a new fastest time;
   * a longest combo can come from any result.  Returns whether records improved.
   */
  recordRun(winner: 'guanYu' | 'luBu' | 'draw', elapsedMs: number, bestCombo: number): {
    records: DuelRecords;
    newBestTime: boolean;
    newLongestCombo: boolean;
  } {
    let newBestTime = false;
    let newLongestCombo = false;
    if (winner === 'guanYu' && Number.isFinite(elapsedMs) && elapsedMs > 0
      && (this.records.bestTimeMs === null || elapsedMs < this.records.bestTimeMs)) {
      this.records.bestTimeMs = elapsedMs;
      newBestTime = true;
    }
    if (Number.isFinite(bestCombo) && bestCombo > this.records.longestCombo) {
      this.records.longestCombo = Math.floor(bestCombo);
      newLongestCombo = true;
    }
    if (newBestTime || newLongestCombo) this.persist();
    return { records: this.get(), newBestTime, newLongestCombo };
  }

  private persist(): void {
    if (!this.store) return;
    try {
      this.store.setItem(STORAGE_KEY, JSON.stringify(this.records));
    } catch {
      // quota exceeded / storage disabled mid-session: keep in-memory records, game keeps working
      this.storageFailed = true;
    }
  }
}
