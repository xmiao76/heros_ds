import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';
import manifestJson from '../src/game/generated/animations.json';
import { frameIndexAt, isClipFinished, type AnimationManifest, type ManifestClip } from '../src/game/animTypes';
import { BOSS, PLAYER } from '../src/game/constants';

const manifest = manifestJson as unknown as AnimationManifest;

function eventsOf(clip: ManifestClip) {
  return Object.fromEntries((clip.events ?? []).map((e) => [e.type, e.tick]));
}

describe('frameIndexAt', () => {
  const clip = {
    loop: false,
    totalTicks: 10,
    frames: [
      { tick: 0, durationTicks: 3, page: 'p', frame: 'a' },
      { tick: 3, durationTicks: 4, page: 'p', frame: 'b' },
      { tick: 7, durationTicks: 3, page: 'p', frame: 'c' },
      { tick: 10, durationTicks: 0, page: 'p', frame: 'd' },
    ],
  };
  it('selects the last frame at or before the tick for non-looping clips', () => {
    expect(frameIndexAt(clip, -5)).toBe(0);
    expect(frameIndexAt(clip, 0)).toBe(0);
    expect(frameIndexAt(clip, 2)).toBe(0);
    expect(frameIndexAt(clip, 3)).toBe(1);
    expect(frameIndexAt(clip, 6)).toBe(1);
    expect(frameIndexAt(clip, 7)).toBe(2);
    expect(frameIndexAt(clip, 9)).toBe(2);
    expect(frameIndexAt(clip, 10)).toBe(3);
    expect(frameIndexAt(clip, 999)).toBe(3);
    expect(isClipFinished(clip, 9)).toBe(false);
    expect(isClipFinished(clip, 10)).toBe(true);
  });
  it('wraps looping clips modulo totalTicks', () => {
    const loop = { ...clip, loop: true, totalTicks: 10, frames: clip.frames.slice(0, 3) };
    expect(frameIndexAt(loop, 0)).toBe(0);
    expect(frameIndexAt(loop, 10)).toBe(0);
    expect(frameIndexAt(loop, 13)).toBe(1);
    expect(frameIndexAt(loop, 17)).toBe(2);
    expect(frameIndexAt(loop, 25)).toBe(1);
    expect(isClipFinished(loop, 500)).toBe(false);
  });
});

