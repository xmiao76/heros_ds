/**
 * DuelApp — mode state machine, keyboard input, fixed-step simulation driver,
 * local records and DOM HUD/overlay updates.  Rendering lives in DuelScene.
 */
import { AudioEngine } from './audio';
import {
  GUANYU_MAX_HP, LB_BASE_SEED, LUBU_MAX_HP, MS_PER_TICK, PHASE_2_RATIO, PHASE_3_RATIO,
} from './constants';
import { DuelSimulation } from './sim/DuelSimulation';
import { EMPTY_KEYS, PlayerController, type KeySample } from './sim/PlayerController';
import { FixedStepper } from './sim/FixedStepper';
import type { GuanYuState, SimEvent, Winner } from './sim/types';
import { RecordStore, type DuelRecords } from './storage';

export type AppMode = 'ready' | 'fighting' | 'paused' | 'ended';
export type PauseReason = 'manual' | 'focus';

export interface RunResult {
  winner: Winner;
  elapsedMs: number;
  bestCombo: number;
  newBestTime: boolean;
  newLongestCombo: boolean;
  records: DuelRecords;
}

export interface DuelAppDeps {
  doc?: Document;
  win?: Window;
  records?: RecordStore;
  audio?: AudioEngine;
  seed?: number;
}

type ActionName = 'left' | 'right' | 'up' | 'down' | 'j' | 'k' | 'enter' | 'pause' | 'mute' | 'restart';

const KEY_ACTIONS: Record<string, ActionName> = {
  ArrowLeft: 'left', KeyA: 'left',
  ArrowRight: 'right', KeyD: 'right',
  ArrowUp: 'up', KeyW: 'up',
  ArrowDown: 'down', KeyS: 'down',
  KeyJ: 'j', KeyK: 'k',
  Enter: 'enter', NumpadEnter: 'enter',
  KeyP: 'pause', Escape: 'pause',
  KeyM: 'mute',
  KeyR: 'restart',
};

const KEY_FALLBACK: Record<string, ActionName> = {
  arrowleft: 'left', a: 'left',
  arrowright: 'right', d: 'right',
  arrowup: 'up', w: 'up',
  arrowdown: 'down', s: 'down',
  j: 'j', k: 'k',
  enter: 'enter',
  p: 'pause', escape: 'pause', esc: 'pause',
  m: 'mute', r: 'restart',
};

const CONTROL_ITEMS: [string, string][] = [
  ['<span class="key">W A S D</span> / <span class="key">Arrows</span>', 'Move horizontally &amp; in depth'],
  ['<span class="key">←</span><span class="key">→</span> <em>double-tap</em>', 'Dash'],
  ['<span class="key">J</span> <em>during dash</em>', 'Shoulder Rush'],
  ['<span class="key">J</span>', 'Chain up to 4 hits · 4th knocks down'],
  ['<span class="key">K</span> <span class="key-plus">then</span> <span class="key">J</span>', 'Jump, then jump kick'],
  ['<span class="key">J</span> <span class="key-plus">+</span> <span class="key">K</span>', 'Dragon Burst · −5 HP on hit'],
  ['<span class="key">Enter</span>', 'Start · resume · retry'],
  ['<span class="key">P</span> / <span class="key">Esc</span>', 'Pause &amp; controls'],
  ['<span class="key">M</span>', 'Sound on / off'],
];

const GY_STATE_LABEL: Record<GuanYuState, string> = {
  idle: 'Ready', walk: 'Advancing', dash: 'Dashing', rush: 'Shoulder Rush', attack: 'Chain Attack',
  jump: 'Airborne', jumpKick: 'Jump Kick', land: 'Landing', burst: 'Dragon Burst', hit: 'Staggered',
  launched: 'Knocked Down', down: 'Knocked Down', getup: 'Rising', grabbed: 'Seized', thrown: 'Thrown',
  victory: 'Victorious', defeat: 'Fallen',
};

export function formatTime(ms: number): string {
  const clamped = Math.max(0, ms);
  const minutes = Math.floor(clamped / 60_000);
  const seconds = Math.floor((clamped % 60_000) / 1000);
  const tenths = Math.floor((clamped % 1000) / 100);
  return `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${tenths}`;
}

export class DuelApp {
  readonly sim: DuelSimulation;
  readonly controller = new PlayerController();
  readonly stepper = new FixedStepper(MS_PER_TICK, 6);
  readonly audio: AudioEngine;
  readonly records: RecordStore;
  mode: AppMode = 'ready';
  pauseReason: PauseReason | null = null;
  result: RunResult | null = null;
  heldKeys: KeySample = { ...EMPTY_KEYS };
  runIndex = 0;
  private readonly doc: Document;
  private readonly win: Window;
  private readonly seedBase: number;
  private readonly $ = <T extends HTMLElement>(id: string): T => {
    const el = this.doc.getElementById(id);
    if (!el) throw new Error(`DuelApp: missing element #${id}`);
    return el as T;
  };
  private toastTimer: number | null = null;

