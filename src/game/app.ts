import type Phaser from 'phaser';
import { AudioEngine } from './audio';
import { BOSS, PLAYER } from './constants';
import { formatElapsed } from './format';
import { RecordStore, type RecordRunResult } from './records';
import { DuelSimulation } from './sim/DuelSimulation';
import { FixedStepper } from './sim/FixedStepper';
import { PlayerController } from './sim/PlayerController';
import {
  NEUTRAL_COMMAND,
  type BossMove,
  type DuelEvent,
  type DuelView,
  type FighterView,
} from './sim/types';
import type { DuelScene } from './scene/DuelScene';

export type AppMode = 'loading' | 'title' | 'fighting' | 'paused' | 'result';

export const RESULT_OVERLAY_DELAY_TICKS = 36;

const GAMEPLAY_CODES = new Set<string>([
  'KeyW',
  'KeyA',
  'KeyS',
  'KeyD',
  'ArrowUp',
  'ArrowDown',
  'ArrowLeft',
  'ArrowRight',
  'KeyJ',
  'KeyK',
]);

const PREVENT_DEFAULT_CODES = new Set<string>([
  ...GAMEPLAY_CODES,
  'Enter',
  'Escape',
  'Space',
]);

function $<T extends HTMLElement = HTMLElement>(id: string): T {
  const node = document.getElementById(id);
  if (!node) throw new Error(`Missing required element #${id}`);
  return node as T;
}

interface UiElements {
  stage: HTMLElement;
  arena: HTMLImageElement;
  gyFill: HTMLElement;
  gyBar: HTMLElement;
  gyHp: HTMLElement;
  gyState: HTMLElement;
  lbFill: HTMLElement;
  lbBar: HTMLElement;
  lbHp: HTMLElement;
  lbState: HTMLElement;
  timer: HTMLElement;
  combo: HTMLElement;
  comboBest: HTMLElement;
  phaseChips: HTMLElement[];
  startButton: HTMLButtonElement;
  startRecords: HTMLElement;
  pauseButton: HTMLButtonElement;
  soundButton: HTMLButtonElement;
  soundLabel: HTMLElement;
  pauseOverlay: HTMLElement;
  pauseKicker: HTMLElement;
  pauseFocusNote: HTMLElement;
  resumeButton: HTMLButtonElement;
  restartButton: HTMLButtonElement;
  pauseSoundButton: HTMLButtonElement;
  pauseSoundLabel: HTMLElement;
  resultOverlay: HTMLElement;
  resultCard: HTMLElement;
  resultKicker: HTMLElement;
  resultTitle: HTMLElement;
  resultSub: HTMLElement;
  resultTime: HTMLElement;
  resultCombo: HTMLElement;
  resultFastest: HTMLElement;
  resultLongest: HTMLElement;
  badgeCombo: HTMLElement;
  badgeFastest: HTMLElement;
  retryButton: HTMLButtonElement;
  phaseBanner: HTMLElement;
  bannerKicker: HTMLElement;
  bannerTitle: HTMLElement;
  bannerSub: HTMLElement;
}

export interface DebugSnapshot {
  mode: AppMode;
  view: DuelView;
  records: Record<string, unknown>;
  audio: Record<string, unknown>;
  sceneReady: boolean;
  resultRecorded: boolean;
  canRetry: boolean;
}

/**
 * Application shell: owns the mode state machine, fixed-step simulation
 * clock, keyboard routing, HUD/overlays, records, audio and the debug hook.
 * Rendering lives in DuelScene; all combat rules live in DuelSimulation.
 */
export class GameApp {
  readonly sim: DuelSimulation;
  readonly controller = new PlayerController();
  readonly stepper = new FixedStepper();
  readonly audio: AudioEngine;
  readonly store: RecordStore;
  mode: AppMode = 'loading';
  scene: DuelScene | null = null;
  game: Phaser.Game | null = null;

  private readonly ui: UiElements;
  private resultRecorded = false;
  private resultRun: RecordRunResult | null = null;
  private lastCombo = 0;
  private bannerTimer: number | null = null;
  private hudCache: Record<string, string | number> = {};

