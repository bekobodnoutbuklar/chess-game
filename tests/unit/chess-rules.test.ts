import { describe, expect, it } from "vitest";
import { Chess } from "chess.js";
import {
  formatClock,
  getCheckSquare,
  getGameResult,
  hasMatingMaterial,
  isLegalMove,
  moveToUci,
  oppositeColor,
  parseUciMove,
} from "@/lib/chess/chess-rules";

describe("chess rules", () => {
  it("allows only legal initial moves", () => {
    const chess = new Chess();
    expect(isLegalMove(chess, "e2", "e4")).toBe(true);
    expect(isLegalMove(chess, "e2", "e5")).toBe(false);
    expect(isLegalMove(chess, "e1", "e2")).toBe(false);
  });

  it("handles castling", () => {
    const chess = new Chess("r3k2r/pppppppp/8/8/8/8/PPPPPPPP/R3K2R w KQkq - 0 1");
    const move = chess.move({ from: "e1", to: "g1" });
    expect(move.isKingsideCastle()).toBe(true);
    expect(chess.get("f1")).toEqual({ type: "r", color: "w" });
    expect(chess.get("g1")).toEqual({ type: "k", color: "w" });
  });

  it("handles en passant", () => {
    const chess = new Chess();
    chess.move("e4");
    chess.move("a6");
    chess.move("e5");
    chess.move("d5");
    const move = chess.move({ from: "e5", to: "d6" });
    expect(move.isEnPassant()).toBe(true);
    expect(chess.get("d5")).toBeUndefined();
  });

  it("handles promotion", () => {
    const chess = new Chess("7k/P7/8/8/8/8/8/K7 w - - 0 1");
    const move = chess.move({ from: "a7", to: "a8", promotion: "q" });
    expect(move.promotion).toBe("q");
    expect(chess.get("a8")).toEqual({ type: "q", color: "w" });
  });

  it("detects checkmate and check square", () => {
    const chess = new Chess();
    chess.move("f3");
    chess.move("e5");
    chess.move("g4");
    chess.move("Qh4#");
    expect(chess.isCheckmate()).toBe(true);
    expect(getCheckSquare(chess)).toBe("e1");
    const result = getGameResult(chess);
    expect(result?.kind).toBe("black");
    expect(result?.reason).toContain("mat");
  });

  it("detects stalemate", () => {
    const chess = new Chess("7k/5Q2/6K1/8/8/8/8/8 b - - 0 1");
    expect(chess.isStalemate()).toBe(true);
    expect(getGameResult(chess)?.kind).toBe("draw");
  });

  it("detects insufficient material", () => {
    const chess = new Chess("7k/8/8/8/8/8/8/K7 w - - 0 1");
    expect(chess.isInsufficientMaterial()).toBe(true);
    expect(hasMatingMaterial(chess, "w")).toBe(false);
    expect(getGameResult(chess)?.kind).toBe("draw");
  });

  it("detects threefold repetition", () => {
    const chess = new Chess();
    chess.move("Nf3");
    chess.move("Nf6");
    chess.move("Ng1");
    chess.move("Ng8");
    chess.move("Nf3");
    chess.move("Nf6");
    chess.move("Ng1");
    chess.move("Ng8");
    expect(chess.isThreefoldRepetition()).toBe(true);
    expect(getGameResult(chess)?.kind).toBe("draw");
  });

  it("detects fifty move draw", () => {
    const chess = new Chess("7k/8/8/8/8/8/8/K7 w - - 100 1");
    expect(chess.isDrawByFiftyMoves()).toBe(true);
  });

  it("uses insufficient material rule on timeout", () => {
    const chess = new Chess("7k/8/8/8/8/8/8/K7 w - - 0 1");
    expect(getGameResult(chess, "b")?.kind).toBe("draw");
  });

  it("awards timeout to a player with mating material", () => {
    const chess = new Chess("7k/8/8/8/8/8/8/KQ6 w - - 0 1");
    const result = getGameResult(chess, "b");
    expect(result?.kind).toBe("white");
    expect(result?.winner).toBe("w");
  });

  it("parses UCI and formats clocks", () => {
    expect(parseUciMove("e2e4")).toEqual({ from: "e2", to: "e4", promotion: undefined });
    expect(parseUciMove("a7a8q")).toEqual({ from: "a7", to: "a8", promotion: "q" });
    expect(parseUciMove("bad")).toBeNull();
    expect(formatClock(65_000)).toBe("1:05");
    expect(formatClock(-100)).toBe("0:00");
    expect(oppositeColor("w")).toBe("b");
  });

  it("converts moves to UCI", () => {
    const chess = new Chess();
    const move = chess.move("e4");
    expect(moveToUci(move)).toBe("e2e4");
  });
});