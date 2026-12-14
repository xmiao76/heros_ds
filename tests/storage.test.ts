import { describe, expect, it } from 'vitest';
import {
  DEFAULT_RECORDS, RecordStore, STORAGE_KEY, parseRecords, type KeyValueStore,
} from '../src/game/storage';

class MemoryStore implements KeyValueStore {
  data = new Map<string, string>();
  writes = 0;
  getItem(key: string): string | null {
    return this.data.has(key) ? (this.data.get(key) as string) : null;
  }
  setItem(key: string, value: string): void {
    this.data.set(key, value);
    this.writes++;
  }
}

function brokenWriteStore(): KeyValueStore {
  const mem = new MemoryStore();
  return {
    getItem: (k) => mem.getItem(k),
    setItem: () => { throw new Error('QuotaExceededError'); },
  };
}

function brokenReadStore(): KeyValueStore {
  return {
    getItem: () => { throw new Error('SecurityError'); },
    setItem: () => { throw new Error('SecurityError'); },
  };
}

describe('RecordStore', () => {
  it('starts with defaults when storage is unavailable (null store)', () => {
    const store = new RecordStore(null);
    expect(store.available).toBe(false);
    expect(store.get()).toEqual(DEFAULT_RECORDS);
    // still records in memory and never throws
    store.setMuted(true);
    expect(store.get().muted).toBe(true);
    const res = store.recordRun('guanYu', 91_500, 8);
    expect(res.newBestTime).toBe(true);
    expect(res.newLongestCombo).toBe(true);
    expect(res.records.bestTimeMs).toBe(91_500);
    expect(res.records.longestCombo).toBe(8);
  });

  it('keeps working in memory when writes throw (quota exceeded)', () => {
    const store = new RecordStore(brokenWriteStore());
    store.setMuted(true);
    const res = store.recordRun('guanYu', 80_000, 5);
    expect(store.available).toBe(false);
    expect(store.get()).toEqual({ bestTimeMs: 80_000, longestCombo: 5, muted: true });
    expect(res.newBestTime).toBe(true);
    // second run still updates memory
    store.recordRun('guanYu', 70_000, 6);
    expect(store.get()).toEqual({ bestTimeMs: 70_000, longestCombo: 6, muted: true });
  });

  it('falls back to defaults when reads throw', () => {
    const store = new RecordStore(brokenReadStore());
    expect(store.get()).toEqual(DEFAULT_RECORDS);
    expect(store.available).toBe(false);
    const res = store.recordRun('luBu', 30_000, 2);
    expect(res.records.longestCombo).toBe(2);
    expect(res.records.bestTimeMs).toBeNull();
  });

  it('persists mute preference and records across instances', () => {
    const mem = new MemoryStore();
    const a = new RecordStore(mem);
    a.setMuted(true);
    a.recordRun('guanYu', 95_000, 7);
    expect(mem.getItem(STORAGE_KEY)).toContain('95000');
    const b = new RecordStore(mem);
    expect(b.get()).toEqual({ bestTimeMs: 95_000, longestCombo: 7, muted: true });
  });

  it('only replaces the fastest victory with a faster one; draws never set a fastest time', () => {
    const store = new RecordStore(new MemoryStore());
    let r = store.recordRun('guanYu', 100_000, 4);
    expect(r.newBestTime).toBe(true);
    r = store.recordRun('guanYu', 120_000, 3);
    expect(r.newBestTime).toBe(false);
    expect(r.records.bestTimeMs).toBe(100_000);
    r = store.recordRun('draw', 50_000, 2);
    expect(r.newBestTime).toBe(false);
    expect(r.records.bestTimeMs).toBe(100_000);
    r = store.recordRun('luBu', 40_000, 1);
    expect(r.records.bestTimeMs).toBe(100_000);
    r = store.recordRun('guanYu', 88_000, 9);
    expect(r.newBestTime).toBe(true);
    expect(r.newLongestCombo).toBe(true);
    expect(r.records).toEqual({ bestTimeMs: 88_000, longestCombo: 9, muted: false });
  });

  it('tracks the longest combo across runs, not just the last run', () => {
    const store = new RecordStore(new MemoryStore());
    store.recordRun('guanYu', 90_000, 6);
    let r = store.recordRun('luBu', 60_000, 2);
    expect(r.newLongestCombo).toBe(false);
    expect(r.records.longestCombo).toBe(6);
    r = store.recordRun('draw', 60_000, 10);
    expect(r.newLongestCombo).toBe(true);
    expect(r.records.longestCombo).toBe(10);
    expect(r.records.bestTimeMs).toBe(90_000);
  });

  it('tolerates corrupt or partial stored JSON', () => {
    expect(parseRecords(null)).toEqual(DEFAULT_RECORDS);
    expect(parseRecords('not json {')).toEqual(DEFAULT_RECORDS);
    expect(parseRecords('null')).toEqual(DEFAULT_RECORDS);
    expect(parseRecords('{"bestTimeMs":"fast","longestCombo":-3,"muted":"yes"}')).toEqual(DEFAULT_RECORDS);
    expect(parseRecords('{"bestTimeMs":-5,"longestCombo":4.9}')).toEqual({ bestTimeMs: null, longestCombo: 4, muted: false });
    expect(parseRecords('{"bestTimeMs":43210,"longestCombo":12,"muted":true,"extra":1}'))
      .toEqual({ bestTimeMs: 43210, longestCombo: 12, muted: true });
    const mem = new MemoryStore();
    mem.setItem(STORAGE_KEY, '{broken');
    const store = new RecordStore(mem);
    expect(store.get()).toEqual(DEFAULT_RECORDS);
    expect(store.recordRun('guanYu', 10_000, 1).records.bestTimeMs).toBe(10_000);
  });
});
