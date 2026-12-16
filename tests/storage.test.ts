import { describe, expect, it } from 'vitest';
import { RECORDS_KEY } from '../src/game/constants';
import { formatElapsed } from '../src/game/format';
import { DEFAULT_RECORDS, RecordStore, type StorageLike } from '../src/game/records';

class MemoryStorage implements StorageLike {
  data = new Map<string, string>();
  writes = 0;
  getItem(key: string): string | null {
    return this.data.has(key) ? this.data.get(key)! : null;
  }
  setItem(key: string, value: string): void {
    this.writes++;
    this.data.set(key, value);
  }
  removeItem(key: string): void {
    this.data.delete(key);
  }
}

describe('RecordStore', () => {
  it('starts with no fastest victory, zero longest combo and sound on', () => {
    const storage = new MemoryStorage();
    const store = new RecordStore(() => storage);
    expect(store.records).toEqual(DEFAULT_RECORDS);
    expect(store.records.fastestVictoryMs).toBeNull();
    expect(store.records.longestCombo).toBe(0);
    expect(store.records.muted).toBe(false);
  });

  it('persists fastest victory, longest combo and mute preference, and reloads them', () => {
    const storage = new MemoryStorage();
    const store = new RecordStore(() => storage);
    const r = store.recordRun('victory', 123_456, 6);
    expect(r.newFastest).toBe(true);
    expect(r.newLongest).toBe(true);
    expect(r.records.fastestVictoryMs).toBe(123_456);
    expect(r.records.longestCombo).toBe(6);
    store.setMuted(true);
    const saved = JSON.parse(storage.getItem(RECORDS_KEY)!);
    expect(saved).toEqual({ fastestVictoryMs: 123_456, longestCombo: 6, muted: true });

    const reloaded = new RecordStore(() => storage);
    expect(reloaded.records).toEqual({ fastestVictoryMs: 123_456, longestCombo: 6, muted: true });
  });

  it('only replaces the fastest victory with a strictly faster victory', () => {
    const store = new RecordStore(() => new MemoryStorage());
    store.recordRun('victory', 100_000, 2);
    let r = store.recordRun('victory', 120_000, 1);
    expect(r.newFastest).toBe(false);
    expect(store.records.fastestVictoryMs).toBe(100_000);
    expect(r.newLongest).toBe(false);
    r = store.recordRun('victory', 99_999, 4);
    expect(r.newFastest).toBe(true);
    expect(r.newLongest).toBe(true);
    expect(store.records.fastestVictoryMs).toBe(99_999);
    expect(store.records.longestCombo).toBe(4);
    r = store.recordRun('victory', 99_999, 0);
    expect(r.newFastest).toBe(false); // equal is not strictly faster
  });

  it('records the longest combo from defeat and draw runs without setting a fastest victory', () => {
    const store = new RecordStore(() => new MemoryStorage());
    let r = store.recordRun('defeat', 30_000, 5);
    expect(r.newFastest).toBe(false);
    expect(r.newLongest).toBe(true);
    expect(store.records).toEqual({ fastestVictoryMs: null, longestCombo: 5, muted: false });
    r = store.recordRun('draw', 60_000, 3);
    expect(r.newFastest).toBe(false);
    expect(r.newLongest).toBe(false);
    expect(store.records.fastestVictoryMs).toBeNull();
    expect(store.records.longestCombo).toBe(5);
    r = store.recordRun('defeat', 10_000, 8);
    expect(r.newLongest).toBe(true);
    expect(store.records).toEqual({ fastestVictoryMs: null, longestCombo: 8, muted: false });
  });

  it('tolerates corrupt, partial or wrongly typed saved data', () => {
    const storage = new MemoryStorage();
    storage.setItem(RECORDS_KEY, '{not json');
    let store = new RecordStore(() => storage);
    expect(store.records).toEqual(DEFAULT_RECORDS);

    storage.setItem(RECORDS_KEY, JSON.stringify({ fastestVictoryMs: 'fast', longestCombo: -4, muted: 'yes' }));
    store = new RecordStore(() => storage);
    expect(store.records.fastestVictoryMs).toBeNull();
    expect(store.records.longestCombo).toBe(0);
    expect(store.records.muted).toBe(false);

    storage.setItem(RECORDS_KEY, JSON.stringify({ fastestVictoryMs: 88_800, longestCombo: 7.9, muted: true }));
    store = new RecordStore(() => storage);
    expect(store.records).toEqual({ fastestVictoryMs: 88_800, longestCombo: 7, muted: true });
  });

  it('works fully in memory when storage is absent', () => {
    let store = new RecordStore(() => null);
    expect(store.recordRun('victory', 100_000, 4).records).toEqual({
      fastestVictoryMs: 100_000,
      longestCombo: 4,
      muted: false,
    });
    store.setMuted(true);
    expect(store.records.muted).toBe(true);
    store = new RecordStore(() => {
      throw new Error('localStorage blocked');
    });
    const r = store.recordRun('victory', 90_000, 5);
    expect(r.newFastest).toBe(true);
    expect(store.records.fastestVictoryMs).toBe(90_000);
    store.setMuted(true);
    expect(store.records.muted).toBe(true);
  });

  it('keeps working when reads and writes throw (quota exceeded / privacy mode)', () => {
    const brokenRead: StorageLike = {
      getItem() {
        throw new Error('read blocked');
      },
      setItem() {
        throw new Error('write blocked');
      },
    };
    let store = new RecordStore(() => brokenRead);
    expect(store.records).toEqual(DEFAULT_RECORDS);
    let r = store.recordRun('victory', 80_000, 3);
    expect(r.newFastest).toBe(true);
    expect(store.records.fastestVictoryMs).toBe(80_000);
    store.setMuted(true);
    expect(store.records.muted).toBe(true);
    // Second store with a throwing provider getter still works in memory.
    store = new RecordStore(() => {
      throw new Error('getter blocked');
    });
    r = store.recordRun('defeat', 10_000, 2);
    expect(r.newLongest).toBe(true);
    expect(store.records.longestCombo).toBe(2);
  });

  it('survives a write failure mid-session without losing in-memory records', () => {
    const storage = new MemoryStorage();
    const store = new RecordStore(() => storage);
    store.recordRun('victory', 77_000, 3);
    storage.setItem = () => {
      throw new Error('QuotaExceededError');
    };
    const r = store.recordRun('victory', 70_000, 5);
    expect(r.newFastest).toBe(true);
    expect(store.records.fastestVictoryMs).toBe(70_000);
    expect(store.records.longestCombo).toBe(5);
    store.setMuted(true);
    expect(store.records.muted).toBe(true);
  });
});

describe('formatElapsed', () => {
  it('formats m:ss.t with truncated tenths', () => {
    expect(formatElapsed(0)).toBe('00:00.0');
    expect(formatElapsed(999)).toBe('00:00.9');
    expect(formatElapsed(1000)).toBe('00:01.0');
    expect(formatElapsed(61_250)).toBe('01:01.2');
    expect(formatElapsed(149_999)).toBe('02:29.9');
    expect(formatElapsed(-50)).toBe('00:00.0');
  });
});