  constructor() {
    this.store = new RecordStore();
    this.audio = new AudioEngine(this.store.records.muted);
    this.sim = new DuelSimulation(this.freshSeed());
    this.ui = {
      stage: $('stage'),
      arena: $<HTMLImageElement>('arena-bg'),
      gyFill: $('gy-fill'),
      gyBar: $('gy-bar'),
      gyHp: $('gy-hp'),
      gyState: $('gy-state'),
      lbFill: $('lb-fill'),
      lbBar: $('lb-bar'),
      lbHp: $('lb-hp'),
      lbState: $('lb-state'),
      timer: $('timer'),
      combo: $('combo'),
      comboBest: $('combo-best'),
      phaseChips: Array.from(document.querySelectorAll<HTMLElement>('.phase-chip')),
      startButton: $<HTMLButtonElement>('start-button'),
      startRecords: $('start-records'),
      pauseButton: $<HTMLButtonElement>('pause-button'),
      soundButton: $<HTMLButtonElement>('sound-button'),
      soundLabel: $('sound-label'),
      pauseOverlay: $('pause-overlay'),
      pauseKicker: $('pause-kicker'),
      pauseFocusNote: $('pause-focus-note'),
      resumeButton: $<HTMLButtonElement>('resume-button'),
      restartButton: $<HTMLButtonElement>('restart-button'),
      pauseSoundButton: $<HTMLButtonElement>('pause-sound-button'),
      pauseSoundLabel: $('pause-sound-label'),
      resultOverlay: $('result-overlay'),
      resultCard: document.querySelector<HTMLElement>('.result-card')!,
      resultKicker: $('result-kicker'),
      resultTitle: $('result-title'),
      resultSub: $('result-sub'),
      resultTime: $('result-time'),
      resultCombo: $('result-combo'),
      resultFastest: $('result-fastest'),
      resultLongest: $('result-longest'),
      badgeCombo: $('badge-combo'),
      badgeFastest: $('badge-fastest'),
      retryButton: $<HTMLButtonElement>('retry-button'),
      phaseBanner: $('phase-banner'),
      bannerKicker: $('banner-kicker'),
      bannerTitle: $('banner-title'),
      bannerSub: $('banner-sub'),
    };

    this.bindDom();
    this.layout();
    this.updateRecordsUi();
    this.updateMuteUi();
    this.applyMode();
    this.syncHud(true);
    this.installDebugApi();
  }

  // ── Lifecycle ─────────────────────────────────────────────────────────

  attachGame(game: Phaser.Game): void {
    this.game = game;
  }

  onSceneReady(scene: DuelScene): void {
    this.scene = scene;
    if (this.mode === 'loading') {
      this.mode = 'title';
      this.applyMode();
      this.syncHud(true);
    }
  }

  /** Verification-only freeze used to capture an exact contact frame. */
  private simHold = false;

  setSimHold(hold: boolean): void {
    this.simHold = hold;
  }

  /**
   * Verification-only deterministic advance: runs n normal fixed steps while
   * the frame clock is held, including controller/input, events, audio and
   * result handling. The scene draws the resulting state on the next frame.
   */
  debugStepTicks(n: number): void {
    for (let i = 0; i < n && this.mode === 'fighting' && !this.sim.result; i++) {
      this.stepOnce();
    }
    this.syncHud();
  }

  /** Called once per rendered frame by DuelScene. */
  tick(deltaMs: number): void {
    if (this.simHold) return;
    if (this.mode === 'fighting') {
      this.stepper.advance(deltaMs, () => this.stepOnce());
      this.syncHud();
    } else if (this.mode === 'result') {
      // Keep the winner's victory pose / loser's fall animating behind the
      // results overlay. Elapsed time and records remain frozen.
      this.stepper.advance(deltaMs, () => {
        this.sim.step(NEUTRAL_COMMAND);
        const events = this.sim.drainEvents();
        events.forEach((e) => this.audio.handleEvent(e));
        events.forEach((e) => this.scene?.handleSimEvent(e));
      });
    }
  }

