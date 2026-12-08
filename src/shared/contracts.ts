export type Palette = {
  background: string;
  player: string;
  enemy: string;
  energy: string;
  text: string;
};

export type DailyChallenge = {
  id: string;
  seed: number;
  date: string;
  title: string;
  waveCount: number;
  palette: Palette;
};

export type GameStatus = 'ready' | 'playing' | 'paused' | 'complete' | 'failed';

export type GameState = {
  status: GameStatus;
  challengeId: string;
  wave: number;
  score: number;
  lives: number;
  elapsedMs: number;
};

export type GameResult = {
  challengeId: string;
  score: number;
  wavesCompleted: number;
  durationMs: number;
  completed: boolean;
};

export type LeaderboardEntry = {
  rank: number;
  username: string;
  score: number;
  submittedAt: string;
};

export type GameplayEvent =
  | { type: 'game-ready'; state: GameState }
  | { type: 'game-started'; challenge: DailyChallenge }
  | { type: 'wave-started'; wave: number }
  | { type: 'circuit-closed'; scoreDelta: number }
  | { type: 'player-hit'; livesRemaining: number }
  | { type: 'game-ended'; result: GameResult };

export const DEFAULT_PALETTE: Palette = {
  background: '#101418', player: '#B8FA69', enemy: '#FF646C',
  energy: '#63D8FF', text: '#F4F5F0',
};

export const DEFAULT_CHALLENGE: DailyChallenge = {
  id: 'phase-0-preview', seed: 20261208, date: '2026-12-08',
  title: 'First Charge', waveCount: 1, palette: DEFAULT_PALETTE,
};
