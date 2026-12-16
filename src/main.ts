import Phaser from 'phaser';
import './style.css';
import { GameApp } from './game/app';
import { DuelScene } from './game/scene/DuelScene';

const app = new GameApp();

const params = new URLSearchParams(window.location.search);
const rendererParam = params.get('renderer');
const type =
  rendererParam === 'canvas' ? Phaser.CANVAS : rendererParam === 'webgl' ? Phaser.WEBGL : Phaser.AUTO;

const config: Phaser.Types.Core.GameConfig = {
  type,
  parent: 'canvas-wrap',
  width: 1280,
  height: 720,
  transparent: true,
  backgroundColor: 'rgba(0,0,0,0)',
  banner: false,
  disableContextMenu: true,
  render: {
    antialias: true,
    roundPixels: false,
    powerPreference: 'high-performance',
  },
  scale: {
    mode: Phaser.Scale.NONE,
    width: 1280,
    height: 720,
    autoCenter: Phaser.Scale.NO_CENTER,
  },
  audio: { noAudio: true },
  scene: [new DuelScene(app)],
};

const game = new Phaser.Game(config);
app.attachGame(game);

// Expose the Phaser game for verification tooling (no gameplay purpose).
(window as unknown as { __phaserGame?: Phaser.Game }).__phaserGame = game;