  private stepOnce(): void {
    if (this.mode !== 'fighting') return;
    let command = NEUTRAL_COMMAND;
    if (!this.sim.result) {
      command = this.controller.step(this.sim.tickCount);
    }
    this.sim.step(command);
    const events = this.sim.drainEvents();
    this.dispatchEvents(events);

    if (this.sim.result) {
      if (!this.resultRecorded) this.recordResult();
      if (this.sim.resultDelayTicks >= RESULT_OVERLAY_DELAY_TICKS) {
        this.enterResultMode();
      }
    }
  }

  private dispatchEvents(events: DuelEvent[]): void {
    for (const event of events) {
      if (event.type === 'phaseChange' && event.phase) {
        this.showPhaseBanner(event.phase);
      }
      this.audio.handleEvent(event);
      this.scene?.handleSimEvent(event);
    }
  }

  private freshSeed(): number {
    const time = Date.now() & 0xffffffff;
    const random = Math.floor(Math.random() * 0xffffffff);
    return ((time ^ random) >>> 0) || 1;
  }

  private setMode(mode: AppMode): void {
    this.mode = mode;
    this.applyMode();
  }

  private applyMode(): void {
    this.ui.stage.dataset.mode = this.mode;
  }

  // ── Flow actions ──────────────────────────────────────────────────────

  startDuel(): void {
    const seed = this.freshSeed();
    this.sim.reset(seed);
    this.controller.reset();
    this.stepper.reset();
    this.resultRecorded = false;
    this.resultRun = null;
    this.lastCombo = 0;
    this.hudCache = {};
    this.hideBanner();
    this.hideOverlay(this.ui.pauseOverlay);
    this.hideOverlay(this.ui.resultOverlay);
    this.audio.setPaused(false);
    this.audio.unlock();
    this.audio.resetMusic();
    this.audio.play('uiConfirm');
    this.scene?.resetForNewDuel(this.sim);
    this.setMode('fighting');
    this.syncHud(true);
    this.blurActive();
  }

  pause(auto = false): void {
    if (this.mode !== 'fighting' || this.sim.result) return;
    this.controller.reset();
    this.stepper.reset();
    this.ui.pauseKicker.textContent = auto ? 'Focus lost' : 'The duel waits';
    this.ui.pauseFocusNote.classList.toggle('hidden', !auto);
    this.showOverlay(this.ui.pauseOverlay);
    this.audio.setPaused(true);
    this.setMode('paused');
    this.syncHud(true);
    this.blurActive();
  }

  resume(): void {
    if (this.mode !== 'paused') return;
    this.hideOverlay(this.ui.pauseOverlay);
    this.controller.reset();
    this.stepper.reset();
    this.audio.unlock();
    this.audio.setPaused(false);
    this.audio.play('uiConfirm');
    this.setMode('fighting');
    this.syncHud(true);
    this.blurActive();
  }

  restartFromPause(): void {
    if (this.mode !== 'paused') return;
    this.startDuel();
  }

  retry(): void {
    if (this.mode !== 'result') return;
    this.startDuel();
  }

  toggleMute(): void {
    const next = !this.store.records.muted;
    this.store.setMuted(next);
    this.audio.setMuted(next);
    this.updateMuteUi();
    if (!next) {
      this.audio.unlock();
      this.audio.play('uiConfirm');
    }
    this.blurActive();
  }

  private recordResult(): void {
    if (!this.sim.result || this.resultRecorded) return;
    this.resultRun = this.store.recordRun(this.sim.result, this.sim.elapsedMs, this.sim.bestCombo);
    this.resultRecorded = true;
    this.updateRecordsUi();
  }

  private enterResultMode(): void {
    if (this.mode !== 'fighting') return;
    if (!this.sim.result) return;
    if (!this.resultRecorded) this.recordResult();
    this.controller.reset();
    this.stepper.reset();
    this.fillResultOverlay();
    this.showOverlay(this.ui.resultOverlay);
    this.setMode('result');
    this.syncHud(true);
    this.blurActive();
  }

