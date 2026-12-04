import { Chess, type Color, type Move, type PieceSymbol, type Square } from "chess.js";
import type { GameResult } from "@/types/chess";

const PIECE_VALUES: Record<PieceSymbol, number> = {
  p: 1,
  n: 3,
  b: 3,
  r: 5,
  q: 9,
  k: 0,
};

export function oppositeColor(color: Color): Color {
  return color === "w" ? "b" : "w";
}

export function getCheckSquare(chess: Chess): Square | null {
  if (!chess.isCheck()) return null;
  const color = chess.turn();
  return chess.findPiece({ type: "k", color })[0] ?? null;
}

export function hasMatingMaterial(chess: Chess, color: Color): boolean {
  const board = chess.board().flat().filter(Boolean);
  const own = board.filter((piece) => piece?.color === color && piece.type !== "k");
  const opponent = board.filter(
    (piece) => piece?.color !== color && piece?.color !== undefined && piece.type !== "k",
  );

  if (own.length === 0) return false;
  if (own.some((piece) => piece?.type === "p" || piece?.type === "q" || piece?.type === "r")) {
    return true;
  }

  if (own.length >= 2) return true;
  if (opponent.length > 0) return true;

  return false;
}

export function getGameResult(
  chess: Chess,
  timeoutColor?: Color | null,
): GameResult | null {
  if (timeoutColor) {
    const winner = oppositeColor(timeoutColor);
    if (!hasMatingMaterial(chess, winner)) {
      return {
        kind: "draw",
        reason: "Vaqt tugadi, ammo raqibda mat qo‘yish uchun yetarli material yo‘q.",
        winner: null,
      };
    }
    return {
      kind: winner === "w" ? "white" : "black",
      reason: "Vaqt tugadi.",
      winner,
    };
  }

  if (chess.isCheckmate()) {
    const winner = oppositeColor(chess.turn());
    return {
      kind: winner === "w" ? "white" : "black",
      reason: "Shax va mat.",
      winner,
    };
  }

  if (chess.isStalemate()) {
    return { kind: "draw", reason: "Pat — durang.", winner: null };
  }

  if (chess.isInsufficientMaterial()) {
    return { kind: "draw", reason: "Yetarli material yo‘q — durang.", winner: null };
  }

  if (chess.isThreefoldRepetition()) {
    return {
      kind: "draw",
      reason: "Uch marta takrorlangan pozitsiya — durang.",
      winner: null,
    };
  }

  if (chess.isDrawByFiftyMoves()) {
    return { kind: "draw", reason: "50 yurish qoidasi — durang.", winner: null };
  }

  if (chess.isDraw()) {
    return { kind: "draw", reason: "Durang.", winner: null };
  }

  return null;
}

export function moveToUci(move: Move): string {
  return `${move.from}${move.to}${move.promotion ?? ""}`;
}

export function parseUciMove(uci: string): { from: Square; to: Square; promotion?: PieceSymbol } | null {
  if (!/^[a-h][1-8][a-h][1-8][qrbn]?$/.test(uci)) return null;
  return {
    from: uci.slice(0, 2) as Square,
    to: uci.slice(2, 4) as Square,
    promotion: uci.length === 5 ? (uci[4] as PieceSymbol) : undefined,
  };
}

export function isLegalMove(chess: Chess, from: Square, to: Square, promotion?: PieceSymbol): boolean {
  return chess
    .moves({ square: from, verbose: true })
    .some((move) => move.to === to && (!promotion || move.promotion === promotion));
}

export function getLegalMovesFrom(chess: Chess, square: Square): Move[] {
  return chess.moves({ square, verbose: true });
}

export function getPieceValue(piece: PieceSymbol): number {
  return PIECE_VALUES[piece];
}

export function formatClock(ms: number): string {
  const safe = Math.max(0, Math.ceil(ms / 1000));
  const minutes = Math.floor(safe / 60);
  const seconds = safe % 60;
  return `${minutes}:${seconds.toString().padStart(2, "0")}`;
}

export function formatMoveNumber(index: number): string {
  return `${Math.floor(index / 2) + 1}${index % 2 === 0 ? "." : "..."}`;
}

export function getResultLabel(result: GameResult, whiteName: string, blackName: string): string {
  if (result.kind === "draw") return "Durang";
  return `${result.winner === "w" ? whiteName : blackName} g‘alaba qozondi`;
}