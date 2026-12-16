export interface ManifestFrame {
  tick: number;
  durationTicks: number;
  page: string;
  frame: string;
}

export interface ManifestEvent {
  tick: number;
  type: string;
  label?: string;
}

export interface ManifestClip {
  loop: boolean;
  totalTicks: number;
  frames: ManifestFrame[];
  events?: ManifestEvent[];
  source?: string;
  clip?: string;
  clipWindow?: [number, number];
  title?: string;
  /** Optional facing-local pixel offset applied when drawing this clip. */
  offset?: [number, number];
  /**
   * Optional clip-specific intrinsic facing. Use when a source clip's art
   * faces the opposite way from the fighter's base facing (e.g. Boss guard,
   * Player victory); the scene flips against this value instead of the
   * fighter-wide baseFacing.
   */
  baseFacing?: 1 | -1;
}

export interface ManifestPage {
  key: string;
  image: string;
  json: string;
}

export interface FighterManifest {
  canvas: [number, number];
  pivot: [number, number];
  baseFacing: 1 | -1;
  pages: ManifestPage[];
  animations: Record<string, ManifestClip>;
}

export interface AnimationManifest {
  version: number;
  generatedAt: string;
  fighters: {
    player: FighterManifest;
    boss: FighterManifest;
  };
}

/**
 * Return the frame index displayed for a clip at a given simulation tick.
 * Frames are sorted by tick. Looping clips wrap around `totalTicks`;
 * non-looping clips clamp to their final frame (a held pose).
 */
export function frameIndexAt(clip: Pick<ManifestClip, 'loop' | 'totalTicks' | 'frames'>, stateTick: number): number {
  const frames = clip.frames;
  if (frames.length === 0) return -1;
  let local = Number.isFinite(stateTick) ? Math.max(0, Math.floor(stateTick)) : 0;
  if (clip.loop) {
    const total = Math.max(1, clip.totalTicks);
    local = local % total;
  } else {
    local = Math.min(local, Math.max(0, clip.totalTicks));
  }
  let lo = 0;
  let hi = frames.length - 1;
  let ans = 0;
  while (lo <= hi) {
    const mid = (lo + hi) >> 1;
    if (frames[mid].tick <= local) {
      ans = mid;
      lo = mid + 1;
    } else {
      hi = mid - 1;
    }
  }
  return ans;
}

/** True when a non-looping clip has displayed its last frame. */
export function isClipFinished(clip: Pick<ManifestClip, 'loop' | 'totalTicks' | 'frames'>, stateTick: number): boolean {
  if (clip.loop) return false;
  return stateTick >= clip.totalTicks || clip.frames.length === 0;
}
