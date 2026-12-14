/**
 * DuelScene — Phaser rendering layer: arena background, grounded fighters,
 * depth sorting, combat telegraphs, dust/sparks/floating numbers and camera
 * feedback.  It advances the app's fixed-step loop once per rendered frame.
 */
import Phaser from 'phaser';
import type { DuelApp } from '../app';
import { ARENA, MS_PER_TICK, VIEW_H, VIEW_W } from '../constants';
import { ANIM_DATA, lookupFrame, selectAnim, type FighterAnimData } from '../render/animTypes';
import type { SimEvent } from '../sim/types';

const DEPTH_SCALE_MIN = 0.82;
const DEPTH_SCALE_MAX = 0.94;
const SERIF = '"Palatino Linotype", "Book Antiqua", Palatino, Georgia, serif';

interface FighterView {
  who: 'guanYu' | 'luBu';
  data: FighterAnimData;
  nativeFacing: 1 | -1;
  sprite: Phaser.GameObjects.Image;
  shadow: Phaser.GameObjects.Image;
  frameKey: string;
  animKey: string;
  frameIndex: number;
  flashUntil: number;
}

interface Mote {
  img: Phaser.GameObjects.Image;
  baseX: number;
  baseY: number;
  ampX: number;
  ampY: number;
  speed: number;
  phase: number;
}

const assetUrl = (rel: string): string => new URL(rel, document.baseURI).toString();
const clamp01 = (v: number): number => (v < 0 ? 0 : v > 1 ? 1 : v);

export class DuelScene extends Phaser.Scene {
  private readonly app: DuelApp;
  private views!: { guanYu: FighterView; luBu: FighterView };
  private clockTicks = 0;
  private teleGfx!: Phaser.GameObjects.Graphics;
  private teleLabel!: Phaser.GameObjects.Text;
  private motes: Mote[] = [];
  private created = false;
  private lastWallMs = 0;

  constructor(app: DuelApp) {
    super({ key: 'DuelScene' });
    this.app = app;
  }

  preload(): void {
    this.load.image('arena', assetUrl('assets/arena/clearing.webp'));
    (['guanYu', 'luBu'] as const).forEach((who) => {
      for (const atlas of ANIM_DATA[who].atlases) {
        this.load.atlas(atlas.key, assetUrl(atlas.image), assetUrl(atlas.json));
      }
    });
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#0a0b0d');
    this.makeRuntimeTextures();
    const bg = this.add.image(0, 0, 'arena').setOrigin(0, 0).setDepth(-100);
    bg.setDisplaySize(VIEW_W, VIEW_H);

    // warm sunlight wash near the upper-left canopy gap (very subtle)
    const wash = this.add.graphics().setDepth(-90);
    wash.fillGradientStyle(0xffe2a8, 0xffe2a8, 0xffe2a8, 0xffe2a8, 0.10, 0.0, 0.0, 0.0);
    wash.fillRect(0, 0, 760, 420);

    this.createMotes();

    this.views = {
      guanYu: this.createFighter('guanYu', 1),
      luBu: this.createFighter('luBu', -1),
    };

    this.teleGfx = this.add.graphics().setDepth(2700);
    this.teleLabel = this.add.text(0, 0, '', {
      fontFamily: SERIF, fontSize: '25px', fontStyle: 'bold', color: '#ffd9a8',
      stroke: '#140d08', strokeThickness: 5,
    }).setOrigin(0.5, 1).setDepth(2701).setVisible(false);

    this.created = true;
    this.app.updateHud();
  }