describe('animation manifest integrity', () => {
  const player = manifest.fighters.player;
  const boss = manifest.fighters.boss;
  const requiredPlayer = [
    'idle', 'walk', 'attack1', 'attack2', 'attack3', 'attack4', 'dash', 'rush', 'jump', 'jumpKick',
    'land', 'burst', 'hit', 'knockdown', 'downedThrow', 'getup', 'grabbed', 'thrown', 'victory', 'defeat',
  ];
  const requiredBoss = [
    'idle', 'walk', 'broadSwing', 'guard', 'rushWindup', 'rushCharge', 'rushRecover', 'grabWindup',
    'grabHold', 'grabRecover', 'throw', 'spinWindup', 'spin', 'hit', 'knockdown', 'getup', 'phaseShift',
    'victory', 'defeat',
  ];

  it('contains every animation the scene can request', () => {
    for (const key of requiredPlayer) expect(player.animations[key], `player:${key}`).toBeDefined();
    for (const key of requiredBoss) expect(boss.animations[key], `boss:${key}`).toBeDefined();
  });

  it('uses canonical canvases, pivots and facing', () => {
    expect(player.canvas).toEqual([560, 520]);
    expect(player.pivot).toEqual([280, 470]);
    expect(player.baseFacing).toBe(1);
    expect(boss.canvas).toEqual([640, 600]);
    expect(boss.pivot).toEqual([320, 548]);
    expect(boss.baseFacing).toBe(-1);
  });

  it('records clip-specific base facing for source clips drawn the opposite way', () => {
    // Lü Bu's guard reference sheet faces right from tick 2 through tick 58
    // even though his fighter base faces left; Guan Yu's victory stance is
    // drawn facing left (weapon/foot direction) although his fighter base faces right.
    expect(boss.animations.guard.baseFacing).toBe(1);
    expect(player.animations.victory.baseFacing).toBe(-1);
    const overrides = [
      ...Object.entries(player.animations).filter(([, c]) => c.baseFacing !== undefined).map(([k]) => `player:${k}`),
      ...Object.entries(boss.animations).filter(([, c]) => c.baseFacing !== undefined).map(([k]) => `boss:${k}`),
    ];
    expect(overrides.sort()).toEqual(['boss:guard', 'player:victory']);
    for (const [, c] of [...Object.entries(player.animations), ...Object.entries(boss.animations)]) {
      if (c.baseFacing !== undefined) expect([1, -1]).toContain(c.baseFacing);
    }
  });

  it('has sorted, well-formed frames and valid page references', () => {
    for (const [side, fm] of [['player', player], ['boss', boss]] as const) {
      const pageKeys = new Set(fm.pages.map((p) => p.key));
      expect(pageKeys.size).toBeGreaterThan(0);
      for (const [animKey, clip] of Object.entries(fm.animations)) {
        expect(clip.frames.length, `${side}:${animKey} frames`).toBeGreaterThan(0);
        expect(clip.frames[0].tick, `${side}:${animKey} starts at 0`).toBe(0);
        let prev = -1;
        for (const frame of clip.frames) {
          expect(frame.tick, `${side}:${animKey} sorted`).toBeGreaterThan(prev);
          prev = frame.tick;
          expect(frame.tick).toBeLessThanOrEqual(clip.totalTicks);
          expect(pageKeys.has(frame.page), `${side}:${animKey} page ${frame.page}`).toBe(true);
          expect(frame.frame.length).toBeGreaterThan(0);
        }
        if (!clip.loop) expect(clip.frames[clip.frames.length - 1].tick).toBe(clip.totalTicks);
        if (clip.loop) expect(clip.frames[clip.frames.length - 1].tick).toBeLessThan(clip.totalTicks);
      }
    }
  });

  it('every manifest frame exists in its atlas JSON and every page image exists on disk', () => {
    for (const [side, fm] of [['player', player], ['boss', boss]] as const) {
      const atlasFrames = new Map<string, Set<string>>();
      for (const page of fm.pages) {
        const imagePath = path.join('public', page.image);
        const jsonPath = path.join('public', page.json);
        expect(fs.existsSync(imagePath), imagePath).toBe(true);
        expect(fs.existsSync(jsonPath), jsonPath).toBe(true);
        const atlas = JSON.parse(fs.readFileSync(jsonPath, 'utf8')) as { frames: Record<string, unknown>; meta: { image: string; size: { w: number; h: number } } };
        expect(atlas.meta.image).toBe(path.basename(page.image));
        expect(atlas.meta.size.w).toBeLessThanOrEqual(4096);
        expect(atlas.meta.size.h).toBeLessThanOrEqual(4096);
        atlasFrames.set(page.key, new Set(Object.keys(atlas.frames)));
      }
      for (const [animKey, clip] of Object.entries(fm.animations)) {
        for (const frame of clip.frames) {
          expect(atlasFrames.get(frame.page)?.has(frame.frame), `${side}:${animKey} missing atlas frame ${frame.page}/${frame.frame}`).toBe(true);
        }
      }
    }
  });

  it('loop flags are set only on idle and walk', () => {
    for (const fm of [player, boss]) {
      for (const [key, clip] of Object.entries(fm.animations)) {
        expect(clip.loop, key).toBe(key === 'idle' || key === 'walk');
      }
    }
  });

  it('player animation lengths and contact markers match simulation constants', () => {
    expect(player.animations.idle.totalTicks).toBeGreaterThan(60);
    expect(player.animations.walk.totalTicks).toBeGreaterThan(60);
    for (let i = 0; i < 4; i++) {
      const spec = PLAYER.attacks[i];
      const clip = player.animations[spec.id];
      expect(clip.totalTicks, spec.id).toBe(spec.total);
      expect(eventsOf(clip).contact, `${spec.id} contact`).toBe(spec.hitTick);
    }
    expect(player.animations.dash.totalTicks).toBe(PLAYER.dash.ticks);
    expect(player.animations.rush.totalTicks).toBe(PLAYER.rush.total);
    expect(eventsOf(player.animations.rush).active).toBe(PLAYER.rush.activeStart);
    expect(eventsOf(player.animations.rush).activeEnd).toBe(PLAYER.rush.activeEnd);
    expect(eventsOf(player.animations.jumpKick).contact).toBe(PLAYER.jump.kick.hitTick);
    expect(player.animations.land.totalTicks).toBe(PLAYER.jump.landTicks);
    expect(player.animations.burst.totalTicks).toBe(PLAYER.burst.total);
    expect(eventsOf(player.animations.burst).contact).toBe(PLAYER.burst.hitTick);
    expect(player.animations.hit.totalTicks).toBe(PLAYER.hitTicks);
    expect(player.animations.knockdown.totalTicks).toBe(PLAYER.knockdownTicks);
    expect(player.animations.downedThrow.totalTicks).toBe(PLAYER.knockdownTicks);
    expect(player.animations.getup.totalTicks).toBe(PLAYER.getupTicks);
    expect(player.animations.grabbed.totalTicks).toBe(BOSS.grab.hold);
    expect(player.animations.thrown.totalTicks).toBe(BOSS.grab.flightTicks);
    expect(player.animations.defeat.totalTicks).toBeGreaterThanOrEqual(PLAYER.knockdownTicks);
  });

  it('boss animation lengths, events and active windows match simulation constants', () => {
    expect(boss.animations.broadSwing.totalTicks).toBe(BOSS.broadSwing.total);
    expect(eventsOf(boss.animations.broadSwing).contact).toBe(BOSS.broadSwing.windup);
    expect(boss.animations.guard.totalTicks).toBe(BOSS.guard.total);
    expect(eventsOf(boss.animations.guard).active).toBe(BOSS.guard.raise);
    expect(eventsOf(boss.animations.guard).activeEnd).toBe(BOSS.guard.lowerAt);
    expect(boss.animations.rushWindup.totalTicks).toBe(BOSS.rush.windup);
    expect(boss.animations.rushCharge.totalTicks).toBeGreaterThanOrEqual(24);
    expect(boss.animations.rushRecover.totalTicks).toBe(BOSS.rush.recover);
    expect(boss.animations.grabWindup.totalTicks).toBe(BOSS.grab.windup);
    expect(eventsOf(boss.animations.grabWindup).contact).toBe(BOSS.grab.windup);
    expect(boss.animations.grabHold.totalTicks).toBe(BOSS.grab.hold);
    expect(boss.animations.grabRecover.totalTicks).toBe(BOSS.grab.missRecover);
    expect(boss.animations.throw.totalTicks).toBe(BOSS.grab.throwTotal);
    expect(eventsOf(boss.animations.throw).release).toBe(BOSS.grab.releaseTick);
    expect(boss.animations.spinWindup.totalTicks).toBe(BOSS.spin.windup);
    expect(boss.animations.spin.totalTicks).toBe(BOSS.spin.total);
    expect(eventsOf(boss.animations.spin).active).toBe(BOSS.spin.activeStart);
    expect(eventsOf(boss.animations.spin).activeEnd).toBe(BOSS.spin.activeEnd);
    expect(boss.animations.hit.totalTicks).toBe(BOSS.hitTicks);
    expect(boss.animations.knockdown.totalTicks).toBe(BOSS.knockdownTicks);
    expect(boss.animations.getup.totalTicks).toBe(BOSS.getupTicks);
    expect(boss.animations.phaseShift.totalTicks).toBe(BOSS.phaseShiftTicks);
    expect(boss.animations.defeat.totalTicks).toBeGreaterThanOrEqual(BOSS.knockdownTicks);
  });
});
