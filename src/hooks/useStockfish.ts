"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import type { Difficulty } from "@/types/chess";
import { StockfishClient, parseBestMove } from "@/lib/chess/stockfish-client";

export function useStockfish() {
  const clientRef = useRef<StockfishClient | null>(null);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const getClient = useCallback(() => {
    if (!clientRef.current) clientRef.current = new StockfishClient();
    return clientRef.current;
  }, []);

  useEffect(() => {
    return () => {
      clientRef.current?.terminate();
      clientRef.current = null;
    };
  }, []);

  const requestMove = useCallback(
    async (fen: string, difficulty: Difficulty): Promise<string | null> => {
      setError("");
      setLoading(true);
      try {
        const uci = await getClient().requestMove(fen, difficulty);
        const parsed = parseBestMove(uci);
        if (!parsed) throw new Error("Stockfish noto‘g‘ri yurish qaytardi.");
        return uci;
      } catch (requestError) {
        const message =
          requestError instanceof Error ? requestError.message : "Stockfish xatosi yuz berdi.";
        setError(message);
        return null;
      } finally {
        setLoading(false);
      }
    },
    [getClient],
  );

  const clearError = useCallback(() => setError(""), []);

  return { requestMove, error, loading, clearError };
}