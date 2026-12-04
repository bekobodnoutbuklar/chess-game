import type { Color, PieceSymbol } from "chess.js";
import { cn } from "@/lib/utils";

export function ChessPiece({
  type,
  color,
  className,
}: {
  type: PieceSymbol;
  color: Color;
  className?: string;
}) {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={`/pieces/${color}${type}.svg`}
      alt={`${color === "w" ? "Oq" : "Qora"} ${type}`}
      draggable={false}
      className={cn("select-none object-contain drop-shadow-[0_3px_4px_rgba(0,0,0,0.35)]", className)}
    />
  );
}