"use client";

import { useState } from "react";
import type { Color, PieceSymbol, Square } from "chess.js";
import { Modal } from "@/components/ui/Modal";
import { ChessPiece } from "@/components/chess/ChessPiece";

const CHOICES: PieceSymbol[] = ["q", "r", "b", "n"];
const LABELS: Record<string, string> = {
  q: "Farzin",
  r: "Rux",
  b: "Fil",
  n: "Ot",
};

export function PromotionDialog({
  pending,
  onSelect,
}: {
  pending: { from: Square; to: Square; color: Color } | null;
  onSelect: (piece: PieceSymbol) => void;
}) {
  const [selected, setSelected] = useState<PieceSymbol>("q");

  return (
    <Modal
      open={Boolean(pending)}
      title="Piyodani aylantirish"
      onClose={() => undefined}
      dismissible={false}
      footer={
        <button
          type="button"
          className="inline-flex h-11 items-center justify-center rounded-xl bg-emerald-500 px-6 font-semibold text-emerald-950 hover:bg-emerald-400"
          onClick={() => onSelect(selected)}
        >
          Tasdiqlash
        </button>
      }
    >
      <p className="mb-4 text-zinc-400">
        Piyoda oxirgi qatorga yetdi. Qaysi figuraga aylantirmoqchisiz?
      </p>
      <div className="grid grid-cols-4 gap-2">
        {CHOICES.map((piece) => (
          <button
            key={piece}
            type="button"
            onClick={() => setSelected(piece)}
            className={
              selected === piece
                ? "flex flex-col items-center gap-1 rounded-xl border-2 border-emerald-400 bg-emerald-500/10 p-2"
                : "flex flex-col items-center gap-1 rounded-xl border border-white/10 bg-black/20 p-2 hover:bg-white/5"
            }
          >
            {pending ? (
              <ChessPiece type={piece} color={pending.color} className="h-10 w-10" />
            ) : (
              <span className="h-10 w-10" />
            )}
            <span className="text-xs text-zinc-300">{LABELS[piece]}</span>
          </button>
        ))}
      </div>
    </Modal>
  );
}