  constructor(deps: DuelAppDeps = {}) {
    this.doc = deps.doc ?? document;
    this.win = deps.win ?? window;
    this.records = deps.records ?? new RecordStore();
    this.audio = deps.audio ?? new AudioEngine(this.records.get().muted);
    this.seedBase = (deps.seed ?? LB_BASE_SEED) >>> 0;
    this.sim = new DuelSimulation(this.seedBase);
    this.audio.setMuted(this.records.get().muted);
    this.bind();
    this.fillControls();
    this.syncOverlays();
    this.updateHud();
  }

  private bind(): void {
    this.win.addEventListener('keydown', this.onKeyDown as EventListener);
    this.win.addEventListener('keyup', this.onKeyUp as EventListener);
    this.win.addEventListener('blur', this.onFocusLost);
    this.doc.addEventListener('visibilitychange', this.onVisibilityChange);
    const click = (id: string, fn: () => void): void => {
      const el = this.$(id);
      el.addEventListener('click', (e) => {
        (e.currentTarget as HTMLElement).blur?.();
        fn();
      });
    };
    click('btn-start', () => this.startFightFromReady());
    click('btn-resume', () => this.resume());
    click('btn-restart-pause', () => this.restartFromPause());
    click('btn-retry', () => this.retry());
    click('mute-btn', () => this.toggleMute());
  }

  private fillControls(): void {
    const html = CONTROL_ITEMS
      .map(([keys, desc]) => `<div class="control-item"><span class="keys">${keys}</span><span class="desc">${desc}</span></div>`)
      .join('');
    this.$('start-controls').innerHTML = html;
    this.$('pause-controls').innerHTML = html;
  }

  // -------------------------------------------------------------------------
  // Input
  // -------------------------------------------------------------------------

  private actionFor(e: KeyboardEvent): ActionName | undefined {
    return KEY_ACTIONS[e.code] ?? KEY_FALLBACK[(e.key ?? '').toLowerCase()];
  }

  private readonly onKeyDown = (e: KeyboardEvent): void => {
    const action = this.actionFor(e);
    if (!action) return;
    e.preventDefault();
    this.audio.unlock();
    if (e.repeat) return;
    if (action === 'mute') { this.toggleMute(); return; }
    if (action === 'left' || action === 'right' || action === 'up' || action === 'down' || action === 'j' || action === 'k') {
      this.heldKeys = { ...this.heldKeys, [action]: true };
      return;
    }
    if (action === 'enter') {
      if (this.mode === 'ready') this.startFightFromReady();
      else if (this.mode === 'paused') this.resume();
      else if (this.mode === 'ended') this.retry();
      return;
    }
    if (action === 'pause') {
      if (this.mode === 'fighting') this.pause('manual');
      else if (this.mode === 'paused') this.resume();
      return;
    }
    if (action === 'restart') {
      if (this.mode === 'paused') this.restartFromPause();
    }
  };

  private readonly onKeyUp = (e: KeyboardEvent): void => {
    const action = this.actionFor(e);
    if (!action) return;
    if (action === 'left' || action === 'right' || action === 'up' || action === 'down' || action === 'j' || action === 'k') {
      this.heldKeys = { ...this.heldKeys, [action]: false };
    }
  };

  private readonly onVisibilityChange = (): void => {
    if (this.doc.hidden) this.onFocusLost();
  };

  private readonly onFocusLost = (): void => {
    this.clearHeldInputs();
    if (this.mode === 'fighting') this.pause('focus');
  };

  private clearHeldInputs(): void {
    this.heldKeys = { ...EMPTY_KEYS };
    this.controller.reset();
  }

  // -------------------------------------------------------------------------
  // Mode transitions
  // -------------------------------------------------------------------------

  private seedForRun(run: number): number {
    return (this.seedBase + run * 7919) >>> 0;
  }

  startFightFromReady(): boolean {
    if (this.mode !== 'ready') return false;
    this.audio.unlock();
    if (!this.sim.start()) return false;
    this.clearHeldInputs();
    this.stepper.reset();
    this.pauseReason = null;
    this.mode = 'fighting';
    this.audio.startFight(1);
    this.syncOverlays();
    this.updateHud();
    this.showToast('Fight!');
    return true;
  }

