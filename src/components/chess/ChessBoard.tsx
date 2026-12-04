"use client";

import { useMemo, useRef, useState } from "react";
import { Chess, type Color, type PieceSymbol, type Square } from "chess.js";
import { ChessPiece } from "@/components/chess/ChessPiece";
import { cn } from "@/lib/utils";

export interface BoardAnimation {
  id: string;
  from: Square;
  to: Square;
  color: Color;
  piece: PieceSymbol;
}

interface ChessBoardProps {
  fen: string;
  orientation: Color;
  selected: Square | null;
  legalTargets: Square[];
  lastMove: { from: Square; to: Square } | null;
  checkSquare: Square | null;
  disabled?: boolean;
  animation?: BoardAnimation | null;
  onSquareClick: (square: Square) => void;
  onMove: (from: Square, to: Square) => void;
}

const FILES = "abcdefgh";

function squareCoordinates(square: Square, orientation: Color) {
  const file = FILES.indexOf(square[0]);
  const rank = Number(square[1]) - 1;
  const x = orientation === "w" ? file : 7 - file;
  const y = orientation === "w" ? 7 - rank : rank;
  return { x, y };
}

export function ChessBoard({
  fen,
  orientation,
  selected,
  legalTargets,
  lastMove,
  checkSquare,
  disabled = false,
  animation,
  onSquareClick,
  onMove,
}: ChessBoardProps) {
  const chess = useMemo(() => new Chess(fen), [fen]);
  const [dragFrom, setDragFrom] = useState<Square | null>(null);
  const boardRef = useRef<HTMLDivElement>(null);

  const files = orientation === "w" ? FILES.split("") : FILES.split("").reverse();
  const ranks = orientation === "w" ? [8, 7, 6, 5, 4, 3, 2, 1] : [1, 2, 3, 4, 5, 6, 7, 8];
  const legalSet = new Set(legalTargets);

  const animationStyle = animation
    ? (() => {
        const from = squareCoordinates(animation.from, orientation);
        const to = squareCoordinates(animation.to, orientation);
        return {
          "--from-left": `${from.x * 12.5}%`,
          "--from-top": `${from.y * 12.5}%`,
          "--to-left": `${to.x * 12.5}%`,
          "--to-top": `${to.y * 12.5}%`,
          left: `${to.x * 12.5}%`,
          top: `${to.y * 12.5}%`,
        } as React.CSSProperties;
      })()
    : undefined;

  return (
    <div
      ref={boardRef}
      className="relative aspect-square w-full select-none overflow-hidden rounded-2xl border border-white/10 shadow-[0_30px_90px_rgba(0,0,0,0.45)]"
      aria-label="Shaxmat doskasi"
    >
      <div className="grid h-full w-full grid-cols-8 grid-rows-8">
        {ranks.flatMap((rank) =>
          files.map((file, fileIndex) => {
            const square = `${file}${rank}` as Square;
            const piece = chess.get(square);
            const isLight = (FILES.indexOf(file) + rank) % 2 === 0;
            const isSelected = selected === square;
            const isLegal = legalSet.has(square);
            const isLast = lastMove?.from === square || lastMove?.to === square;
            const isCheck = checkSquare === square;
            const isDragOver = dragFrom === square;

            return (
              <button
                key={square}
                type="button"
                className={cn(
                  "chess-square-focus group relative flex items-center justify-center transition-colors",
                  isLight ? "bg-[#e9e4d4]" : "bg-[#527b64]",
                  isLast && "after:absolute after:inset-0 after:bg-amber-300/25",
                  isSelected && "after:absolute after:inset-0 after:bg-emerald-400/45",
                  isCheck && "after:absolute after:inset-0 after:bg-red-500/55",
                  isDragOver && "after:absolute after:inset-0 after:ring-4 after:ring-inset after:ring-emerald-300/80",
                  disabled ? "cursor-default" : "cursor-pointer",
                )}
                onClick={() => {
                  if (!disabled) onSquareClick(square);
                }}
                draggable={Boolean(piece) && !disabled}
                onDragStart={(event) => {
                  if (!piece || disabled) return;
                  setDragFrom(square);
                  event.dataTransfer.setData("text/plain", square);
                  event.dataTransfer.effectAllowed = "move";
                }}
                onDragEnd={() => setDragFrom(null)}
                onDragOver={(event) => {
                  if (disabled) return;
                  event.preventDefault();
                  event.dataTransfer.dropEffect = "move";
                }}
                onDrop={(event) => {
                  event.preventDefault();
                  setDragFrom(null);
                  if (disabled) return;
                  const from = event.dataTransfer.getData("text/plain") as Square;
                  if (from && from !== square) onMove(from, square);
                }}
                aria-label={`${square}${piece ? ` ${piece.color === "w" ? "oq" : "qora"} ${piece.type}` : ""}`}
              >
                {fileIndex === 0 && !piece ? (
                  <span
                    className={cn(
                      "pointer-events-none absolute left-1 top-1 text-[10px] font-bold sm:text-xs",
                      isLight ? "text-[#527b64]" : "text-[#e9e4d4]/80",
                    )}
                  >
                    {rank}
                  </span>
                ) : null}
                {rank === (orientation === "w" ? 1 : 8) && !piece ? (
                  <span
                    className={cn(
                      "pointer-events-none absolute bottom-0.5 right-1 text-[10px] font-bold sm:text-xs",
                      isLight ? "text-[#527b64]" : "text-[#e9e4d4]/80",
                    )}
                  >
                    {file}
                  </span>
                ) : null}

                {piece ? (
                  <ChessPiece
                    type={piece.type}
                    color={piece.color}
                    className={cn(
                      "relative z-10 h-[82%] w-[82%]",
                      isSelected && "scale-105",
                      "transition-transform duration-150",
                    )}
                  />
                ) : null}

                {isLegal && !piece ? (
                  <span className="pointer-events-none absolute z-10 h-[22%] w-[22%] rounded-full bg-emerald-950/35 ring-2 ring-emerald-950/20" />
                ) : null}
                {isLegal && piece ? (
                  <span className="pointer-events-none absolute inset-1 z-10 rounded-full border-[5px] border-emerald-950/35" />
                ) : null}
              </button>
            );
          }),
        )}
      </div>

      {animation && animationStyle ? (
        <div
          key={animation.id}
          className="piece-moving absolute h-[12.5%] w-[12.5%]"
          style={animationStyle}
        >
          <ChessPiece
            type={animation.piece}
            color={animation.color}
            className="h-full w-full p-[9%]"
          />
        </div>
      ) : null}
    </div>
  );
}