  private fillResultOverlay(): void {
    const result = this.sim.result ?? 'draw';
    const run = this.resultRun;
    const records = this.store.records;
    const outcomeClass =
      result === 'victory' ? 'outcome-victory' : result === 'defeat' ? 'outcome-defeat' : 'outcome-draw';
    this.ui.resultCard.classList.remove('outcome-victory', 'outcome-defeat', 'outcome-draw');
    this.ui.resultCard.classList.add(outcomeClass);
    this.ui.resultTitle.textContent = result === 'victory' ? 'Victory' : result === 'defeat' ? 'Defeat' : 'Draw';
    this.ui.resultKicker.textContent =
      result === 'victory' ? 'The duel is decided' : result === 'defeat' ? 'The road is lost' : 'Both warriors fall';
    this.ui.resultSub.textContent =
      result === 'victory'
        ? 'Lü Bu falls. The road to Huarong is open.'
        : result === 'defeat'
          ? 'Guan Yu falls. Lü Bu holds the road.'
          : 'Two warriors fall together. The road stays silent.';
    this.ui.resultTime.textContent = formatElapsed(this.sim.elapsedMs);
    this.ui.resultCombo.textContent = `×${this.sim.bestCombo}`;
    this.ui.resultFastest.textContent =
      records.fastestVictoryMs !== null ? formatElapsed(records.fastestVictoryMs) : '—';
    this.ui.resultLongest.textContent = records.longestCombo > 0 ? `×${records.longestCombo}` : '—';
    this.ui.badgeCombo.classList.toggle('hidden', !(run?.newLongest && this.sim.bestCombo > 0));
    this.ui.badgeFastest.classList.toggle('hidden', !(run?.newFastest ?? false));
  }

  // ── Mode-aware helpers used by scene overlay / debug ──────────────────

  get resultOutcome(): string | null {
    return this.sim.result;
  }

  debugSnapshot(): DebugSnapshot {
    return {
      mode: this.mode,
      view: this.sim.view(),
      records: { ...this.store.records },
      audio: this.audio.status(),
      sceneReady: this.scene !== null,
      resultRecorded: this.resultRecorded,
      canRetry: this.sim.result !== null && this.mode === 'result',
    };
  }

  // ── Keyboard / focus / UI wiring ──────────────────────────────────────

  private bindDom(): void {
    window.addEventListener('resize', () => this.layout());
    window.addEventListener('keydown', this.onKeyDown);
    window.addEventListener('keyup', this.onKeyUp);
    window.addEventListener('blur', () => this.onFocusLost());
    document.addEventListener('visibilitychange', () => {
      if (document.hidden) this.onFocusLost();
    });

    this.ui.startButton.addEventListener('click', () => {
      this.audio.unlock();
      this.startDuel();
    });
    this.ui.pauseButton.addEventListener('click', () => {
      if (this.mode === 'fighting') this.pause(false);
    });
    this.ui.soundButton.addEventListener('click', () => this.toggleMute());
    this.ui.resumeButton.addEventListener('click', () => this.resume());
    this.ui.restartButton.addEventListener('click', () => this.restartFromPause());
    this.ui.pauseSoundButton.addEventListener('click', () => this.toggleMute());
    this.ui.retryButton.addEventListener('click', () => this.retry());
  }

  private readonly onKeyDown = (ev: KeyboardEvent): void => {
    if (ev.ctrlKey || ev.metaKey || ev.altKey) return;
    const code = ev.code;

    if (code === 'KeyM') {
      if (!ev.repeat) {
        ev.preventDefault();
        this.toggleMute();
      }
      return;
    }

    if (ev.repeat) {
      if (PREVENT_DEFAULT_CODES.has(code)) ev.preventDefault();
      return;
    }

    switch (this.mode) {
      case 'title': {
        if (code === 'Enter') {
          ev.preventDefault();
          this.audio.unlock();
          this.startDuel();
        }
        break;
      }
      case 'fighting': {
        if (code === 'KeyP' || code === 'Escape') {
          ev.preventDefault();
          this.pause(false);
          break;
        }
        if (GAMEPLAY_CODES.has(code)) {
          ev.preventDefault();
          if (!this.audio.unlocked) this.audio.unlock();
          if (!this.sim.result) {
            this.controller.press(code, this.sim.tickCount, { dashActive: this.sim.player.state === 'dash' });
          }
        }
        break;
      }
      case 'paused': {
        if (code === 'Enter' || code === 'KeyP' || code === 'Escape') {
          ev.preventDefault();
          this.resume();
        } else if (code === 'KeyR') {
          ev.preventDefault();
          this.restartFromPause();
        }
        break;
      }
      case 'result': {
        if (code === 'Enter' || code === 'KeyR') {
          ev.preventDefault();
          this.retry();
        }
        break;
      }
      default:
        break;
    }
  };