  /** Fresh duel, immediately fighting: full health, all combat state reset. */
  beginRun(): void {
    this.runIndex++;
    this.sim.reset('fighting', this.seedForRun(this.runIndex));
    this.clearHeldInputs();
    this.stepper.reset();
    this.pauseReason = null;
    this.result = null;
    this.mode = 'fighting';
    this.audio.unlock();
    this.audio.startFight(1);
    this.syncOverlays();
    this.updateHud();
    this.showToast('Fight!');
  }

  pause(reason: PauseReason = 'manual'): boolean {
    if (this.mode !== 'fighting') return false;
    this.mode = 'paused';
    this.pauseReason = reason;
    this.clearHeldInputs();
    this.audio.pauseFight();
    this.syncOverlays();
    this.updateHud();
    return true;
  }

  resume(): boolean {
    if (this.mode !== 'paused') return false;
    this.mode = 'fighting';
    this.pauseReason = null;
    this.clearHeldInputs();
    this.stepper.reset();
    this.audio.resumeFight();
    this.syncOverlays();
    this.updateHud();
    return true;
  }

  restartFromPause(): boolean {
    if (this.mode !== 'paused') return false;
    this.beginRun();
    return true;
  }

  retry(): boolean {
    if (this.mode !== 'ended') return false;
    this.beginRun();
    return true;
  }

  toggleMute(): boolean {
    const muted = !this.records.get().muted;
    this.records.setMuted(muted);
    this.audio.setMuted(muted);
    this.updateMuteUi();
    this.updateHud();
    return muted;
  }

  private showToast(text: string): void {
    const el = this.$('toast');
    el.textContent = text;
    el.classList.add('show');
    if (this.toastTimer !== null) this.win.clearTimeout(this.toastTimer);
    this.toastTimer = this.win.setTimeout(() => {
      el.classList.remove('show');
      this.toastTimer = null;
    }, 650);
  }

  // -------------------------------------------------------------------------
  // Fixed-step simulation advance (called once per rendered frame by the scene)
  // -------------------------------------------------------------------------

  advance(deltaMs: number): SimEvent[] {
    if (this.mode !== 'fighting') return [];
    const ticks = this.stepper.advance(deltaMs);
    const events: SimEvent[] = [];
    for (let i = 0; i < ticks; i++) {
      const intent = this.controller.tick(this.heldKeys);
      const ev = this.sim.tick(intent);
      events.push(...ev);
      this.audio.handleEvents(ev);
      if (this.sim.phase === 'ended') {
        this.finishDuel();
        break;
      }
    }
    this.updateHud();
    return events;
  }

  private finishDuel(): void {
    const winner: Winner = this.sim.winner ?? 'draw';
    const elapsedMs = this.sim.elapsedTicks * MS_PER_TICK;
    const bestCombo = this.sim.bestCombo;
    const rec = this.records.recordRun(winner, elapsedMs, bestCombo);
    this.result = {
      winner, elapsedMs, bestCombo,
      newBestTime: rec.newBestTime, newLongestCombo: rec.newLongestCombo, records: rec.records,
    };
    this.mode = 'ended';
    this.clearHeldInputs();
    this.audio.playResult(winner === 'guanYu' ? 'victory' : winner === 'luBu' ? 'defeat' : 'draw');
    this.syncOverlays();
    this.updateHud();
  }

  // -------------------------------------------------------------------------
  // DOM updates
  // -------------------------------------------------------------------------

  private setText(id: string, text: string): void {
    const el = this.$(id);
    if (el.textContent !== text) el.textContent = text;
  }

  private updateMuteUi(): void {
    const muted = this.records.get().muted;
    this.setText('mute-btn', `Sound: ${muted ? 'Off' : 'On'}`);
    this.setText('pause-sound', muted ? 'Off' : 'On');
    this.$('stage').dataset.muted = String(muted);
  }

  private syncOverlays(): void {
    this.$('overlay-start').classList.toggle('hidden', this.mode !== 'ready');
    this.$('overlay-pause').classList.toggle('hidden', this.mode !== 'paused');
    this.$('overlay-results').classList.toggle('hidden', this.mode !== 'ended');
    if (this.mode === 'paused') {
      const note = this.$('pause-note');
      if (this.pauseReason === 'focus') {
        note.textContent = 'Focus was lost — the duel paused and held inputs were cleared. Press Enter to resume.';
        note.classList.add('focus');
      } else {
        note.textContent = 'The duel is on hold. Resume when ready, or restart from full health.';
        note.classList.remove('focus');
      }
    }
    if (this.mode === 'ended' && this.result) {
      const r = this.result;
      const panel = this.$('results-panel');
      panel.classList.remove('victory', 'defeat', 'draw');
      panel.classList.add(r.winner === 'guanYu' ? 'victory' : r.winner === 'luBu' ? 'defeat' : 'draw');
      this.setText('results-title', r.winner === 'guanYu' ? 'Victory' : r.winner === 'luBu' ? 'Defeat' : 'Draw');
      this.setText('results-sub', r.winner === 'guanYu' ? 'Lü Bu is defeated — the road to Huarong is clear.'
        : r.winner === 'luBu' ? 'Guan Yu has fallen in the clearing.'
          : 'Both warriors fall together — a simultaneous knockout.');
      this.setText('results-time', formatTime(r.elapsedMs));
      this.setText('results-combo', `${r.bestCombo}`);
      this.setText('results-best-time', r.records.bestTimeMs === null ? '—' : formatTime(r.records.bestTimeMs));
      this.setText('results-longest', `${r.records.longestCombo}`);
      this.setText('badge-time', r.newBestTime ? 'New fastest' : '');
      this.setText('badge-combo', r.newLongestCombo ? 'New longest' : '');
    }
    this.updateMuteUi();
    this.updateStartRecords();
  }

