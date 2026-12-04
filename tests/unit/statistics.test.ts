import { describe, expect, it } from "vitest";
import { createEmptyStats, recordGame } from "@/lib/storage/statistics";

describe("statistics", () => {
  it("records a bot win once", () => {
    let stats = createEmptyStats();
    stats = recordGame(stats, {
      id: "game-1",
      mode: "bot",
      difficulty: "easy",
      result: "white",
    });
    expect(stats.totalGames).toBe(1);
    expect(stats.wins).toBe(1);
    expect(stats.botGames).toBe(1);
    expect(stats.difficulty.easy.wins).toBe(1);

    stats = recordGame(stats, {
      id: "game-1",
      mode: "bot",
      difficulty: "easy",
      result: "white",
    });
    expect(stats.totalGames).toBe(1);
    expect(stats.wins).toBe(1);
  });

  it("records draws and losses", () => {
    let stats = createEmptyStats();
    stats = recordGame(stats, {
      id: "draw",
      mode: "bot",
      difficulty: "medium",
      result: "draw",
    });
    stats = recordGame(stats, {
      id: "loss",
      mode: "bot",
      difficulty: "hard",
      result: "black",
    });
    expect(stats.draws).toBe(1);
    expect(stats.losses).toBe(1);
    expect(stats.difficulty.medium.draws).toBe(1);
    expect(stats.difficulty.hard.losses).toBe(1);
  });

  it("counts local games without changing bot win totals", () => {
    let stats = createEmptyStats();
    stats = recordGame(stats, {
      id: "local",
      mode: "local",
      difficulty: "medium",
      result: "white",
    });
    expect(stats.totalGames).toBe(1);
    expect(stats.localGames).toBe(1);
    expect(stats.botGames).toBe(0);
    expect(stats.wins).toBe(0);
  });
});