  private readonly onKeyUp = (ev: KeyboardEvent): void => {
    if (PREVENT_DEFAULT_CODES.has(ev.code)) ev.preventDefault();
    this.controller.release(ev.code);
  };

  private onFocusLost(): void {
    if (this.mode === 'fighting' && !this.sim.result) {
      this.pause(true);
    }
  }

  private layout(): void {
    const scale = Math.max(0.2, Math.min(window.innerWidth / 1280, window.innerHeight / 720));
    this.ui.stage.style.setProperty('--stage-scale', String(scale));
  }

  private blurActive(): void {
    const active = document.activeElement;
    if (active instanceof HTMLElement) active.blur();
  }

  private showOverlay(el: HTMLElement): void {
    el.classList.remove('hidden');
  }

  private hideOverlay(el: HTMLElement): void {
    el.classList.add('hidden');
  }

  private showPhaseBanner(phase: number): void {
    if (this.mode !== 'fighting') return;
    if (phase === 2) {
      this.ui.bannerKicker.textContent = 'Phase II';
      this.ui.bannerTitle.textContent = 'Crimson Fury';
      this.ui.bannerSub.textContent = "Grab and Throw join Lü Bu's arsenal";
      this.ui.phaseBanner.classList.remove('phase-3');
    } else if (phase === 3) {
      this.ui.bannerKicker.textContent = 'Phase III';
      this.ui.bannerTitle.textContent = 'Desperate Wrath';
      this.ui.bannerSub.textContent = 'Spinning Breakaway unlocked · idle gaps shortened';
      this.ui.phaseBanner.classList.add('phase-3');
    } else {
      return;
    }
    this.ui.phaseBanner.classList.add('show');
    if (this.bannerTimer !== null) window.clearTimeout(this.bannerTimer);
    this.bannerTimer = window.setTimeout(() => {
      this.ui.phaseBanner.classList.remove('show');
      this.bannerTimer = null;
    }, 2400);
  }

  private hideBanner(): void {
    if (this.bannerTimer !== null) {
      window.clearTimeout(this.bannerTimer);
      this.bannerTimer = null;
    }
    this.ui.phaseBanner.classList.remove('show', 'phase-3');
  }

  // ── HUD syncing ───────────────────────────────────────────────────────

  private setText(key: string, el: HTMLElement, text: string): void {
    if (this.hudCache[key] === text) return;
    this.hudCache[key] = text;
    el.textContent = text;
  }

  private playerStateInfo(p: FighterView): { label: string; cls: string } {
    switch (p.state) {
      case 'idle':
        return { label: 'Ready', cls: '' };
      case 'walk':
        return { label: 'Advancing', cls: '' };
      case 'attack': {
        const n = Number(p.action.replace('attack', '')) || 1;
        return { label: `Chain ${['I', 'II', 'III', 'IV'][n - 1] ?? n}`, cls: 'hot' };
      }
      case 'dash':
        return { label: 'Dash', cls: 'hot' };
      case 'rush':
        return { label: 'Shoulder Rush', cls: 'hot' };
      case 'jump':
        return { label: 'Airborne', cls: '' };
      case 'jumpKick':
        return { label: 'Jump Kick', cls: 'hot' };
      case 'land':
        return { label: 'Landing', cls: '' };
      case 'burst':
        return { label: 'Dragon Burst', cls: 'hot' };
      case 'hit':
        return { label: 'Staggered', cls: 'danger' };
      case 'knockdown':
        return { label: 'Knocked Down', cls: 'danger' };
      case 'getup':
        return { label: 'Rising', cls: '' };
      case 'grabbed':
        return { label: 'Seized', cls: 'danger' };
      case 'thrown':
        return { label: 'Thrown', cls: 'danger' };
      case 'victory':
        return { label: 'Victorious', cls: 'good' };
      case 'defeat':
        return { label: 'Fallen', cls: 'danger' };
      default:
        return { label: 'Ready', cls: '' };
    }
  }

