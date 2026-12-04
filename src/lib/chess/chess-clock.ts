import type { Color } from "chess.js";

export interface ClockState {
  whiteMs: number;
  blackMs: number;
}

export class ChessClock {
  private remaining: ClockState;
  private active: Color | null = null;
  private lastTick: number | null = null;
  private running = false;

  constructor(initialMs: number) {
    this.remaining = { whiteMs: initialMs, blackMs: initialMs };
  }

  reset(initialMs = this.remaining.whiteMs): void {
    this.remaining = { whiteMs: initialMs, blackMs: initialMs };
    this.active = null;
    this.lastTick = null;
    this.running = false;
  }

  start(color: Color, now = Date.now()): void {
    this.active = color;
    this.lastTick = now;
    this.running = true;
  }

  stop(now = Date.now()): ClockState {
    this.tick(now);
    this.running = false;
    this.active = null;
    this.lastTick = null;
    return this.snapshot();
  }

  switchTo(color: Color, now = Date.now()): ClockState {
    this.tick(now);
    this.active = color;
    this.lastTick = now;
    this.running = true;
    return this.snapshot();
  }

  tick(now = Date.now()): ClockState {
    if (!this.running || !this.active || this.lastTick === null) {
      return this.snapshot();
    }

    const elapsed = Math.max(0, now - this.lastTick);
    this.lastTick = now;

    if (this.active === "w") {
      this.remaining.whiteMs = Math.max(0, this.remaining.whiteMs - elapsed);
    } else {
      this.remaining.blackMs = Math.max(0, this.remaining.blackMs - elapsed);
    }

    return this.snapshot();
  }

  snapshot(): ClockState {
    return { ...this.remaining };
  }

  isRunning(): boolean {
    return this.running;
  }

  activeColor(): Color | null {
    return this.active;
  }

  hasExpired(): boolean {
    return this.remaining.whiteMs <= 0 || this.remaining.blackMs <= 0;
  }

  expiredColor(): Color | null {
    if (this.remaining.whiteMs <= 0) return "w";
    if (this.remaining.blackMs <= 0) return "b";
    return null;
  }
}