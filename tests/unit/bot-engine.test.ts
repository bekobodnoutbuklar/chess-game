import { describe, expect, it } from "vitest";
import { Chess } from "chess.js";
import { chooseFallbackMove, getBotSettings, isBotTurn } from "@/lib/chess/bot-engine";

describe("bot engine", () => {
  it("provides distinct settings for all levels", () => {
    const easy = getBotSettings("easy");
    const medium = getBotSettings("medium");
    const hard = getBotSettings("hard");
    expect(easy.skill).toBeLessThan(medium.skill);
    expect(medium.skill).toBeLessThan(hard.skill);
    expect(easy.moveTimeMs).toBeLessThan(medium.moveTimeMs);
    expect(medium.moveTimeMs).toBeLessThan(hard.moveTimeMs);
  });

  it("detects bot turns for both colors", () => {
    expect(isBotTurn("b", "w")).toBe(true);
    expect(isBotTurn("w", "w")).toBe(false);
    expect(isBotTurn("w", "b")).toBe(true);
    expect(isBotTurn("b", "b")).toBe(false);
  });

  it("chooses a legal fallback move for white", () => {
    const chess = new Chess();
    const move = chooseFallbackMove(chess);
    expect(move).not.toBeNull();
    expect(() => chess.move(move!.from + move!.to + (move!.promotion ?? ""))).not.toThrow();
  });

  it("chooses a legal fallback move for black", () => {
    const chess = new Chess("rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR b KQkq - 0 1");
    const move = chooseFallbackMove(chess);
    expect(move).not.toBeNull();
    expect(move!.color).toBe("b");
  });

  it("does not move after checkmate", () => {
    const chess = new Chess();
    chess.move("f3");
    chess.move("e5");
    chess.move("g4");
    chess.move("Qh4#");
    expect(chooseFallbackMove(chess)).toBeNull();
  });
});