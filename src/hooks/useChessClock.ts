"use client";

import { useCallback, useEffect, useState } from "react";
import type { Color } from "chess.js";
import { ChessClock, type ClockState } from "@/lib/chess/chess-clock";

export function useChessClock(initialMs: number) {
  const [clock] = useState(() => new ChessClock(initialMs));
  const [state, setState] = useState<ClockState>(() => clock.snapshot());
  const [running, setRunning] = useState(false);
  const [active, setActive] = useState<Color | null>(null);

  const sync = useCallback(() => {
    setState(clock.snapshot());
    setActive(clock.activeColor());
    setRunning(clock.isRunning());
  }, [clock]);

  useEffect(() => {
    if (!running) return;
    const timer = window.setInterval(() => {
      clock.tick();
      sync();
    }, 100);
    return () => window.clearInterval(timer);
  }, [clock, running, sync]);

  const start = useCallback(
    (color: Color) => {
      clock.start(color);
      sync();
    },
    [clock, sync],
  );

  const stop = useCallback(() => {
    clock.stop();
    sync();
  }, [clock, sync]);

  const switchTo = useCallback(
    (color: Color) => {
      clock.switchTo(color);
      sync();
    },
    [clock, sync],
  );

  const reset = useCallback(
    (ms = initialMs) => {
      clock.reset(ms);
      sync();
    },
    [clock, initialMs, sync],
  );

  const tick = useCallback(() => {
    clock.tick();
    sync();
  }, [clock, sync]);

  const expiredColor = useCallback(() => clock.expiredColor(), [clock]);

  return {
    whiteMs: state.whiteMs,
    blackMs: state.blackMs,
    running,
    active,
    start,
    stop,
    switchTo,
    reset,
    tick,
    expiredColor,
  };
}