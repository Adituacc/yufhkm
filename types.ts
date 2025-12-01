export type Mood = 'Excited' | 'Happy' | 'Calm' | 'Neutral' | 'Stressed' | 'Sad';

export interface JournalEntry {
  id: string;
  date: string; // ISO string
  mood: Mood;
  activities: string[];
  reflection: string;
  createdAt: number;
}

export type TradeDirection = 'Long' | 'Short';
export type TradeResult = 'Win' | 'Loss' | 'Breakeven';

export interface TradeEntry {
  id: string;
  asset: string;
  direction: TradeDirection;
  size: number;
  entryPrice: number;
  exitPrice: number;
  strategy: string;
  emotions: string; // e.g., "FOMO", "Disciplined"
  notes: string;
  pnl: number;
  result: TradeResult;
  createdAt: number;
}

export interface AppState {
  journalEntries: JournalEntry[];
  tradeEntries: TradeEntry[];
}