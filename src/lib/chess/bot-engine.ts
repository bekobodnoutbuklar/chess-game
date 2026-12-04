import type { Chess, Move } from "chess.js";
import type { BotSettings, Difficulty } from "@/types/chess";
import { getPieceValue } from "@/lib/chess/chess-rules";

export const BOT_SETTINGS: Record<Difficulty, BotSettings> = {
  easy: { skill: 0, moveTimeMs: 260, label: "Oson" },
  medium: { skill: 10, moveTimeMs: 650, label: "O‘rtacha" },
  hard: { skill: 20, moveTimeMs: 1250, label: "Qiyin" },
};

export function getBotSettings(difficulty: Difficulty): BotSettings {
  return BOT_SETTINGS[difficulty];
}

export function isBotTurn(turn: "w" | "b", playerColor: "w" | "b"): boolean {
  return turn !== playerColor;
}

function scoreMove(move: Move): number {
  let score = 0;

  if (move.captured) {
    score += getPieceValue(move.captured) * 10 - getPieceValue(move.piece);
  }
  if (move.promotion) {
    score += getPieceValue(move.promotion) * 12;
  }
  if (move.san.includes("+")) score += 4;
  if (move.san.includes("#")) score += 1000;

  const file = move.to.charCodeAt(0) - 97;
  const rank = Number(move.to[1]) - 1;
  const centerDistance = Math.abs(3.5 - file) + Math.abs(3.5 - rank);
  score += Math.max(0, 7 - centerDistance);

  return score;
}

export function chooseFallbackMove(chess: Chess): Move | null {
  const moves = chess.moves({ verbose: true });
  if (moves.length === 0) return null;

  return moves.reduce((best, move) =>
    scoreMove(move) > scoreMove(best) ? move : best,
  moves[0]);
}