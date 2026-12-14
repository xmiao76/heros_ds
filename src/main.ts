import Phaser from 'phaser';
import './style.css';
import { DuelApp } from './game/app';
import { ARENA, LUBU_MAX_HP, PHASE_2_HP, PHASE_3_HP, VIEW_H, VIEW_W } from './game/constants';
import { DuelScene } from './game/scene/DuelScene';

const app = new DuelApp();
const scene = new DuelScene(app);

// Optional renderer override for constrained / software-rendered environments: ?renderer=canvas
const rendererParam = new URLSearchParams(window.location.search).get('renderer');
const rendererType = rendererParam === 'canvas' ? Phaser.CANVAS : rendererParam === 'webgl' ? Phaser.WEBGL : Phaser.AUTO;

const game = new Phaser.Game({
  type: rendererType,
  parent: 'game',
  width: VIEW_W,
  height: VIEW_H,
  backgroundColor: '#0a0b0d',
  banner: false,
  audio: { noAudio: true },
  scale: {
    mode: Phaser.Scale.FIT,
    autoCenter: Phaser.Scale.CENTER_BOTH,
    width: VIEW_W,
    height: VIEW_H,
  },
  render: {
    antialias: true,
    pixelArt: false,
    roundPixels: false,
  },
  scene: [scene],
});

// Keep the 1280x720 DOM overlay aligned with the letterboxed Phaser stage.
const stage = document.getElementById('stage');
const applyStageScale = (): void => {
  if (!stage) return;
  stage.style.setProperty('--stage-scale', String(stage.clientWidth / VIEW_W));
};
if (stage) {
  applyStageScale();
  new ResizeObserver(applyStageScale).observe(stage);
}
window.addEventListener('resize', applyStageScale);

// Debug / verification hook used by the browser tests (and harmless in production).
(window as unknown as { __duel?: unknown }).__duel = {
  app,
  scene,
  game,
  constants: { ARENA, LUBU_MAX_HP, PHASE_2_HP, PHASE_3_HP },
};
