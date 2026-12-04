import { describe, expect, it } from "vitest";
import { ChessClock } from "@/lib/chess/chess-clock";

describe("ChessClock", () => {
  it("runs white and black clocks separately", () => {
    const clock = new ChessClock(300_000);
    clock.start("w", 1000);
    expect(clock.tick(3000).whiteMs).toBe(298_000);
    expect(clock.snapshot().blackMs).toBe(300_000);
    clock.switchTo("b", 3000);
    expect(clock.tick(4000).blackMs).toBe(299_000);
    expect(clock.snapshot().whiteMs).toBe(298_000);
  });

  it("uses timestamps so delayed tabs still count elapsed time", () => {
    const clock = new ChessClock(10_000);
    clock.start("w", 1000);
    const state = clock.tick(9000);
    expect(state.whiteMs).toBe(2000);
  });

  it("never goes negative", () => {
    const clock = new ChessClock(1000);
    clock.start("w", 0);
    const state = clock.tick(5000);
    expect(state.whiteMs).toBe(0);
    expect(clock.expiredColor()).toBe("w");
  });

  it("stops and resets", () => {
    const clock = new ChessClock(5000);
    clock.start("w", 0);
    clock.stop(1000);
    expect(clock.isRunning()).toBe(false);
    expect(clock.snapshot().whiteMs).toBe(4000);
    clock.reset(5000);
    expect(clock.snapshot()).toEqual({ whiteMs: 5000, blackMs: 5000 });
  });
});