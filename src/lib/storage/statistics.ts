import type { ChessStats, Difficulty, GameResultKind } from "@/types/chess";

export const STATS_KEY = "chessmaster.stats.v1";
export const USERNAME_KEY = "chessmaster.username";
export const SOUND_KEY = "chessmaster.sound";

export function createEmptyStats(): ChessStats {
  return {
    totalGames: 0,
    wins: 0,
    losses: 0,
    draws: 0,
    botGames: 0,
    localGames: 0,
    difficulty: {
      easy: { wins: 0, losses: 0, draws: 0 },
      medium: { wins: 0, losses: 0, draws: 0 },
      hard: { wins: 0, losses: 0, draws: 0 },
    },
    recentGameIds: [],
  };
}

export interface RecordGameInput {
  id: string;
  mode: "bot" | "local";
  difficulty: Difficulty;
  result: GameResultKind;
}

export function recordGame(
  current: ChessStats,
  input: RecordGameInput,
): ChessStats {
  if (current.recentGameIds.includes(input.id)) {
    return current;
  }

  const next: ChessStats = {
    ...current,
    totalGames: current.totalGames + 1,
    difficulty: {
      easy: { ...current.difficulty.easy },
      medium: { ...current.difficulty.medium },
      hard: { ...current.difficulty.hard },
    },
    recentGameIds: [...current.recentGameIds, input.id].slice(-100),
  };

  if (input.mode === "local") {
    next.localGames += 1;
    return next;
  }

  next.botGames += 1;
  const bucket = next.difficulty[input.difficulty];

  if (input.result === "white") {
    next.wins += 1;
    bucket.wins += 1;
  } else if (input.result === "black") {
    next.losses += 1;
    bucket.losses += 1;
  } else {
    next.draws += 1;
    bucket.draws += 1;
  }

  return next;
}

export function statsForColor(
  stats: ChessStats,
  playerColor: "w" | "b",
): { wins: number; losses: number; draws: number } {
  if (playerColor === "w") {
    return { wins: stats.wins, losses: stats.losses, draws: stats.draws };
  }
  return { wins: stats.losses, losses: stats.wins, draws: stats.draws };
}