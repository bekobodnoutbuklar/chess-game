import { Timer, UserRound } from "lucide-react";
import { formatClock } from "@/lib/chess/chess-rules";
import { cn } from "@/lib/utils";

interface ChessClockProps {
  whiteMs: number;
  blackMs: number;
  active: "w" | "b" | null;
  running: boolean;
  whiteName: string;
  blackName: string;
  compact?: boolean;
}

function ClockCard({
  name,
  ms,
  active,
  color,
  compact,
}: {
  name: string;
  ms: number;
  active: boolean;
  color: "w" | "b";
  compact?: boolean;
}) {
  const low = ms <= 30000;
  return (
    <div
      className={cn(
        "flex items-center justify-between gap-3 rounded-xl border px-3 py-2 transition-all",
        active
          ? "border-emerald-400/50 bg-emerald-500/10 shadow-[0_0_0_1px_rgba(52,211,153,0.15)]"
          : "border-white/10 bg-black/20",
        compact ? "min-w-0" : "sm:px-4 sm:py-3",
      )}
    >
      <div className="flex min-w-0 items-center gap-2">
        <span
          className={cn(
            "grid h-7 w-7 shrink-0 place-items-center rounded-lg",
            color === "w" ? "bg-zinc-100 text-zinc-900" : "bg-zinc-900 text-zinc-100 ring-1 ring-white/20",
          )}
        >
          <UserRound className="h-4 w-4" />
        </span>
        <div className="min-w-0">
          <p className="truncate text-xs font-medium text-zinc-400">{name}</p>
          <p className="text-[10px] uppercase tracking-wider text-zinc-500">
            {color === "w" ? "Oq" : "Qora"}
          </p>
        </div>
      </div>
      <div
        className={cn(
          "flex items-center gap-1.5 font-mono text-xl font-bold tabular-nums",
          low ? "text-red-400" : active ? "text-emerald-300" : "text-zinc-200",
        )}
      >
        <Timer className="h-4 w-4 opacity-60" />
        {formatClock(ms)}
      </div>
    </div>
  );
}

export function ChessClockView({
  whiteMs,
  blackMs,
  active,
  running,
  whiteName,
  blackName,
  compact,
}: ChessClockProps) {
  return (
    <div className={cn("grid gap-2", compact ? "grid-cols-2" : "grid-cols-1 sm:grid-cols-2")}>
      <ClockCard
        name={whiteName}
        ms={whiteMs}
        active={running && active === "w"}
        color="w"
        compact={compact}
      />
      <ClockCard
        name={blackName}
        ms={blackMs}
        active={running && active === "b"}
        color="b"
        compact={compact}
      />
    </div>
  );
}