  private updateStartRecords(): void {
    const rec = this.records.get();
    const best = rec.bestTimeMs === null ? '—' : formatTime(rec.bestTimeMs);
    const longest = rec.longestCombo > 0 ? `${rec.longestCombo}` : '—';
    this.setText('start-records', `Fastest victory ${best}  ·  Longest combo ${longest}`);
  }

  updateHud(): void {
    const gy = this.sim.gy;
    const lb = this.sim.lb;
    const elapsedMs = this.sim.elapsedTicks * MS_PER_TICK;
    const stage = this.$('stage');
    const ds = stage.dataset;
    ds.mode = this.mode;
    ds.phase = String(lb.phase);
    ds.lbState = lb.state;
    ds.lbMove = lb.move ?? '';
    ds.gyState = gy.state;
    ds.hpGy = String(gy.hp);
    ds.hpLb = String(lb.hp);
    ds.combo = String(this.sim.combo);
    ds.bestCombo = String(this.sim.bestCombo);
    ds.elapsedMs = String(Math.round(elapsedMs));
    ds.elapsedTicks = String(this.sim.elapsedTicks);
    ds.winner = this.sim.winner ?? '';
    ds.pauseReason = this.pauseReason ?? '';

    this.setText('timer', formatTime(elapsedMs));
    const gyPct = Math.max(0, Math.min(100, (gy.hp / GUANYU_MAX_HP) * 100));
    const lbPct = Math.max(0, Math.min(100, (lb.hp / LUBU_MAX_HP) * 100));
    const gyFill = this.$('hp-gy-fill');
    const lbFill = this.$('hp-lb-fill');
    gyFill.style.width = `${gyPct}%`;
    lbFill.style.width = `${lbPct}%`;
    this.setText('hp-gy-text', `${gy.hp} / ${GUANYU_MAX_HP}`);
    this.setText('hp-lb-text', `${lb.hp} / ${LUBU_MAX_HP}`);
    const gyBar = gyFill.parentElement as HTMLElement;
    const lbBar = lbFill.parentElement as HTMLElement;
    gyBar.classList.toggle('low', gyPct <= 30);
    lbBar.classList.toggle('low', lb.phase === 3);
    gyBar.setAttribute('aria-valuenow', String(gy.hp));
    lbBar.setAttribute('aria-valuenow', String(lb.hp));
    const chips = this.$('phase-chips').querySelectorAll<HTMLElement>('.phase-chip');
    chips.forEach((chip) => chip.classList.toggle('active', Number(chip.dataset.phase) === lb.phase));
    const t60 = lbBar.querySelector<HTMLElement>('.t60');
    const t30 = lbBar.querySelector<HTMLElement>('.t30');
    t60?.classList.toggle('passed', lb.phase > 1 || lbPct <= PHASE_2_RATIO * 100);
    t30?.classList.toggle('passed', lb.phase > 2 || lbPct <= PHASE_3_RATIO * 100);

    this.setText('combo-count', String(this.sim.combo));
    this.$('combo').classList.toggle('hot', this.sim.combo >= 2);
    const stateLabel = this.mode === 'ready' ? 'Ready' : this.mode === 'paused' ? 'Held' : GY_STATE_LABEL[gy.state];
    this.setText('gy-state', stateLabel);
    if (this.mode === 'ready') this.updateStartRecords();
  }

  /** Cleanup hooks for tests and HMR. */
  dispose(): void {
    this.win.removeEventListener('keydown', this.onKeyDown as EventListener);
    this.win.removeEventListener('keyup', this.onKeyUp as EventListener);
    this.win.removeEventListener('blur', this.onFocusLost);
    this.doc.removeEventListener('visibilitychange', this.onVisibilityChange);
  }
}
