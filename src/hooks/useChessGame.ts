"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Chess, DEFAULT_POSITION, type Color, type Move, type PieceSymbol, type Square } from "chess.js";
import type { GameConfig, GameResult, MoveRecord, PendingPromotion } from "@/types/chess";
import { useChessClock } from "@/hooks/useChessClock";
import { useStockfish } from "@/hooks/useStockfish";
import {
  getCheckSquare,
  getGameResult,
  oppositeColor,
  parseUciMove,
} from "@/lib/chess/chess-rules";
import { chooseFallbackMove } from "@/lib/chess/bot-engine";
import { createId, readStorage, writeStorage } from "@/lib/storage/local-storage";
import { SOUND_KEY } from "@/lib/storage/statistics";
import { playSound } from "@/lib/sound";
import type { BoardAnimation } from "@/components/chess/ChessBoard";

interface UseChessGameOptions {
  config: GameConfig | null;
  gameKey: number;
  onFinish?: (result: GameResult, moves: MoveRecord[]) => void;
}

export function useChessGame({ config, gameKey, onFinish }: UseChessGameOptions) {
  const gameRef = useRef(new Chess());
  const movesRef = useRef<MoveRecord[]>([]);
  const finishedRef = useRef(false);
  const generationRef = useRef(0);
  const botRequestRef = useRef<string | null>(null);
  const onFinishRef = useRef(onFinish);

  const [fen, setFen] = useState(DEFAULT_POSITION);
  const [moves, setMoves] = useState<MoveRecord[]>([]);
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [result, setResult] = useState<GameResult | null>(null);
  const [pendingPromotion, setPendingPromotion] = useState<PendingPromotion | null>(null);
  const [botThinking, setBotThinking] = useState(false);
  const [error, setError] = useState("");
  const [animation, setAnimation] = useState<BoardAnimation | null>(null);
  const [orientation, setOrientation] = useState<Color>("w");
  const [soundOn, setSoundOn] = useState(true);

  const initialMs = (config?.timeControl ?? 5) * 60_000;
  const {
    whiteMs,
    blackMs,
    running: clockRunning,
    active: clockActive,
    start: startClock,
    stop: stopClock,
    switchTo: switchClock,
    reset: resetClock,
    tick: tickClock,
    expiredColor: getExpiredColor,
  } = useChessClock(initialMs);
  const { requestMove: requestStockfishMove, error: stockfishError, clearError: clearStockfishError } = useStockfish();

  useEffect(() => {
    onFinishRef.current = onFinish;
  }, [onFinish]);

  useEffect(() => {
    const stored = readStorage(SOUND_KEY);
    if (stored !== null) setSoundOn(stored !== "0");
  }, []);

  useEffect(() => {
    return () => {
      generationRef.current += 1;
    };
  }, []);

  useEffect(() => {
    generationRef.current += 1;
    gameRef.current = new Chess();
    movesRef.current = [];
    finishedRef.current = false;
    botRequestRef.current = null;

    setFen(gameRef.current.fen());
    setMoves([]);
    setSelected(null);
    setLastMove(null);
    setResult(null);
    setPendingPromotion(null);
    setBotThinking(false);
    setError("");
    setAnimation(null);
    resetClock(initialMs);

    if (config) {
      setOrientation(config.mode === "bot" ? config.playerColor : "w");
      startClock("w");
    } else {
      stopClock();
    }
  }, [config, gameKey, initialMs, resetClock, startClock, stopClock]);

  const finish = useCallback(
    (nextResult: GameResult) => {
      if (finishedRef.current) return;
      finishedRef.current = true;
      stopClock();
      setResult(nextResult);
      setBotThinking(false);
      setPendingPromotion(null);
      setSelected(null);
      if (soundOn) playSound("end");
      onFinishRef.current?.(nextResult, movesRef.current);
    },
    [soundOn, stopClock],
  );

  const applyMove = useCallback(
    (from: Square, to: Square, promotion?: PieceSymbol) => {
      if (finishedRef.current) return;
      const chess = gameRef.current;

      tickClock();
      const expired = getExpiredColor();
      if (expired) {
        const timeoutResult = getGameResult(chess, expired);
        if (timeoutResult) finish(timeoutResult);
        return;
      }

      let move: Move;
      try {
        move = chess.move({ from, to, promotion });
      } catch {
        setError("Bu yurish qonuniy emas.");
        return;
      }

      const record: MoveRecord = {
        san: move.san,
        from: move.from,
        to: move.to,
        color: move.color,
        piece: move.piece,
        captured: move.captured,
        promotion: move.promotion,
        fenAfter: chess.fen(),
      };
      const nextMoves = [...movesRef.current, record];
      movesRef.current = nextMoves;

      setMoves(nextMoves);
      setFen(chess.fen());
      setLastMove({ from: move.from, to: move.to });
      setSelected(null);
      setPendingPromotion(null);
      setAnimation({
        id: createId(),
        from: move.from,
        to: move.to,
        color: move.color,
        piece: move.piece,
      });
      setError("");

      const nextResult = getGameResult(chess);
      if (nextResult) {
        finish(nextResult);
        return;
      }

      switchClock(chess.turn());
      if (soundOn) {
        playSound(move.captured ? "capture" : chess.isCheck() ? "check" : "move");
      }
    },
    [finish, getExpiredColor, soundOn, switchClock, tickClock],
  );

  useEffect(() => {
    if (!config || config.mode !== "bot" || result || pendingPromotion) return;
    const chess = gameRef.current;
    if (chess.turn() === config.playerColor) return;

    const requestKey = `${gameKey}:${generationRef.current}:${fen}`;
    if (botRequestRef.current === requestKey) return;
    botRequestRef.current = requestKey;

    const generation = generationRef.current;
    setBotThinking(true);

    void requestStockfishMove(fen, config.difficulty)
      .then((uci) => {
        if (generation !== generationRef.current || finishedRef.current) return;
        if (!uci) {
          const fallback = chooseFallbackMove(gameRef.current);
          if (fallback) {
            setError("Stockfish javob bermadi — muqobil qonuniy yurish tanlandi.");
            applyMove(fallback.from, fallback.to, fallback.promotion);
          } else {
            const fallbackResult = getGameResult(gameRef.current);
            if (fallbackResult) finish(fallbackResult);
          }
          return;
        }

        const parsed = parseUciMove(uci);
        if (!parsed) throw new Error("Stockfish noto‘g‘ri yurish formatini qaytardi.");
        applyMove(parsed.from, parsed.to, parsed.promotion);
      })
      .catch((requestError: unknown) => {
        if (generation !== generationRef.current || finishedRef.current) return;
        const message =
          requestError instanceof Error ? requestError.message : "Stockfish xatosi yuz berdi.";
        setError(message);
        const fallback = chooseFallbackMove(gameRef.current);
        if (fallback) {
          applyMove(fallback.from, fallback.to, fallback.promotion);
        } else {
          const fallbackResult = getGameResult(gameRef.current);
          if (fallbackResult) finish(fallbackResult);
        }
      })
      .finally(() => {
        if (generation === generationRef.current) {
          setBotThinking(false);
          botRequestRef.current = null;
        }
      });
  }, [
    applyMove,
    config,
    fen,
    finish,
    gameKey,
    pendingPromotion,
    result,
    requestStockfishMove,
  ]);

  useEffect(() => {
    if (!config || result) return;
    const expired = getExpiredColor();
    if (!expired) return;
    const timeoutResult = getGameResult(gameRef.current, expired);
    if (timeoutResult) finish(timeoutResult);
  }, [config, finish, getExpiredColor, result, whiteMs, blackMs]);

  useEffect(() => {
    if (!animation) return;
    const timer = window.setTimeout(() => setAnimation(null), 220);
    return () => window.clearTimeout(timer);
  }, [animation]);

  const chessForRender = useMemo(() => new Chess(fen), [fen]);

  const legalTargets = useMemo(() => {
    if (!selected) return [];
    return chessForRender
      .moves({ square: selected, verbose: true })
      .map((move) => move.to);
  }, [chessForRender, selected]);

  const checkSquare = useMemo(() => getCheckSquare(chessForRender), [chessForRender]);
  const turn = chessForRender.turn();

  const canInteract =
    Boolean(config) &&
    !result &&
    !botThinking &&
    !pendingPromotion &&
    (config?.mode === "local" || turn === config?.playerColor);

  const handleSquareClick = useCallback(
    (square: Square) => {
      if (!config || !canInteract) return;
      const chess = gameRef.current;
      const piece = chess.get(square);

      if (selected) {
        if (square === selected) {
          setSelected(null);
          return;
        }

        const candidates = chess
          .moves({ square: selected, verbose: true })
          .filter((move) => move.to === square);

        if (candidates.length > 0) {
          if (candidates.some((move) => move.promotion)) {
            setPendingPromotion({ from: selected, to: square, color: chess.turn() });
            setSelected(null);
          } else {
            applyMove(selected, square);
          }
          return;
        }
      }

      if (piece && piece.color === chess.turn()) {
        setSelected(square);
        setError("");
      } else {
        setSelected(null);
      }
    },
    [applyMove, canInteract, config, selected],
  );

  const handleMove = useCallback(
    (from: Square, to: Square) => {
      if (!config || !canInteract) return;
      const chess = gameRef.current;
      const candidates = chess
        .moves({ square: from, verbose: true })
        .filter((move) => move.to === to);

      if (candidates.length === 0) {
        setError("Bu yurish qonuniy emas.");
        return;
      }

      if (candidates.some((move) => move.promotion)) {
        setPendingPromotion({ from, to, color: chess.turn() });
        setSelected(null);
        return;
      }

      applyMove(from, to);
    },
    [applyMove, canInteract, config],
  );

  const handlePromotion = useCallback(
    (piece: PieceSymbol) => {
      if (!pendingPromotion) return;
      const pending = pendingPromotion;
      setPendingPromotion(null);
      applyMove(pending.from, pending.to, piece);
    },
    [applyMove, pendingPromotion],
  );

  const resign = useCallback(() => {
    if (!config || result) return;
    const loser = gameRef.current.turn();
    const winner = oppositeColor(loser);
    finish({
      kind: winner === "w" ? "white" : "black",
      reason: "Taslim bo‘ldi.",
      winner,
    });
  }, [config, finish, result]);

  const toggleOrientation = useCallback(() => {
    setOrientation((current) => (current === "w" ? "b" : "w"));
  }, []);

  const toggleSound = useCallback(() => {
    setSoundOn((current) => {
      const next = !current;
      writeStorage(SOUND_KEY, next ? "1" : "0");
      return next;
    });
  }, []);

  const clearError = useCallback(() => {
    setError("");
    clearStockfishError();
  }, [clearStockfishError]);

  return {
    fen,
    moves,
    selected,
    legalTargets,
    lastMove,
    checkSquare,
    result,
    pendingPromotion,
    botThinking,
    error: error || stockfishError,
    animation,
    orientation,
    soundOn,
    whiteMs,
    blackMs,
    clockRunning,
    clockActive,
    canInteract,
    canResign: Boolean(config) && !result,
    handleSquareClick,
    handleMove,
    handlePromotion,
    resign,
    toggleOrientation,
    toggleSound,
    clearError,
  };
}