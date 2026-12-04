"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Chess, type Color } from "chess.js";
import { ArrowLeft, Bot, CircleAlert, LoaderCircle, Sparkles, X } from "lucide-react";
import type { GameConfig, GameResult } from "@/types/chess";
import { GameSetup } from "@/components/chess/GameSetup";
import { ChessBoard } from "@/components/chess/ChessBoard";
import { ChessClockView } from "@/components/chess/ChessClock";
import { MoveHistory } from "@/components/chess/MoveHistory";
import { GameControls } from "@/components/chess/GameControls";
import { GameResultDialog } from "@/components/chess/GameResultDialog";
import { PromotionDialog } from "@/components/chess/PromotionDialog";
import { Card, CardHeader } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { useChessGame } from "@/hooks/useChessGame";
import { createId, readJson, writeJson } from "@/lib/storage/local-storage";
import {
  STATS_KEY,
  createEmptyStats,
  recordGame,
} from "@/lib/storage/statistics";
import { getResultLabel } from "@/lib/chess/chess-rules";
import { cn } from "@/lib/utils";

export function GameScreen({ mode }: { mode: "bot" | "local" }) {
  const [config, setConfig] = useState<GameConfig | null>(null);
  const [gameKey, setGameKey] = useState(0);
  const [showResult, setShowResult] = useState(false);
  const gameIdRef = useRef("");
  const [stats, setStats] = useState(() => createEmptyStats());

  useEffect(() => {
    if (!gameIdRef.current) gameIdRef.current = createId();
    setStats(readJson(STATS_KEY, createEmptyStats()));
  }, []);

  const handleFinish = useCallback(
    (result: GameResult) => {
      if (!config) return;
      setShowResult(true);
      const id = gameIdRef.current;
      const resultKind =
        config.mode === "bot"
          ? result.kind === "draw"
            ? "draw"
            : result.winner === config.playerColor
              ? "white"
              : "black"
          : "draw";

      setStats((current) => {
        const next = recordGame(current, {
          id,
          mode: config.mode,
          difficulty: config.difficulty,
          result: resultKind,
        });
        writeJson(STATS_KEY, next);
        return next;
      });
    },
    [config],
  );

  const game = useChessGame({ config, gameKey, onFinish: handleFinish });

  const startGame = (nextConfig: GameConfig) => {
    gameIdRef.current = createId();
    setShowResult(false);
    setConfig(nextConfig);
    setGameKey((key) => key + 1);
  };

  const restart = () => {
    gameIdRef.current = createId();
    setShowResult(false);
    setGameKey((key) => key + 1);
  };

  const newGame = () => {
    gameIdRef.current = createId();
    setShowResult(false);
    setConfig(null);
    setGameKey((key) => key + 1);
  };

  if (!config) {
    return <GameSetup mode={mode} onStart={startGame} />;
  }

  const turn = new Chess(game.fen).turn();
  const whiteName = config.whiteName || "Oq o‘yinchi";
  const blackName = config.blackName || "Qora o‘yinchi";
  const turnName = turn === "w" ? whiteName : blackName;
  const resultText = game.result
    ? getResultLabel(game.result, whiteName, blackName)
    : game.botThinking
      ? "Bot o‘ylayapti..."
      : `${turnName} navbati`;
  const playerColor: Color = config.playerColor;

  return (
    <div className="mx-auto w-full max-w-7xl px-3 py-5 sm:px-6 lg:py-8">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={newGame}>
            <ArrowLeft className="h-4 w-4" />
            Sozlamalar
          </Button>
          <div>
            <h1 className="text-lg font-bold text-white sm:text-xl">
              {mode === "bot" ? "Bot bilan o‘yin" : "Ikki kishilik o‘yin"}
            </h1>
            <p className="text-xs text-zinc-500">
              {config.timeControl} daqiqa · {mode === "bot" ? "Stockfish" : "Mahalliy"}
            </p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          <Badge tone={game.result ? "green" : "neutral"}>
            {game.result ? "Yakunlandi" : `${turn === "w" ? "Oq" : "Qora"} navbati`}
          </Badge>
          {mode === "bot" ? (
            <Badge tone="green">
              <Bot className="mr-1 h-3 w-3" />
              {config.difficulty === "easy" ? "Oson" : config.difficulty === "medium" ? "O‘rtacha" : "Qiyin"}
            </Badge>
          ) : null}
        </div>
      </div>

      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_360px]">
        <div className="min-w-0">
          <div className="mb-3 lg:hidden">
            <ChessClockView
              whiteMs={game.whiteMs}
              blackMs={game.blackMs}
              active={game.clockActive}
              running={game.clockRunning}
              whiteName={whiteName}
              blackName={blackName}
              compact
            />
          </div>

          <div className="relative mx-auto w-full max-w-[720px]">
            <ChessBoard
              fen={game.fen}
              orientation={game.orientation}
              selected={game.selected}
              legalTargets={game.legalTargets}
              lastMove={game.lastMove}
              checkSquare={game.checkSquare}
              disabled={!game.canInteract}
              animation={game.animation}
              onSquareClick={game.handleSquareClick}
              onMove={game.handleMove}
            />

            {game.botThinking ? (
              <div className="pointer-events-none absolute inset-x-0 bottom-3 flex justify-center">
                <div className="flex items-center gap-2 rounded-full border border-emerald-400/30 bg-[#0b0f0d]/90 px-4 py-2 text-sm text-emerald-300 shadow-xl backdrop-blur">
                  <LoaderCircle className="h-4 w-4 animate-spin" />
                  Bot o‘ylayapti
                </div>
              </div>
            ) : null}

            {game.result ? (
              <div className="pointer-events-none absolute inset-x-0 top-3 flex justify-center">
                <div className="rounded-full border border-emerald-400/30 bg-[#0b0f0d]/90 px-4 py-2 text-sm font-semibold text-emerald-300 shadow-xl backdrop-blur">
                  {resultText}
                </div>
              </div>
            ) : null}
          </div>

          <div className="mx-auto mt-3 flex max-w-[720px] items-center justify-between gap-3 rounded-xl border border-white/10 bg-black/20 px-3 py-2 text-xs text-zinc-500">
            <span className="flex items-center gap-2">
              <Sparkles className="h-3.5 w-3.5 text-emerald-400" />
              {game.result ? "O‘yin yakunlandi" : "Figurani bosing yoki sudrab yuring"}
            </span>
            <span className="hidden sm:inline">
              {mode === "bot" ? `Siz: ${playerColor === "w" ? "oq" : "qora"}` : "Ikkala o‘yinchi bir doskada"}
            </span>
          </div>
        </div>

        <aside className="space-y-3">
          <Card className="hidden p-3 lg:block">
            <ChessClockView
              whiteMs={game.whiteMs}
              blackMs={game.blackMs}
              active={game.clockActive}
              running={game.clockRunning}
              whiteName={whiteName}
              blackName={blackName}
            />
          </Card>

          <Card>
            <CardHeader
              title={game.result ? "Natija" : "O‘yin holati"}
              subtitle={game.result ? game.result.reason : `${turnName} o‘ylayapti`}
              action={
                game.result ? (
                  <Badge tone={game.result.kind === "draw" ? "amber" : "green"}>
                    {game.result.kind === "draw" ? "Durang" : "G‘alaba"}
                  </Badge>
                ) : (
                  <Badge tone="green">Jarayonda</Badge>
                )
              }
            />
            <div className="p-4">
              <p className="text-sm font-medium text-white">{resultText}</p>
              <div className="mt-3 grid grid-cols-2 gap-2 text-xs">
                <div className="rounded-lg bg-black/20 p-2">
                  <p className="text-zinc-500">Yurishlar</p>
                  <p className="mt-1 font-mono text-base text-zinc-200">{game.moves.length}</p>
                </div>
                <div className="rounded-lg bg-black/20 p-2">
                  <p className="text-zinc-500">Vaqt</p>
                  <p className="mt-1 font-mono text-base text-zinc-200">{config.timeControl}:00</p>
                </div>
              </div>
            </div>
          </Card>

          <Card>
            <CardHeader title="Yurishlar tarixi" subtitle="SAN yozuvlari" />
            <MoveHistory moves={game.moves} />
          </Card>

          <Card className="p-3">
            <GameControls
              soundOn={game.soundOn}
              onToggleSound={game.toggleSound}
              onFlip={game.toggleOrientation}
              onRestart={restart}
              onResign={game.resign}
              onNewGame={newGame}
              canResign={game.canResign}
            />
          </Card>

          <p className="px-1 text-center text-[11px] leading-relaxed text-zinc-600">
            Statistika: {stats.totalGames} o‘yin · {stats.wins} g‘alaba · {stats.draws} durang
          </p>
        </aside>
      </div>

      {game.error ? (
        <div
          className={cn(
            "fixed bottom-4 left-1/2 z-40 flex w-[calc(100%-2rem)] max-w-lg -translate-x-1/2 items-start gap-3 rounded-xl border border-amber-500/25 bg-[#1a1710]/95 p-3 text-sm text-amber-200 shadow-2xl backdrop-blur",
          )}
          role="alert"
        >
          <CircleAlert className="mt-0.5 h-4 w-4 shrink-0" />
          <p className="flex-1">{game.error}</p>
          <button
            type="button"
            onClick={game.clearError}
            className="rounded-md p-1 hover:bg-white/10"
            aria-label="Xabarni yopish"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      ) : null}

      <GameResultDialog
        open={showResult && Boolean(game.result)}
        result={game.result}
        whiteName={whiteName}
        blackName={blackName}
        onClose={() => setShowResult(false)}
        onRestart={restart}
        onNewGame={newGame}
      />

      <PromotionDialog
        pending={game.pendingPromotion}
        onSelect={game.handlePromotion}
      />
    </div>
  );
}