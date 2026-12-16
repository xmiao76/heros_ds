import Phaser from 'phaser';
import manifestJson from '../generated/animations.json';
import {
  frameIndexAt,
  type AnimationManifest,
  type FighterManifest,
  type ManifestClip,
} from '../animTypes';
import type { GameApp } from '../app';
import { BOSS } from '../constants';
import { broadSwingZone, grabZone, rushZone, spinZone, type RectZone } from '../combatZones';
import type { DuelEvent, DuelView, FighterView } from '../sim/types';

const MANIFEST = manifestJson as unknown as AnimationManifest;
const CANVAS_W = 1280;

interface Mote {
  img: Phaser.GameObjects.Image;
  x: number;
  y: number;
  phase: number;
  speed: number;
  baseAlpha: number;
}

interface Puff {
  img: Phaser.GameObjects.Image;
  vx: number;
  vy: number;
  age: number;
  life: number;
  fromScale: number;
  toScale: number;
  alpha: number;
}

interface Spark {
  img: Phaser.GameObjects.Image;
  vx: number;
  vy: number;
  gravity: number;
  age: number;
  life: number;
  scale: number;
}

interface RingFx {
  img: Phaser.GameObjects.Image;
  age: number;
  life: number;
  fromScale: number;
  toScale: number;
  alpha: number;
}

interface FloatingText {
  obj: Phaser.GameObjects.Text;
  age: number;
  life: number;
  vy: number;
}

function clamp(v: number, lo: number, hi: number): number {
  return v < lo ? lo : v > hi ? hi : v;
}

function rand(lo: number, hi: number): number {
  return lo + Math.random() * (hi - lo);
}

/**
 * Phaser scene: draws the arena actors on the transparent canvas, pressure
 * telegraphs, shadows, dust/spark effects and drifting motes. Everything is
 * driven by the simulation tick state, not by Phaser's own animation clocks,
 * so contact poses align with combat ticks even when rendering is slow.
 */
export class DuelScene extends Phaser.Scene {
  private readonly host: GameApp;

  private playerSprite!: Phaser.GameObjects.Sprite;
  private bossSprite!: Phaser.GameObjects.Sprite;
  private playerShadow!: Phaser.GameObjects.Image;
  private bossShadow!: Phaser.GameObjects.Image;
  private telegraphGfx!: Phaser.GameObjects.Graphics;
  private warnText!: Phaser.GameObjects.Text;

  private motes: Mote[] = [];
  private puffs: Puff[] = [];
  private sparks: Spark[] = [];
  private rings: RingFx[] = [];
  private floaters: FloatingText[] = [];

  private attractMs = 0;
  private sceneTimeMs = 0;
  private playerTex = '';
  private bossTex = '';

  constructor(host: GameApp) {
    super({ key: 'DuelScene' });
    this.host = host;
  }

  preload(): void {
    this.load.on('loaderror', (file: { key?: string; url?: string }) => {
      // Surfaced in the console (and caught by browser tests) if a page fails.
      console.error('[assets] failed to load', file?.key, file?.url);
    });
    for (const side of ['player', 'boss'] as const) {
      const fm = MANIFEST.fighters[side];
      for (const page of fm.pages) {
        this.load.atlas(page.key, page.image, page.json);
      }
    }
  }

  create(): void {
    this.makeFxTextures();
    this.createMotes();

    this.telegraphGfx = this.add.graphics().setDepth(9);

    this.playerShadow = this.add.image(0, 0, 'fx-shadow').setAlpha(0.5).setDepth(12);
    this.bossShadow = this.add.image(0, 0, 'fx-shadow').setAlpha(0.55).setDepth(12).setScale(1.15, 1.05);

    const pFm = MANIFEST.fighters.player;
    const bFm = MANIFEST.fighters.boss;
    const pFrame = this.firstFrame(pFm);
    const bFrame = this.firstFrame(bFm);
    this.playerSprite = this.add.sprite(0, 0, pFrame.page, pFrame.frame).setVisible(true).setDepth(20);
    this.bossSprite = this.add.sprite(0, 0, bFrame.page, bFrame.frame).setVisible(true).setDepth(20);
    this.applyOrigin(this.playerSprite, pFm);
    this.applyOrigin(this.bossSprite, bFm);

    this.warnText = this.add
      .text(0, 0, '', {
        fontFamily: '"Bahnschrift", "Segoe UI", "Trebuchet MS", sans-serif',
        fontSize: '12px',
        fontStyle: 'bold',
        color: '#ffe2b3',
        backgroundColor: 'rgba(9, 8, 6, 0.74)',
        padding: { left: 9, right: 9, top: 4, bottom: 4 },
        align: 'center',
      })
      .setOrigin(0.5, 1)
      .setDepth(85)
      .setVisible(false)
      .setLetterSpacing(1.6)
      .setShadow(0, 1, 'rgba(0,0,0,0.9)', 3);

    this.host.onSceneReady(this);
  }

  /** Called by the app when a new duel starts; clears transient effects. */
  resetForNewDuel(_sim: unknown): void {
    for (const p of this.puffs) p.img.destroy();
    for (const s of this.sparks) s.img.destroy();
    for (const r of this.rings) r.img.destroy();
    for (const f of this.floaters) f.obj.destroy();
    this.puffs = [];
    this.sparks = [];
    this.rings = [];
    this.floaters = [];
    this.warnText?.setVisible(false);
    this.telegraphGfx?.clear();
    this.playerTex = '';
    this.bossTex = '';
  }

