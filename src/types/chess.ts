import type { Color, PieceSymbol, Square } from "chess.js";

export type GameMode = "bot" | "local";
export type Difficulty = "easy" | "medium" | "hard";
export type TimeControl = 1 | 3 | 5 | 10;
export type GameResultKind = "white" | "black" | "draw";

export interface GameResult {
  kind: GameResultKind;
  reason: string;
  winner: Color | null;
}

export interface GameConfig {
  mode: GameMode;
  whiteName: string;
  blackName: string;
  playerColor: Color;
  difficulty: Difficulty;
  timeControl: TimeControl;
}

export interface MoveRecord {
  san: string;
  from: Square;
  to: Square;
  color: Color;
  piece: PieceSymbol;
  captured?: PieceSymbol;
  promotion?: PieceSymbol;
  fenAfter: string;
}

export interface PendingPromotion {
  from: Square;
  to: Square;
  color: Color;
}

export interface BotSettings {
  skill: number;
  moveTimeMs: number;
  label: string;
}

export interface DifficultyStats {
  wins: number;
  losses: number;
  draws: number;
}

export interface ChessStats {
  totalGames: number;
  wins: number;
  losses: number;
  draws: number;
  botGames: number;
  localGames: number;
  difficulty: Record<Difficulty, DifficultyStats>;
  recentGameIds: string[];
}

export interface PieceLesson {
  id: PieceSymbol;
  nameUz: string;
  nameEn: string;
  tagline: string;
  description: string;
  movement: string;
  capture: string;
  special: string;
  initialSquare: Square;
  quiz: {
    question: string;
    answers: string[];
    correctIndex: number;
    explanation: string;
  };
}