  private makeRuntimeTextures(): void {
    if (!this.textures.exists('fx-shadow')) {
      const c = this.textures.createCanvas('fx-shadow', 160, 56)!;
      const ctx = c.getContext();
      ctx.save();
      ctx.translate(80, 28);
      ctx.scale(1, 0.35);
      ctx.translate(-80, -28);
      const g = ctx.createRadialGradient(80, 28, 4, 80, 28, 76);
      g.addColorStop(0, 'rgba(0,0,0,0.72)');
      g.addColorStop(0.55, 'rgba(0,0,0,0.4)');
      g.addColorStop(1, 'rgba(0,0,0,0)');
      ctx.fillStyle = g;
      ctx.beginPath();
      ctx.arc(80, 28, 76, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
      c.refresh();
    }
    if (!this.textures.exists('fx-dust')) {
      const c = this.textures.createCanvas('fx-dust', 64, 64)!;
      const ctx = c.getContext();
      const g = ctx.createRadialGradient(32, 32, 2, 32, 32, 30);
      g.addColorStop(0, 'rgba(226,206,170,0.62)');
      g.addColorStop(0.6, 'rgba(206,184,148,0.26)');
      g.addColorStop(1, 'rgba(200,180,150,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 64, 64);
      c.refresh();
    }
    if (!this.textures.exists('fx-spark')) {
      const c = this.textures.createCanvas('fx-spark', 24, 24)!;
      const ctx = c.getContext();
      const g = ctx.createRadialGradient(12, 12, 1, 12, 12, 11);
      g.addColorStop(0, 'rgba(255,255,255,1)');
      g.addColorStop(0.4, 'rgba(255,236,200,0.85)');
      g.addColorStop(1, 'rgba(255,220,170,0)');
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, 24, 24);
      c.refresh();
    }
  }

  private createMotes(): void {
    let seed = 20261214;
    const rnd = (): number => {
      seed = (seed * 1664525 + 1013904223) >>> 0;
      return seed / 4294967296;
    };
    for (let i = 0; i < 26; i++) {
      const baseX = 80 + rnd() * 1120;
      const baseY = 60 + rnd() * 470;
      const img = this.add.image(baseX, baseY, 'fx-dust')
        .setDepth(40)
        .setScale(0.1 + rnd() * 0.22)
        .setAlpha(0.12 + rnd() * 0.25)
        .setTint(0xfff0d0);
      this.motes.push({
        img, baseX, baseY,
        ampX: 14 + rnd() * 30, ampY: 8 + rnd() * 16,
        speed: 0.00016 + rnd() * 0.00028, phase: rnd() * Math.PI * 2,
      });
    }
  }

  private createFighter(who: 'guanYu' | 'luBu', nativeFacing: 1 | -1): FighterView {
    const data = ANIM_DATA[who];
    const first = data.animations.idle.frames[0].key;
    const atlasKey = data.frameAtlas[first];
    const sprite = this.add.image(0, 0, atlasKey, first)
      .setOrigin(data.anchor[0] / data.frame[0], data.anchor[1] / data.frame[1]);
    const shadow = this.add.image(0, 0, 'fx-shadow').setOrigin(0.5, 0.5);
    return { who, data, nativeFacing, sprite, shadow, frameKey: first, animKey: 'idle', frameIndex: 0, flashUntil: 0 };
  }

  override update(time: number, delta: number): void {
    if (!this.created) return;
    // Phaser smooths its update delta, which makes the 60 Hz simulation drift behind
    // wall-clock time under heavy frame drops.  Measure real elapsed time instead so a
    // 60 Hz fight stays 60 Hz regardless of the render frame rate.
    const wall = typeof performance !== 'undefined' ? performance.now() : time;
    let realDelta = this.lastWallMs > 0 ? wall - this.lastWallMs : delta;
    this.lastWallMs = wall;
    if (!Number.isFinite(realDelta) || realDelta < 0) realDelta = 0;
    if (realDelta > 1000) realDelta = 100; // returned from a suspended tab: do not fast-forward
    const dt = Math.max(0, Math.min(realDelta, 100));
    if (this.app.mode !== 'paused') this.clockTicks += dt / MS_PER_TICK;

    // advance the fixed-step simulation and render everything produced by this frame
    const events = this.app.advance(dt);
    if (events.length > 0) this.handleEvents(events);

    this.renderFighter(this.views.guanYu, time);
    this.renderFighter(this.views.luBu, time);
    this.updateTelegraphs(time);
    this.updateMotes(time);
  }

  private renderFighter(v: FighterView, time: number): void {
    const sim = this.app.sim;
    const mode = this.app.mode;
    const isGy = v.who === 'guanYu';
    const f = isGy ? sim.gy : sim.lb;
    const z = isGy ? sim.gy.z : sim.lb.z;
    const sel = selectAnim(v.who, sim, mode, this.clockTicks);
    const meta = v.data.animations[sel.anim] ?? v.data.animations.idle;
    const look = lookupFrame(meta, sel.tick);
    if (look.frameKey !== v.frameKey || sel.anim !== v.animKey) {
      const atlasKey = v.data.frameAtlas[look.frameKey];
      if (atlasKey) v.sprite.setTexture(atlasKey, look.frameKey);
      v.frameKey = look.frameKey;
      v.animKey = sel.anim;
      v.frameIndex = look.frameIndex;
    }
    const depthT = clamp01((f.y - ARENA.depthMin) / (ARENA.depthMax - ARENA.depthMin));
    const scale = DEPTH_SCALE_MIN + (DEPTH_SCALE_MAX - DEPTH_SCALE_MIN) * depthT;
    v.sprite.setScale(scale);
    v.sprite.setFlipX(f.facing !== v.nativeFacing);
    v.sprite.setPosition(f.x, f.y - z);

    let depth = f.y;
    if (isGy && (sim.gy.state === 'grabbed' || sim.gy.state === 'thrown')) depth = 1500 + f.y;
    if (!isGy && sim.lb.state === 'attack' && sim.lb.move === 'grab' && sim.lb.grabConnected) depth = 1400 + f.y;
    v.sprite.setDepth(depth);

    const zFactor = Math.max(0.3, 1 - z / 180);
    v.shadow.setPosition(f.x, f.y + 3);
    v.shadow.setScale(scale * 0.86 * (0.72 + 0.28 * zFactor), scale * 0.86);
    v.shadow.setAlpha(0.72 * zFactor);
    v.shadow.setDepth(depth - 0.5);

    if (v.flashUntil > 0) {
      if (time < v.flashUntil) v.sprite.setTint(0xffd2c2);
      else { v.sprite.clearTint(); v.flashUntil = 0; }
    }
  }

  private updateMotes(time: number): void {
    for (const m of this.motes) {
      const p = time * m.speed + m.phase;
      m.img.setPosition(m.baseX + Math.sin(p) * m.ampX + Math.sin(p * 0.37) * 18, m.baseY + Math.cos(p * 0.8) * m.ampY);
      m.img.setAlpha(0.14 + 0.16 * (0.5 + 0.5 * Math.sin(p * 1.7)));
    }
  }

  // -------------------------------------------------------------------------
  // Telegraphs, guards and protection cues
  // -------------------------------------------------------------------------

  private updateTelegraphs(time: number): void {
    const g = this.teleGfx;
    g.clear();
    const sim = this.app.sim;
    const lb = sim.lb;
    const gy = sim.gy;
    let label = '';
    let labelColor = '#ffd9a8';
    const inDuel = this.app.mode === 'fighting' || this.app.mode === 'paused';

    if (inDuel) {
      const fx = lb.facing;
      const pulse = 0.5 + 0.5 * Math.sin(time / 110);
      if (lb.state === 'guard') {
        const raise = clamp01((lb.ticks - 1) / 5) * clamp01((62 - lb.ticks) / 10);
        if (raise > 0.05) {
          g.lineStyle(3, 0xa9cdea, 0.5 * raise + 0.15 * pulse);
          g.strokeEllipse(lb.x + fx * 44, lb.y - 92, 54, 176);
          label = 'Guard';
          labelColor = '#b9d7f2';
        }
      } else if (lb.state === 'attack' && lb.move) {
        const t = lb.moveTicks;
        if (lb.move === 'broadSwing' && t < 42) {
          const p = t / 42;
          const cx = lb.x + fx * 95;
          const cy = lb.y - 4;
          g.fillStyle(0xff7a3c, 0.09 + 0.10 * p);
          g.fillEllipse(cx, cy, 196, 86);
          g.lineStyle(2 + 2 * p, 0xff9a55, 0.45 + 0.4 * p);
          g.strokeEllipse(cx, cy, 198 + 10 * pulse, 86 + 6 * pulse);
          // sweep direction chevrons
          for (let i = 0; i < 3; i++) {
            const ax = lb.x + fx * (70 + i * 46);
            g.fillStyle(0xffb37a, 0.22 + 0.3 * p + 0.1 * i);
            g.fillTriangle(ax - 9, cy - 7, ax - 9, cy + 7, ax + 7 * fx, cy);
          }
          label = 'Broad Swing';
          labelColor = '#ffb784';
        } else if (lb.move === 'rollingRush' && t < 40) {
          const p = t / 40;
          const dir = lb.moveDir;
          const wall = dir > 0 ? ARENA.xMax - lb.x : lb.x - ARENA.xMin;
          const len = Math.min(376, wall);
          const x0 = Math.min(lb.x, lb.x + dir * len);
          g.fillStyle(0xffc857, 0.07 + 0.09 * p);
          g.fillRect(x0, lb.y - 42, len, 84);
          g.lineStyle(2, 0xffd166, 0.4 + 0.35 * p);
          g.strokeRect(x0, lb.y - 42, len, 84);
          for (let i = 0; i < 5; i++) {
            const ph = (time / 520 + i / 5) % 1;
            const ax = lb.x + dir * (30 + ph * Math.max(40, len - 40));
            g.fillStyle(0xffd166, 0.22 + 0.45 * (1 - Math.abs(ph - 0.5) * 2) * (0.4 + 0.6 * p));
            g.fillTriangle(ax - 9 * dir, lb.y - 15, ax - 9 * dir, lb.y + 15, ax + 11 * dir, lb.y);
          }
          label = 'Rolling Rush';
          labelColor = '#ffd980';
        } else if (lb.move === 'grab' && t < 36) {
          const p = t / 36;
          const cx = lb.x + fx * 54;
          const cy = lb.y - 6;
          g.fillStyle(0xff5f8a, 0.06 + 0.08 * p);
          g.fillEllipse(cx, cy, 150, 58);
          g.lineStyle(2 + 1.5 * p, 0xff7da0, 0.45 + 0.35 * p);
          g.strokeEllipse(cx, cy, 152 + 14 * pulse * p, 58 + 8 * pulse * p);
          g.lineStyle(2, 0xffb3c6, 0.5 + 0.3 * pulse);
          g.strokeEllipse(cx, cy - 86, 44, 140);
          label = 'Grab';
          labelColor = '#ff9db5';
        } else if (lb.move === 'spinningBreakaway' && t < 34) {
          const p = t / 34;
          const cx = lb.x;
          const cy = lb.y - 4;
          g.fillStyle(0xe6a84a, 0.06 + 0.06 * p);
          g.fillEllipse(cx, cy, 300, 124);
          g.lineStyle(2, 0xf0b85e, 0.35 + 0.2 * p);
          g.strokeEllipse(cx, cy, 300, 124);
          g.lineStyle(3, 0xffd27a, 0.55 + 0.35 * p);
          g.strokeEllipse(cx, cy, 300 * (0.25 + 0.75 * p), 124 * (0.25 + 0.75 * p));
          g.lineStyle(2, 0xffe6b0, 0.3 + 0.4 * (1 - p));
          g.strokeEllipse(cx, cy, 300 * ((p * 0.6) % 1 + 0.08), 124 * ((p * 0.6) % 1 + 0.08));
          label = 'Spinning Breakaway';
          labelColor = '#ffd27a';
        }
      }
      if (label) {
        const scale = DEPTH_SCALE_MIN + (DEPTH_SCALE_MAX - DEPTH_SCALE_MIN) * clamp01((lb.y - ARENA.depthMin) / (ARENA.depthMax - ARENA.depthMin));
        this.teleLabel.setPosition(Phaser.Math.Clamp(lb.x, 150, 1130), lb.y - 392 * scale - 8);
        if (this.teleLabel.text !== label) this.teleLabel.setText(label);
        this.teleLabel.setColor(labelColor);
        this.teleLabel.setVisible(this.app.mode === 'fighting');
      } else {
        this.teleLabel.setVisible(false);
      }

      // protection rings (only while actively fighting)
      if (this.app.mode === 'fighting') {
        const now = sim.now;
        if (now < gy.wakeupUntil) {
          g.lineStyle(2.5, 0xbfe8ff, 0.35 + 0.2 * pulse);
          g.strokeEllipse(gy.x, gy.y + 2, 112, 40);
        }
        if (gy.state === 'burst' && now < gy.burstProtectUntil) {
          g.lineStyle(3, 0xffe08a, 0.5 + 0.25 * pulse);
          g.strokeEllipse(gy.x, gy.y + 2, 132, 48);
        }
        if (now < lb.wakeupUntil) {
          g.lineStyle(2.5, 0xbfe8ff, 0.35 + 0.2 * pulse);
          g.strokeEllipse(lb.x, lb.y + 2, 132, 48);
        }
      }
    } else {
      this.teleLabel.setVisible(false);
    }
  }

  // -------------------------------------------------------------------------
  // Event-driven feedback
  // -------------------------------------------------------------------------

  private floatText(x: number, y: number, text: string, color: string, size = 22, rise = 42, duration = 750): void {
    const t = this.add.text(x, y, text, {
      fontFamily: SERIF, fontSize: `${size}px`, fontStyle: 'bold', color,
      stroke: '#120d08', strokeThickness: Math.max(3, Math.round(size / 6)),
    }).setOrigin(0.5, 1).setDepth(4000);
    this.tweens.add({
      targets: t, y: y - rise, alpha: { from: 1, to: 0 }, duration, ease: 'Cubic.easeOut',
      onComplete: () => t.destroy(),
    });
  }

  private burstParticles(x: number, y: number, count: number, texture: string, tint: number, speed: number, size: number, life: number): void {
    for (let i = 0; i < count; i++) {
      const ang = Math.random() * Math.PI * 2;
      const dist = speed * (0.35 + Math.random() * 0.8);
      const img = this.add.image(x, y, texture).setDepth(3500).setTint(tint)
        .setScale(size * (0.55 + Math.random() * 0.7)).setAlpha(0.95);
      this.tweens.add({
        targets: img,
        x: x + Math.cos(ang) * dist,
        y: y + Math.sin(ang) * dist * 0.7 - 10,
        alpha: 0,
        scale: img.scale * 0.3,
        duration: life * (0.7 + Math.random() * 0.6),
        ease: 'Cubic.easeOut',
        onComplete: () => img.destroy(),
      });
    }
  }

  private dustPuff(x: number, y: number, count = 4, spread = 26, heavy = false): void {
    for (let i = 0; i < count; i++) {
      const dx = (Math.random() * 2 - 1) * spread;
      const img = this.add.image(x + dx * 0.3, y - 2, 'fx-dust').setDepth(2600 + y)
        .setScale((heavy ? 0.7 : 0.45) * (0.7 + Math.random() * 0.6)).setAlpha(heavy ? 0.6 : 0.42);
      this.tweens.add({
        targets: img,
        x: x + dx,
        y: y - 6 - Math.random() * 10,
        scale: img.scale * (heavy ? 2.1 : 1.7),
        alpha: 0,
        duration: (heavy ? 620 : 460) * (0.75 + Math.random() * 0.5),
        ease: 'Cubic.easeOut',
        onComplete: () => img.destroy(),
      });
    }
  }

  private ringPulse(x: number, y: number, width: number, color: number): void {
    const baseW = 60;
    const baseH = 24;
    const ring = this.add.ellipse(x, y, baseW, baseH).setStrokeStyle(3, color, 0.9).setDepth(2650);
    this.tweens.add({
      targets: ring,
      scaleX: width / baseW,
      scaleY: (width * 0.42) / baseH,
      alpha: 0,
      duration: 480,
      ease: 'Cubic.easeOut',
      onComplete: () => ring.destroy(),
    });
  }

  private handleEvents(events: SimEvent[]): void {
    for (const ev of events) {
      const ex = ev.x ?? VIEW_W / 2;
      const ey = ev.y ?? VIEW_H / 2;
      switch (ev.type) {
        case 'step':
          this.dustPuff(ex, ey + 2, 1, 10, false);
          break;
        case 'dash':
          this.dustPuff(ex, ey + 2, 4, 32, false);
          break;
        case 'jump':
          this.dustPuff(ex, ey + 2, 3, 22, false);
          break;
        case 'land':
          this.dustPuff(ex, ey + 2, ev.heavy ? 8 : 4, ev.heavy ? 46 : 26, ev.heavy === true);
          break;
        case 'burst':
          this.ringPulse(ex, ey - 20, 176, 0xf4d58a);
          break;
        case 'knockdown':
          this.dustPuff(ex, ey + 4, 5, 38, true);
          break;
        case 'hit': {
          const onGy = ev.target === 'guanYu';
          const color = onGy ? '#ff9a8a' : '#ffe1a1';
          const heavy = ev.heavy === true;
          this.floatText(ex + (Math.random() * 16 - 8), ey + 4, `-${ev.amount ?? 0}`, color, heavy ? 30 : 22);
          this.burstParticles(ex, ey + 22, heavy ? 13 : 6, 'fx-spark', onGy ? 0xff8d6e : 0xffe0a0, heavy ? 78 : 46, 0.95, 300);
          if (heavy) {
            this.cameras.main.shake(130, 0.0048);
            this.dustPuff(ex, ey + 62, 4, 34, true);
          } else {
            this.cameras.main.shake(60, 0.0018);
          }
          const victim = onGy ? this.views.guanYu : this.views.luBu;
          victim.flashUntil = this.time.now + 70;
          break;
        }
        case 'block':
          this.floatText(ex, ey - 22, 'Blocked', '#cfe4f5', 20, 34, 620);
          this.burstParticles(ex - 16, ey + 20, 8, 'fx-spark', 0xcfe4f5, 42, 0.85, 260);
          this.cameras.main.shake(50, 0.0012);
          break;
        case 'burstCost':
          this.floatText(ex + (ex > 640 ? 24 : -24), ey - 236, `-${ev.amount ?? 0} HP`, '#ff8f7a', 21, 30, 820);
          this.views.guanYu.flashUntil = this.time.now + 110;
          break;
        case 'phase': {
          const roman = ev.phase === 3 ? 'III' : 'II';
          this.floatText(ex, ey - 344, `PHASE ${roman}`, '#ffe2a0', 34, 26, 1250);
          this.ringPulse(ex, ey - 4, 244, 0xf2c878);
          this.cameras.main.flash(240, 255, 224, 170);
          break;
        }
        case 'grabConnect':
          this.floatText(ex + (ex > 640 ? 30 : -30), ey - 150, 'Seized', '#ffd0d8', 20, 24, 600);
          break;
        case 'throwRelease':
          this.dustPuff(ex, ey + 2, 3, 24, false);
          break;
        case 'throwLand':
          this.floatText(ex, ey - 46, `-${ev.amount ?? 0}`, '#ff9a8a', 28);
          this.dustPuff(ex, ey + 2, 9, 52, true);
          this.burstParticles(ex, ey - 20, 8, 'fx-spark', 0xffb08a, 58, 0.9, 320);
          this.cameras.main.shake(140, 0.005);
          this.views.guanYu.flashUntil = this.time.now + 80;
          break;
        case 'getup':
          this.dustPuff(ex, ey + 2, 3, 20, false);
          break;
        case 'ko':
          this.cameras.main.flash(320, 255, 245, 225);
          this.cameras.main.shake(220, 0.006);
          this.floatText(ex, ey - 230, 'K.O.', '#fff3d6', 52, 18, 1400);
          break;
        default:
          break;
      }
    }
  }
}