  // ── Textures ──────────────────────────────────────────────────────────

  private makeFxTextures(): void {
    const makeCanvas = (key: string, w: number, h: number, draw: (ctx: CanvasRenderingContext2D) => void): void => {
      if (this.textures.exists(key)) return;
      const tex = this.textures.createCanvas(key, w, h);
      if (!tex) return;
      const ctx = tex.getContext();
      draw(ctx);
      tex.refresh();
    };

    makeCanvas('fx-shadow', 160, 80, (ctx) => {
      ctx.save();
      ctx.translate(80, 40);
      ctx.scale(1, 0.44);
      const g = ctx.createRadialGradient(0, 0, 4, 0, 0, 78);
      g.addColorStop(0, 'rgba(0,0,0,0.9)');
      g.addColorStop(0.5, 'rgba(0,0,0,0.55)');
      g.addColorStop(0.82, 'rgba(0,0,0,0.16)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(0, 0, 78, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });

    makeCanvas('fx-dust', 64, 64, (ctx) => {
      const g = ctx.createRadialGradient(32, 32, 1, 32, 32, 31);
      g.addColorStop(0, 'rgba(255,255,255,0.82)');
      g.addColorStop(0.45, 'rgba(255,255,255,0.36)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
    });

    makeCanvas('fx-spark', 32, 32, (ctx) => {
      const g = ctx.createRadialGradient(16, 16, 0, 16, 16, 15);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.32, 'rgba(255,255,255,0.85)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 32, 32);
    });

    makeCanvas('fx-ring', 128, 128, (ctx) => {
      const g = ctx.createRadialGradient(64, 64, 30, 64, 64, 62);
      g.addColorStop(0, 'rgba(255,255,255,0)');
      g.addColorStop(0.5, 'rgba(255,255,255,0.14)');
      g.addColorStop(0.72, 'rgba(255,255,255,0.88)');
      g.addColorStop(0.86, 'rgba(255,255,255,0.25)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 128, 128);
    });

    makeCanvas('fx-mote', 16, 16, (ctx) => {
      const g = ctx.createRadialGradient(8, 8, 0, 8, 8, 7.5);
      g.addColorStop(0, 'rgba(255,255,255,0.95)');
      g.addColorStop(0.5, 'rgba(255,255,255,0.42)');
      g.addColorStop(1, 'rgba(255,255,255,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 16, 16);
    });
  }

  private createMotes(): void {
    for (let i = 0; i < 26; i++) {
      const x = rand(30, CANVAS_W - 30);
      const y = rand(110, 640);
      const img = this.add
        .image(x, y, 'fx-mote')
        .setTint(0xffe2ae)
        .setAlpha(rand(0.1, 0.4))
        .setScale(rand(0.28, 0.9))
        .setDepth(2.5)
        .setBlendMode(Phaser.BlendModes.ADD);
      this.motes.push({
        img,
        x,
        y,
        phase: rand(0, Math.PI * 2),
        speed: rand(4, 15),
        baseAlpha: img.alpha,
      });
    }
  }

  private firstFrame(fm: FighterManifest): { page: string; frame: string } {
    const anim = fm.animations.idle ?? Object.values(fm.animations)[0];
    const frame = anim?.frames?.[0];
    if (!frame) throw new Error('Animation manifest has no frames');
    return { page: frame.page, frame: frame.frame };
  }

  private applyOrigin(sprite: Phaser.GameObjects.Sprite, fm: FighterManifest): void {
    const [cw, ch] = fm.canvas;
    const [px, py] = fm.pivot;
    sprite.setOrigin(px / cw, py / ch);
  }

  // ── Frame loop ────────────────────────────────────────────────────────

  update(_time: number, delta: number): void {
    // Match the fixed stepper's 80 ms frame clamp (up to 5 ticks per frame), so
    // slow software-rendered frames do not silently stretch combat wall time.
    const deltaClamped = Math.min(Math.max(0, delta), 80);
    this.host.tick(deltaClamped);
    this.attractMs += deltaClamped;
    this.sceneTimeMs += this.host.mode === 'paused' ? 0 : deltaClamped;

    const view = this.host.sim.view();
    const mode = this.host.mode;
    const fxDt = mode === 'paused' ? 0 : deltaClamped;
    const attractTick = Math.floor(this.attractMs / (1000 / 60));

    this.renderFighters(view, mode, attractTick);
    this.drawTelegraph(this.telegraphGfx, view, this.sceneTimeMs / 1000);
    this.updateMotes(fxDt, this.sceneTimeMs / 1000);
    this.updateFx(fxDt);
  }

  private playerAnimFor(view: DuelView): string {
    const p = view.player;
    switch (p.state) {
      case 'attack':
        return p.action;
      case 'knockdown':
        return p.downedByThrow ? 'downedThrow' : 'knockdown';
      default:
        return p.state;
    }
  }

  private bossAnimFor(view: DuelView): string {
    return view.boss.state;
  }

  private clipOf(fm: FighterManifest, key: string): { clip: ManifestClip; key: string } {
    const direct = fm.animations[key];
    if (direct) return { clip: direct, key };
    const idle = fm.animations.idle ?? Object.values(fm.animations)[0];
    return { clip: idle, key: 'idle' };
  }

  private renderFighters(view: DuelView, mode: string, attractTick: number): void {
    const pFm = MANIFEST.fighters.player;
    const bFm = MANIFEST.fighters.boss;
    const preview = mode === 'title' || mode === 'loading';

    const pAnim = preview ? 'idle' : this.playerAnimFor(view);
    const bAnim = preview ? 'idle' : this.bossAnimFor(view);
    const pClip = this.clipOf(pFm, pAnim);
    const bClip = this.clipOf(bFm, bAnim);

    const pTick = preview ? attractTick : view.player.stateTick;
    const bTick = preview ? attractTick + 30 : view.boss.stateTick;

    const pFrame = pClip.clip.frames[frameIndexAt(pClip.clip, pTick)];
    const bFrame = bClip.clip.frames[frameIndexAt(bClip.clip, bTick)];

    const pKey = `${pFrame.page}/${pFrame.frame}`;
    if (pKey !== this.playerTex) {
      this.playerTex = pKey;
      this.playerSprite.setTexture(pFrame.page, pFrame.frame);
    }
    const bKey = `${bFrame.page}/${bFrame.frame}`;
    if (bKey !== this.bossTex) {
      this.bossTex = bKey;
      this.bossSprite.setTexture(bFrame.page, bFrame.frame);
    }

    this.drawFighter(this.playerSprite, this.playerShadow, view.player, pFm, pClip.clip, true);
    this.drawFighter(this.bossSprite, this.bossShadow, view.boss, bFm, bClip.clip, false);
  }

  private drawFighter(
    sprite: Phaser.GameObjects.Sprite,
    shadow: Phaser.GameObjects.Image,
    f: FighterView,
    fm: FighterManifest,
    clip: ManifestClip,
    isPlayer: boolean,
  ): void {
    const off = clip.offset ?? [0, 0];
    // Keep downed / hitstun sprites fully inside the 1280px stage. A thrown
    // Guan Yu can otherwise land partly off-screen when Lü Bu grabs near a
    // side wall (the lying frames extend ~220-270 px from the pivot).
    let baseX = f.x;
    if (isPlayer && (f.state === 'knockdown' || f.state === 'getup' || f.state === 'defeat' || f.state === 'hit')) {
      baseX = Math.min(1280 - 232, Math.max(232, baseX));
    } else if (!isPlayer && (f.state === 'knockdown' || f.state === 'getup' || f.state === 'defeat' || f.state === 'hit')) {
      baseX = Math.min(1280 - 276, Math.max(276, baseX));
    }
    const x = baseX + off[0] * f.facing;
    const y = f.y + off[1];
    sprite.setPosition(x, y);
    sprite.setFlipX(f.facing !== fm.baseFacing);
    // Lü Bu holds Guan Yu in front of his own torso, so the seized player is
    // lifted above the boss layer while grabbed. Guan Yu is also drawn above
    // Lü Bu during his own strikes so the guandao/crescent blade and its
    // contact stay visible instead of disappearing behind the boss's body.
    // At rest/while hit or downed, the taller boss still draws in front.
    const grabbedInFront = isPlayer && f.state === 'grabbed';
    const strikingInFront =
      isPlayer && (f.state === 'attack' || f.state === 'rush' || f.state === 'jumpKick' || f.state === 'burst' || f.state === 'jump');
    sprite.setDepth(
      20 + f.y / 100 + (grabbedInFront ? 0.06 : strikingInFront ? 0.04 : isPlayer ? 0.02 : 0.03),
    );

    // Ground shadow: shrinks and fades with height; a seized victim casts no
    // separate ground shadow (they are held off the ground).
    const airborne = f.state === 'jump' || f.state === 'jumpKick' || f.state === 'thrown';
    const z = airborne ? f.z : 0;
    const shrink = clamp(1 - z / 260, 0.42, 1);
    const hidden = f.state === 'grabbed';
    const widthScale = isPlayer ? 0.86 : 1.06;
    shadow.setPosition(baseX, f.y + 7);
    shadow.setScale(widthScale * shrink, widthScale * 0.92 * shrink);
    shadow.setAlpha(hidden ? 0 : (isPlayer ? 0.48 : 0.56) * shrink);
    shadow.setDepth(12 + f.y / 100);

    // Brief invulnerability ring at the feet for wake-up protection / burst.
    if (!hidden && f.invulnerable && (f.state === 'getup' || f.state === 'idle' || f.state === 'walk' || f.state === 'burst' || f.state === 'knockdown')) {
      // Drawn in telegraph layer via drawProtection below (keeps this method light).
    }
  }

  // ── Ground telegraphs ─────────────────────────────────────────────────

  private drawTelegraph(gfx: Phaser.GameObjects.Graphics, view: DuelView, t: number): void {
    gfx.clear();
    const b = view.boss;
    const simBoss = this.host.sim.boss;
    const pulse = 0.5 + 0.5 * Math.sin(t * 11);
    const tv = b.telegraph;
    let label = '';
    let labelColor = '#ffe2b3';
    let labelX = clamp(b.x, 130, CANVAS_W - 130);
    let labelY = Math.max(104, b.y - 452);

    // Wake-up / burst protection rings (subtle pale ring under the fighter).
    this.drawProtectionRing(gfx, view.player, true, t);
    this.drawProtectionRing(gfx, view.boss, false, t);

    if (tv) {
      switch (tv.kind) {
        case 'broadSwing': {
          const f = tv.facing;
          const zone = broadSwingZone(tv.x, tv.y, f);
          // The warning is the exact damage rectangle (with a visible outline),
          // so there is no "safe-looking" spot inside the real reach.
          gfx.fillStyle(0xff9a3d, 0.11 + 0.035 * pulse);
          gfx.fillRect(zone.x0, zone.y0, zone.x1 - zone.x0, zone.y1 - zone.y0);
          gfx.lineStyle(2, 0xffc06e, 0.62 + 0.18 * pulse);
          gfx.strokeRect(zone.x0, zone.y0, zone.x1 - zone.x0, zone.y1 - zone.y0);
          // Sweep bar travelling across the full forward face inside the zone.
          const farX = f > 0 ? zone.x1 : zone.x0;
          const nearX = f > 0 ? zone.x0 : zone.x1;
          const sweepY = zone.y0 + (zone.y1 - zone.y0) * (0.08 + 0.84 * tv.progress);
          gfx.lineStyle(2.5, 0xffe0a2, 0.72);
          gfx.lineBetween(nearX + f * 8, tv.y, farX - f * 6, sweepY);
          gfx.lineStyle(4, 0xffd28c, 0.55 + 0.15 * pulse);
          gfx.lineBetween(farX, zone.y0, farX, zone.y1);
          // Forward chevrons hinting at the direction of the swing.
          for (let k = 1; k <= 3; k++) {
            const cx = nearX + (farX - nearX) * (k / 4);
            for (const sy of [-0.45, 0.45]) {
              const yy = tv.y + (zone.y1 - tv.y) * sy;
              gfx.lineStyle(1.5, 0xffdca4, 0.4);
              gfx.lineBetween(cx - f * 8, yy - 6, cx + f * 5, yy);
              gfx.lineBetween(cx - f * 8, yy + 6, cx + f * 5, yy);
            }
          }
          label = 'BROAD SWING';
          labelColor = '#ffd08a';
          labelX = clamp(tv.x + f * 36, 130, CANVAS_W - 130);
          break;
        }
        case 'rush': {
          const f = tv.facing;
          const zone = rushZone(tv.x, tv.y, f);
          this.drawRushLane(gfx, zone, f, t, pulse, 0.09 + 0.03 * pulse, 0.56 + 0.18 * pulse);
          label = 'ROLLING RUSH';
          labelColor = '#ffad87';
          labelX = clamp(tv.x + f * Math.min(BOSS.rush.maxTravel * 0.35, 150), 140, CANVAS_W - 140);
          break;
        }
        case 'grab': {
          const f = tv.facing;
          const zone = grabZone(tv.x, tv.y, f);
          gfx.fillStyle(0xdd85d6, 0.13 + 0.04 * pulse);
          gfx.fillRect(zone.x0, zone.y0, zone.x1 - zone.x0, zone.y1 - zone.y0);
          gfx.lineStyle(2, 0xf0a8e8, 0.62 + 0.18 * pulse);
          gfx.strokeRect(zone.x0, zone.y0, zone.x1 - zone.x0, zone.y1 - zone.y0);
          // Grip marks at the far edge, kept inside the real reach.
          const farX = f > 0 ? zone.x1 - 20 : zone.x0 + 20;
          gfx.lineStyle(2, 0xffd1f8, 0.6 + 0.2 * pulse);
          gfx.lineBetween(farX - 9, tv.y - 8, farX + 9, tv.y + 8);
          gfx.lineBetween(farX - 9, tv.y + 8, farX + 9, tv.y - 8);
          gfx.lineStyle(2, 0xf0a8e8, 0.42);
          gfx.lineBetween(zone.x0 + 4, tv.y, zone.x1 - 4, tv.y);
          label = 'GRAB';
          labelColor = '#f2b6e8';
          labelX = clamp(tv.x + f * 24, 130, CANVAS_W - 130);
          break;
        }
        case 'spin': {
          const zone = spinZone(tv.x, tv.y);
          gfx.fillStyle(0xdf4e3d, 0.1 + 0.045 * pulse);
          gfx.fillEllipse(zone.cx, zone.cy, zone.rx * 2, zone.ry * 2);
          gfx.lineStyle(2, 0xff8a6a, 0.6 + 0.2 * pulse);
          gfx.strokeEllipse(zone.cx, zone.cy, zone.rx * 2, zone.ry * 2);
          // Rotating dashed inner ring to distinguish the sweep.
          const spinRot = t * 3.2;
          for (let k = 0; k < 6; k++) {
            const a0 = spinRot + (k * Math.PI * 2) / 6;
            const a1 = a0 + 0.55;
            const p0 = { x: zone.cx + Math.cos(a0) * zone.rx * 0.72, y: zone.cy + Math.sin(a0) * zone.ry * 0.72 };
            const p1 = { x: zone.cx + Math.cos(a1) * zone.rx * 0.72, y: zone.cy + Math.sin(a1) * zone.ry * 0.72 };
            gfx.lineStyle(2, 0xffc3a6, 0.5);
            gfx.lineBetween(p0.x, p0.y, p1.x, p1.y);
          }
          label = 'SPINNING BREAKAWAY';
          labelColor = '#ff9d83';
          labelX = clamp(tv.x, 160, CANVAS_W - 160);
          break;
        }
        case 'guard': {
          const f = tv.facing;
          const pts: Phaser.Types.Math.Vector2Like[] = [{ x: tv.x, y: tv.y }];
          for (let i = 0; i <= 12; i++) {
            const a = -1.05 + (2.1 * i) / 12;
            pts.push({ x: tv.x + f * Math.cos(a) * 82, y: tv.y + Math.sin(a) * 34 });
          }
          gfx.fillStyle(0xf1c467, 0.07 + 0.03 * pulse);
          gfx.fillPoints(pts, true);
          gfx.lineStyle(2, 0xf6d892, b.guardActive ? 0.55 + 0.2 * pulse : 0.3);
          gfx.strokePoints(pts, true);
          label = 'GUARD';
          labelColor = '#f5d48e';
          labelX = clamp(tv.x + f * 12, 130, CANVAS_W - 130);
          break;
        }
        case 'phaseShift': {
          const rx = 118 + 6 * pulse;
          gfx.lineStyle(2.5, 0xffb46b, 0.42 + 0.25 * pulse);
          gfx.strokeEllipse(tv.x, tv.y, rx * 2, 78 + 8 * pulse);
          break;
        }
      }
    } else if (b.state === 'spin') {
      // Active spin frames after the warning ellipse disappears: same footprint
      // as the warning, so the damaging area is still fully marked.
      const zone = spinZone(b.x, b.y);
      const rx = zone.rx;
      const ry = zone.ry;
      const activeEnd = BOSS.spin.activeEnd;
      const alpha = b.stateTick < activeEnd ? 0.5 : Math.max(0.08, 0.3 - (b.stateTick - activeEnd) * 0.02);
      gfx.fillStyle(0xdf4e3d, 0.08 * alpha * 2);
      gfx.fillEllipse(zone.cx, zone.cy, rx * 2, ry * 2);
      gfx.lineStyle(2, 0xff8a6a, alpha);
      gfx.strokeEllipse(zone.cx, zone.cy, rx * 2, ry * 2);
      // Sweeping blade streak for the active frames.
      const sweepAngle = t * 14;
      for (let k = 0; k < 2; k++) {
        const a = sweepAngle + k * Math.PI;
        const p0 = { x: b.x + Math.cos(a) * rx * 0.72, y: b.y + Math.sin(a) * ry * 0.72 };
        const p1 = { x: b.x + Math.cos(a + 0.9) * rx * 0.98, y: b.y + Math.sin(a + 0.9) * ry * 0.98 };
        gfx.lineStyle(2, 0xffd1b5, b.stateTick < activeEnd ? 0.65 : 0.25);
        gfx.lineBetween(p0.x, p0.y, p1.x, p1.y);
      }
      if (b.stateTick < activeEnd) {
        label = 'SPINNING BREAKAWAY';
        labelColor = '#ff9d83';
        labelX = clamp(b.x, 160, CANVAS_W - 160);
      }
    } else if (b.state === 'rushCharge') {
      // Active rush lane: draw the entire reachable lane (max travel + front
      // hit reach, plus the small reach behind the start) for the locked
      // direction, so every point that can still be hit is visibly covered.
      const f = simBoss.rushDir;
      const laneY = simBoss.rushLaneY;
      const depth = BOSS.rush.depth;
      const zone = rushZone(simBoss.rushStartX, laneY, f);
      this.drawRushLane(gfx, zone, f, t, pulse, 0.08, 0.42 + 0.18 * pulse);
      // Speed streaks behind the charging Lü Bu, clamped inside the lane.
      for (let k = 0; k < 4; k++) {
        const yy = laneY - depth * 0.6 + (k * depth * 1.2) / 3;
        const len = 46 + ((t * 240 + k * 37) % 60);
        gfx.lineStyle(1.5, 0xffc7a4, 0.26);
        gfx.lineBetween(clamp(simBoss.x + f * 20, 4, CANVAS_W - 4), yy, clamp(simBoss.x + f * (20 + len), 4, CANVAS_W - 4), yy);
      }
      // Current leading edge, kept inside the lane.
      const front = clamp(simBoss.x + f * BOSS.rush.hitReachFront, Math.max(0, Math.min(zone.x0, zone.x1)), Math.min(CANVAS_W, Math.max(zone.x0, zone.x1)));
      gfx.lineStyle(3, 0xffd0ae, 0.58);
      gfx.lineBetween(front, laneY - depth, front, laneY + depth);
      label = 'ROLLING RUSH';
      labelColor = '#ffad87';
      labelX = clamp(simBoss.x, 140, CANVAS_W - 140);
    } else if (b.state === 'broadSwing' && b.stateTick >= BOSS.broadSwing.activeEnd - 4 && b.stateTick < BOSS.broadSwing.activeEnd) {
      // (Telegraph covers this window; kept for completeness if data clears early.)
      gfx.lineStyle(2, 0xffd08a, 0.4);
    }

    if (label) {
      this.warnText.setVisible(true).setText(label).setColor(labelColor).setPosition(labelX, labelY);
    } else {
      this.warnText.setVisible(false);
    }
  }

  /**
   * Draws the whole reachable Rolling Rush lane. The rectangle is derived from
   * the same constants the simulation uses for hit resolution (max travel +
   * front reach, back reach, lane depth), so the warning never understates the
   * damaging strip. Only the on-screen part is painted.
   */
  private drawRushLane(
    gfx: Phaser.GameObjects.Graphics,
    zone: RectZone,
    facing: number,
    t: number,
    pulse: number,
    fillAlpha: number,
    lineAlpha: number,
  ): void {
    const left = Math.max(0, zone.x0);
    const right = Math.min(CANVAS_W, zone.x1);
    const width = Math.max(3, right - left);
    gfx.fillStyle(0xff6a45, fillAlpha);
    gfx.fillRect(left, zone.y0, width, zone.y1 - zone.y0);
    gfx.lineStyle(2, 0xff9568, lineAlpha);
    gfx.strokeRect(left, zone.y0, width, zone.y1 - zone.y0);
    // Leading-edge bar at the far end of the reachable strip.
    const farX = clamp(facing > 0 ? zone.x1 : zone.x0, 4, CANVAS_W - 4);
    gfx.lineStyle(3, 0xffc09c, 0.55 + 0.12 * pulse);
    gfx.lineBetween(farX, zone.y0, farX, zone.y1);
    // Animated chevrons flowing in the rush direction across the whole lane.
    const nearX = facing > 0 ? zone.x0 : zone.x1;
    const spacing = 64;
    const offset = ((t * 140) % spacing) * (facing > 0 ? 1 : -1);
    const laneLength = Math.abs(zone.x1 - zone.x0);
    for (let d = 18 + offset; d < laneLength - 14; d += spacing) {
      const cx = nearX + facing * d;
      if (cx < 24 || cx > CANVAS_W - 24) continue;
      gfx.lineStyle(2, 0xffc892, 0.46);
      gfx.lineBetween(cx - facing * 9, zone.y0 + 12, cx + facing * 3, zone.y0 + 25);
      gfx.lineBetween(cx - facing * 9, zone.y1 - 12, cx + facing * 3, zone.y1 - 25);
    }
  }

  private drawProtectionRing(
    gfx: Phaser.GameObjects.Graphics,
    f: FighterView,
    isPlayer: boolean,
    t: number,
  ): void {
    if (!f.invulnerable) return;
    if (f.state === 'knockdown' || f.state === 'grabbed' || f.state === 'thrown' || f.state === 'defeat') return;
    const pulse = 0.5 + 0.5 * Math.sin(t * 8);
    const alpha = f.state === 'burst' ? 0.5 + 0.2 * pulse : 0.28 + 0.16 * pulse;
    const rx = isPlayer ? 46 : 56;
    const ry = isPlayer ? 17 : 20;
    gfx.lineStyle(2, 0xf7e6b8, alpha);
    gfx.strokeEllipse(f.x, f.y + 3, rx * 2, ry * 2);
    gfx.lineStyle(1, 0xfff5da, alpha * 0.55);
    gfx.strokeEllipse(f.x, f.y + 3, rx * 1.45, ry * 1.45);
  }

  // ── Ambient motes ─────────────────────────────────────────────────────

  private updateMotes(dtMs: number, t: number): void {
    const dt = dtMs / 1000;
    for (const m of this.motes) {
      if (dt > 0) {
        m.x += (m.speed + Math.sin(t * 0.4 + m.phase) * 6) * dt;
        if (m.x > CANVAS_W + 20) m.x = -20;
      }
      const y = m.y + Math.sin(t * 0.35 + m.phase) * 12;
      m.img.setPosition(m.x, y);
      m.img.setAlpha(m.baseAlpha * (0.72 + 0.28 * Math.sin(t * 0.7 + m.phase * 2)));
    }
  }

  // ── Combat VFX ────────────────────────────────────────────────────────

  handleSimEvent(e: DuelEvent): void {
    if (!this.scene.isActive()) return;
    const sim = this.host.sim;
    switch (e.type) {
      case 'hit': {
        const x = e.x ?? (e.who === 'player' ? sim.player.x : sim.boss.x);
        const y = e.y ?? (e.who === 'player' ? sim.player.y - 110 : sim.boss.y - 120);
        const heavy = !!e.heavy || (e.damage ?? 0) >= 14;
        const targetPlayer = e.who === 'player';
        if (targetPlayer) {
          this.spawnSparks(x, y, heavy ? 12 : 6, heavy ? [0xffb07a, 0xff6b52, 0xffe0b8] : [0xffc79b, 0xff8d70, 0xffe6cc], heavy ? 1.25 : 0.9);
          this.spawnRing(x, y, heavy ? 0.9 : 0.55, heavy ? 0xff9a72 : 0xffc9a2, 300, 0.55);
          this.spawnPuffs(x, sim.player.y + 2, heavy ? 6 : 3, 0.85);
          this.cameras.main.shake(heavy ? 150 : 85, heavy ? 0.0042 : 0.0022);
          if ((e.damage ?? 0) > 0) this.spawnFloater(x, y - 26, `−${e.damage}`, heavy ? '#ffb59b' : '#ffd0b8', heavy ? 28 : 22);
        } else {
          this.spawnSparks(x, y, heavy ? 13 : 6, heavy ? [0xffe3a1, 0xffbf63, 0xfff3d2] : [0xffe9bb, 0xffc879, 0xfff6e2], heavy ? 1.2 : 0.85);
          this.spawnRing(x, y, heavy ? 0.95 : 0.52, heavy ? 0xffd286 : 0xffe7bb, 320, 0.52);
          if (heavy) {
            this.spawnPuffs(x, sim.boss.y + 2, 5, 0.95);
            this.cameras.main.shake(130, 0.0032);
          } else {
            this.cameras.main.shake(60, 0.0012);
          }
          if ((e.damage ?? 0) > 0) {
            this.spawnFloater(x, y - 30, `−${e.damage}`, heavy ? '#ffe19a' : '#f8ecd2', heavy ? 30 : 22);
          }
        }
        break;
      }
      case 'attackBlocked': {
        const x = e.x ?? sim.boss.x;
        const y = (e.y ?? sim.boss.y) - 130;
        this.spawnSparks(x, y, 7, [0xd9efff, 0xfff4cf, 0xa9d7ff], 0.85);
        this.spawnRing(x, y, 0.5, 0xcfe7ff, 240, 0.5);
        this.spawnFloater(x, y - 34, 'BLOCKED', '#e8f1ff', 15, true);
        this.cameras.main.shake(55, 0.0014);
        break;
      }
      case 'burstStart': {
        this.spawnRing(sim.player.x, sim.player.y - 70, 0.7, 0xffe1a6, 380, 0.55);
        break;
      }
      case 'burstCost': {
        this.spawnFloater(sim.player.x, sim.player.y - 250, '−5 HP', '#f6b394', 19);
        break;
      }
      case 'burstHit': {
        this.cameras.main.shake(160, 0.0042);
        break;
      }
      case 'dashStart': {
        this.spawnPuffs(sim.player.x, sim.player.y + 3, 4, 0.7, -sim.player.facing * 30);
        break;
      }
      case 'rushStart': {
        this.spawnPuffs(sim.player.x, sim.player.y + 3, 3, 0.8, -sim.player.facing * 35);
        break;
      }
      case 'jumpStart': {
        this.spawnPuffs(sim.player.x, sim.player.y + 3, 4, 0.65);
        break;
      }
      case 'land': {
        const x = e.x ?? sim.player.x;
        const y = e.y ?? sim.player.y;
        this.spawnPuffs(x, y + 2, 6, 0.85);
        this.spawnRing(x, y + 2, 0.45, 0xd9c39f, 220, 0.32, 0.42);
        break;
      }
      case 'step': {
        const x = e.x ?? sim.player.x;
        const y = e.y ?? sim.player.y;
        this.spawnPuffs(x - sim.player.facing * 12, y + 4, 2, 0.42);
        break;
      }
      case 'bossStep': {
        const x = e.x ?? sim.boss.x;
        const y = e.y ?? sim.boss.y;
        this.spawnPuffs(x, y + 4, 3, 0.62);
        break;
      }
      case 'grabConnect': {
        const x = e.x ?? sim.boss.x;
        const y = (e.y ?? sim.boss.y) - 120;
        this.spawnRing(x - sim.boss.facing * 40, y, 0.55, 0xf0b8ea, 300, 0.5);
        break;
      }
      case 'grabRelease': {
        this.spawnPuffs(sim.player.x, sim.player.y + 4, 4, 0.7, sim.boss.facing * 40);
        break;
      }
      case 'throwLand': {
        const x = e.x ?? sim.player.x;
        const y = e.y ?? sim.player.y;
        this.spawnPuffs(x, y + 3, 10, 1.15);
        this.spawnRing(x, y - 6, 0.9, 0xe3c79f, 440, 0.5, 0.36);
        this.cameras.main.shake(170, 0.0042);
        this.spawnFloater(x, y - 100, `−${e.damage ?? BOSS.grab.landingDamage}`, '#ffd0b8', 28);
        break;
      }
      case 'phaseShiftStart': {
        this.spawnRing(sim.boss.x, sim.boss.y + 2, 1.0, 0xffb16b, 420, 0.62, 0.34);
        this.spawnPuffs(sim.boss.x, sim.boss.y + 3, 6, 0.9);
        break;
      }
      case 'knockdown': {
        if (e.who === 'boss') {
          this.spawnPuffs(sim.boss.x, sim.boss.y + 3, 6, 0.9);
        }
        break;
      }
      case 'result': {
        // Gently widen the camera's breath on the final moment, no flashy effects.
        this.cameras.main.flash(260, 255, 240, 210, false);
        break;
      }
      default:
        break;
    }
  }

  private spawnPuffs(x: number, y: number, count: number, size = 0.8, biasX = 0): void {
    for (let i = 0; i < count; i++) {
      const img = this.add
        .image(x + rand(-18, 18), y + rand(-4, 4), 'fx-dust')
        .setTint(0xd2b387)
        .setAlpha(rand(0.22, 0.42))
        .setScale(rand(0.35, 0.7) * size)
        .setDepth(60 + y / 1000)
        .setBlendMode(Phaser.BlendModes.NORMAL);
      this.puffs.push({
        img,
        vx: rand(-24, 24) + biasX * 0.6,
        vy: rand(-26, -8),
        age: 0,
        life: rand(420, 760),
        fromScale: img.scale,
        toScale: img.scale * rand(1.9, 2.9),
        alpha: img.alpha,
      });
    }
  }

  private spawnSparks(x: number, y: number, count: number, colors: number[], power = 1): void {
    for (let i = 0; i < count; i++) {
      const angle = rand(-Math.PI, Math.PI);
      const speed = rand(55, 240) * power;
      const img = this.add
        .image(x + rand(-6, 6), y + rand(-8, 8), 'fx-spark')
        .setTint(colors[i % colors.length])
        .setAlpha(rand(0.7, 1))
        .setScale(rand(0.28, 0.62) * power)
        .setDepth(72)
        .setBlendMode(Phaser.BlendModes.ADD);
      this.sparks.push({
        img,
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed - 40,
        gravity: 330,
        age: 0,
        life: rand(220, 420),
        scale: img.scale,
      });
    }
  }

  private spawnRing(
    x: number,
    y: number,
    scale: number,
    tint: number,
    spreadPx: number,
    alpha: number,
    yScale = 0.62,
  ): void {
    const img = this.add
      .image(x, y, 'fx-ring')
      .setTint(tint)
      .setAlpha(alpha)
      .setScale(scale * 0.5, scale * 0.5 * yScale)
      .setDepth(68)
      .setBlendMode(Phaser.BlendModes.ADD);
    this.rings.push({
      img,
      age: 0,
      life: 300,
      fromScale: scale * 0.55,
      toScale: scale + spreadPx / 260,
      alpha,
    });
  }

  private spawnFloater(
    x: number,
    y: number,
    text: string,
    color: string,
    size = 22,
    small = false,
  ): void {
    const obj = this.add
      .text(x, y, text, {
        fontFamily: small
          ? '"Bahnschrift", "Segoe UI", "Trebuchet MS", sans-serif'
          : '"Palatino Linotype", "Book Antiqua", Georgia, serif',
        fontSize: `${size}px`,
        fontStyle: 'bold',
        color,
        stroke: '#17110a',
        strokeThickness: small ? 3 : 4,
      })
      .setOrigin(0.5)
      .setDepth(90)
      .setResolution(2);
    if (small) obj.setLetterSpacing(1.6);
    this.floaters.push({ obj, age: 0, life: small ? 760 : 840, vy: small ? 26 : 40 });
  }

  private updateFx(dtMs: number): void {
    if (dtMs <= 0) return;
    const dt = dtMs / 1000;

    for (let i = this.puffs.length - 1; i >= 0; i--) {
      const p = this.puffs[i];
      p.age += dtMs;
      const k = p.age / p.life;
      if (k >= 1) {
        p.img.destroy();
        this.puffs.splice(i, 1);
        continue;
      }
      p.img.x += p.vx * dt;
      p.img.y += p.vy * dt;
      p.vx *= 1 - 1.4 * dt;
      p.vy *= 1 - 1.1 * dt;
      p.img.setScale(Phaser.Math.Linear(p.fromScale, p.toScale, Math.sqrt(k)));
      p.img.setAlpha(p.alpha * (1 - k) * (1 - k));
    }

    for (let i = this.sparks.length - 1; i >= 0; i--) {
      const s = this.sparks[i];
      s.age += dtMs;
      const k = s.age / s.life;
      if (k >= 1) {
        s.img.destroy();
        this.sparks.splice(i, 1);
        continue;
      }
      s.vy += s.gravity * dt;
      s.vx *= 1 - 1.6 * dt;
      s.img.x += s.vx * dt;
      s.img.y += s.vy * dt;
      s.img.setAlpha((1 - k) * 0.95);
      s.img.setScale(s.scale * (1 - k * 0.55));
    }

    for (let i = this.rings.length - 1; i >= 0; i--) {
      const r = this.rings[i];
      r.age += dtMs;
      const k = r.age / r.life;
      if (k >= 1) {
        r.img.destroy();
        this.rings.splice(i, 1);
        continue;
      }
      const ease = 1 - (1 - k) * (1 - k);
      const s = Phaser.Math.Linear(r.fromScale, r.toScale, ease);
      r.img.setScale(s, s * 0.62);
      r.img.setAlpha(r.alpha * (1 - k) * (1 - k * 0.5));
    }

    for (let i = this.floaters.length - 1; i >= 0; i--) {
      const f = this.floaters[i];
      f.age += dtMs;
      const k = f.age / f.life;
      if (k >= 1) {
        f.obj.destroy();
        this.floaters.splice(i, 1);
        continue;
      }
      const rise = f.vy * dt * (1 - k * 0.7);
      f.obj.y -= rise;
      f.obj.setAlpha(k < 0.1 ? k / 0.1 : 1 - Math.pow(Math.max(0, (k - 0.55) / 0.45), 1.5));
      f.obj.setScale(k < 0.12 ? 0.8 + (k / 0.12) * 0.24 : 1.04 - k * 0.06);
    }
  }
}