  private bossStateInfo(b: FighterView): { label: string; cls: string } {
    switch (b.state) {
      case 'idle':
        return { label: 'Waiting', cls: '' };
      case 'walk':
        return { label: 'Advancing', cls: '' };
      case 'broadSwing':
        return { label: 'Broad Swing', cls: 'danger' };
      case 'guard':
        return { label: 'Guarding', cls: 'hot' };
      case 'rushWindup':
        return { label: 'Coiling', cls: 'danger' };
      case 'rushCharge':
        return { label: 'Rolling Rush', cls: 'danger' };
      case 'rushRecover':
        return { label: 'Exposed', cls: 'good' };
      case 'grabWindup':
        return { label: 'Reaching', cls: 'danger' };
      case 'grabHold':
        return { label: 'Seizing', cls: 'danger' };
      case 'grabRecover':
        return { label: 'Exposed', cls: 'good' };
      case 'throw':
        return { label: 'Throwing', cls: 'danger' };
      case 'spinWindup':
        return { label: 'Coiling', cls: 'danger' };
      case 'spin':
        return { label: b.stateTick < BOSS.spin.activeEnd ? 'Spinning Breakaway' : 'Exposed', cls: b.stateTick < BOSS.spin.activeEnd ? 'danger' : 'good' };
      case 'hit':
        return { label: 'Staggered', cls: 'good' };
      case 'knockdown':
        return { label: 'Down', cls: 'good' };
      case 'getup':
        return { label: 'Rising', cls: '' };
      case 'phaseShift':
        return { label: 'Wrath Rising', cls: 'danger' };
      case 'victory':
        return { label: 'Victorious', cls: 'danger' };
      case 'defeat':
        return { label: 'Fallen', cls: 'good' };
      default:
        return { label: 'Waiting', cls: '' };
    }
  }

  private syncHud(force = false): void {
    const view = this.sim.view();
    const p = view.player;
    const b = view.boss;
    const cache = this.hudCache;

    // Health bars.
    const pHp = Math.max(0, Math.round(p.hp));
    const bHp = Math.max(0, Math.round(b.hp));
    if (force || cache.pHp !== pHp) {
      cache.pHp = pHp;
      const pPct = (pHp / p.maxHp) * 100;
      this.ui.gyFill.style.width = `${pPct}%`;
      this.ui.gyBar.setAttribute('aria-valuenow', String(pHp));
      this.ui.gyBar.setAttribute('aria-valuemax', String(p.maxHp));
      this.setText('gyHp', this.ui.gyHp, `${pHp} / ${p.maxHp}`);
      this.ui.gyFill.classList.toggle('low', pPct <= 25);
    }
    if (force || cache.bHp !== bHp) {
      cache.bHp = bHp;
      const bPct = (bHp / b.maxHp) * 100;
      this.ui.lbFill.style.width = `${bPct}%`;
      this.ui.lbBar.setAttribute('aria-valuenow', String(bHp));
      this.ui.lbBar.setAttribute('aria-valuemax', String(b.maxHp));
      this.setText('lbHp', this.ui.lbHp, `${bHp} / ${b.maxHp}`);
      this.ui.lbFill.classList.toggle('low', bPct <= 10);
    }

    // Timer and combo.
    this.setText('timer', this.ui.timer, formatElapsed(view.elapsedMs));
    this.setText('combo', this.ui.combo, `×${view.combo}`);
    this.setText('comboBest', this.ui.comboBest, `Best ×${view.bestCombo}`);
    if (view.combo > this.lastCombo && view.combo >= 1) {
      this.ui.combo.classList.remove('pulse');
      // Force reflow so the animation restarts on consecutive hits.
      void this.ui.combo.offsetWidth;
      this.ui.combo.classList.add('pulse');
    }
    this.lastCombo = view.combo;

    // Phase chips.
    const phase = view.phase;
    if (force || cache.phase !== phase || cache.thresholds !== `${view.thresholdsHit[0]}${view.thresholdsHit[1]}`) {
      cache.phase = phase;
      cache.thresholds = `${view.thresholdsHit[0]}${view.thresholdsHit[1]}`;
      for (const chip of this.ui.phaseChips) {
        const n = Number(chip.dataset.phase);
        chip.classList.toggle('unlocked', n <= phase);
        chip.classList.toggle('active', n === phase);
      }
    }

    // Status labels.
    const pInfo = this.playerStateInfo(p);
    if (force || cache.pState !== pInfo.label + pInfo.cls) {
      cache.pState = pInfo.label + pInfo.cls;
      this.ui.gyState.textContent = pInfo.label;
      this.ui.gyState.className = `fighter-state ${pInfo.cls}`;
    }
    const bInfo = this.bossStateInfo(b);
    if (force || cache.bState !== bInfo.label + bInfo.cls) {
      cache.bState = bInfo.label + bInfo.cls;
      this.ui.lbState.textContent = bInfo.label;
      this.ui.lbState.className = `fighter-state ${bInfo.cls}`;
    }
  }

