export type CharacterId = 'bixiguinha' | 'intestinildo';

export type Zone = 'gray' | 'green' | 'yellow';

export type GamePhase = 'intro' | 'filling' | 'feedback' | 'results';

export type StarCount = 1 | 2 | 3;

export interface RoundResult {
  character: CharacterId;
  stars: StarCount;
  zone: Zone;
  message: string;
}

export interface RoundHistoryEntry {
  character: CharacterId;
  stars: StarCount;
}
