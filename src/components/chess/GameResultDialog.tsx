"use client";

import { Trophy, Handshake, Flag, RotateCcw, Plus } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Modal } from "@/components/ui/Modal";
import type { GameResult } from "@/types/chess";
import { getResultLabel } from "@/lib/chess/chess-rules";

export function GameResultDialog({
  open,
  result,
  whiteName,
  blackName,
  onClose,
  onRestart,
  onNewGame,
}: {
  open: boolean;
  result: GameResult | null;
  whiteName: string;
  blackName: string;
  onClose: () => void;
  onRestart: () => void;
  onNewGame: () => void;
}) {
  if (!result) return null;
  const draw = result.kind === "draw";
  const Icon = draw ? Handshake : result.reason.includes("Taslim") ? Flag : Trophy;

  return (
    <Modal
      open={open}
      title="O‘yin yakunlandi"
      onClose={onClose}
      footer={
        <>
          <Button variant="ghost" onClick={onClose}>
            Doskani ko‘rish
          </Button>
          <Button variant="secondary" onClick={onRestart}>
            <RotateCcw className="h-4 w-4" />
            Qayta
          </Button>
          <Button onClick={onNewGame}>
            <Plus className="h-4 w-4" />
            Yangi o‘yin
          </Button>
        </>
      }
    >
      <div className="flex flex-col items-center gap-3 py-2 text-center">
        <span
          className={
            draw
              ? "grid h-16 w-16 place-items-center rounded-2xl bg-amber-500/15 text-amber-300"
              : "grid h-16 w-16 place-items-center rounded-2xl bg-emerald-500/15 text-emerald-300"
          }
        >
          <Icon className="h-8 w-8" />
        </span>
        <p className="text-xl font-bold text-white">
          {getResultLabel(result, whiteName, blackName)}
        </p>
        <p className="text-sm text-zinc-400">{result.reason}</p>
      </div>
    </Modal>
  );
}