  private updateRecordsUi(): void {
    const records = this.store.records;
    const fast = records.fastestVictoryMs !== null ? formatElapsed(records.fastestVictoryMs) : '—';
    const long = records.longestCombo > 0 ? `×${records.longestCombo}` : '—';
    this.ui.startRecords.textContent = `Fastest victory ${fast}  ·  Longest combo ${long}`;
  }

  private updateMuteUi(): void {
    const muted = this.store.records.muted;
    this.ui.soundLabel.textContent = muted ? 'Sound Off' : 'Sound On';
    this.ui.pauseSoundLabel.textContent = muted ? 'Sound Off' : 'Sound On';
    this.ui.soundButton.setAttribute('aria-pressed', String(muted));
    this.ui.pauseSoundButton.setAttribute('aria-pressed', String(muted));
  }

  // ── Verification / debug API ──────────────────────────────────────────

  private installDebugApi(): void {
    const app = this;
    const api = {
      version: 2,
      get mode(): AppMode {
        return app.mode;
      },
      get sim(): DuelSimulation {
        return app.sim;
      },
      get audio(): AudioEngine {
        return app.audio;
      },
      get records() {
        return app.store.records;
      },
      snapshot: (): DebugSnapshot => app.debugSnapshot(),
      start: (): void => app.startDuel(),
      pause: (): void => app.pause(false),
      resume: (): void => app.resume(),
      retry: (): void => app.retry(),
      toggleMute: (): void => app.toggleMute(),
      forceBossHp: (hp: number): void => app.sim.forceBossHp(hp),
      forceBossMove: (move: BossMove): boolean => app.sim.forceBossMove(move),
      freezeBossAi: (frozen = true): void => app.sim.freezeBossAi(frozen),
      holdBossDecisions: (): void => app.sim.holdBossDecisions(),
      hold: (hold = true): void => app.setSimHold(hold),
      stepTicks: (n: number): void => app.debugStepTicks(n),
      captureAudioStream: (): MediaStream | null => app.audio.createCaptureStream(),
      place: (px: number, py: number, bx: number, by: number): void => {
        const p = app.sim.player;
        const b = app.sim.boss;
        p.x = px;
        p.y = py;
        p.z = 0;
        p.vz = 0;
        p.state = 'idle';
        p.stateTick = 0;
        b.x = bx;
        b.y = by;
        b.state = 'idle';
        b.stateTick = 0;
        b.telegraph = null;
        p.facing = px <= bx ? 1 : -1;
        b.facing = px <= bx ? -1 : 1;
      },
      constants: { PLAYER, BOSS },
    };
    (window as unknown as { __duel?: typeof api }).__duel = api;
  }
}
