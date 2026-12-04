"use client";

import { useEffect, useRef } from "react";
import type { MoveRecord } from "@/types/chess";
import { formatMoveNumber } from "@/lib/chess/chess-rules";

export function MoveHistory({ moves }: { moves: MoveRecord[] }) {
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    endRef.current?.scrollIntoView({ block: "nearest" });
  }, [moves.length]);

  if (moves.length === 0) {
    return (
      <div className="flex h-40 items-center justify-center px-4 text-center text-sm text-zinc-500">
        Hali yurishlar yo‘q. Birinchi yurishni bajaring.
      </div>
    );
  }

  return (
    <div className="max-h-72 overflow-y-auto px-2 py-2">
      <div className="grid grid-cols-[2.5rem_1fr_1fr] gap-x-2 gap-y-1 text-sm">
        <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-600">№</div>
        <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-600">Oq</div>
        <div className="px-2 py-1 text-xs font-semibold uppercase tracking-wider text-zinc-600">Qora</div>
        {Array.from({ length: Math.ceil(moves.length / 2) }, (_, index) => {
          const white = moves[index * 2];
          const black = moves[index * 2 + 1];
          return (
            <div key={index} className="contents">
              <div className="rounded-md px-2 py-1.5 font-mono text-xs text-zinc-500">
                {formatMoveNumber(index * 2)}
              </div>
              {white ? (
                <div className="rounded-md px-2 py-1.5 font-medium text-zinc-200" data-testid="move-san">
                  {white.san}
                </div>
              ) : (
                <div />
              )}
              {black ? (
                <div className="rounded-md px-2 py-1.5 font-medium text-zinc-200" data-testid="move-san">
                  {black.san}
                </div>
              ) : (
                <div />
              )}
            </div>
          );
        })}
        <div ref={endRef} />
      </div>
    </div>
  );
}