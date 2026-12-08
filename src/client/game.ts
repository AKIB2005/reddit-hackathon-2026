import Phaser from 'phaser';
import { DEFAULT_CHALLENGE, type GameState } from '../shared/contracts';

import './index.css';

class FoundationScene extends Phaser.Scene {
  private state: GameState = {
    status: 'ready', challengeId: DEFAULT_CHALLENGE.id, wave: 0,
    score: 0, lives: 3, elapsedMs: 0,
  };

  public constructor() { super('foundation'); }

  public create(): void {
    const { width, height } = this.scale;
    const { palette } = DEFAULT_CHALLENGE;
    this.cameras.main.setBackgroundColor(palette.background);
    this.add.text(width / 2, height / 2 - 42, 'ARCBOUND', {
      color: palette.player, fontFamily: 'monospace', fontSize: '42px', fontStyle: 'bold',
    }).setOrigin(0.5);
    this.add.text(width / 2, height / 2 + 12, 'Close the circuit. Survive the chaos.', {
      color: palette.text, fontFamily: 'monospace', fontSize: '16px',
    }).setOrigin(0.5);
    this.add.text(width / 2, height / 2 + 52, 'PHASER ENGINE READY', {
      color: palette.energy, fontFamily: 'monospace', fontSize: '13px',
    }).setOrigin(0.5);
    this.state = { ...this.state, status: 'playing' };
    this.game.events.emit('gameplay-event', { type: 'game-ready', state: this.state });
  }
}

new Phaser.Game({
  type: Phaser.AUTO, parent: 'game', width: 960, height: 540,
  scale: { mode: Phaser.Scale.RESIZE, autoCenter: Phaser.Scale.CENTER_BOTH },
  scene: FoundationScene,
});
