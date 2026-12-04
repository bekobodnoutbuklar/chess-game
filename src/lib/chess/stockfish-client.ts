import type { Difficulty } from "@/types/chess";
import { getBotSettings } from "@/lib/chess/bot-engine";
import { parseUciMove } from "@/lib/chess/chess-rules";

type PendingRequest = {
  resolve: (move: string) => void;
  reject: (error: Error) => void;
  timer: number | null;
};

type LineWaiter = {
  line: string;
  resolve: () => void;
  reject: (error: Error) => void;
  timer: number | null;
};

export class StockfishClient {
  private worker: Worker | null = null;
  private readyPromise: Promise<void> | null = null;
  private pending: PendingRequest | null = null;
  private lineWaiters: LineWaiter[] = [];

  private ensureWorker(): Worker {
    if (this.worker) return this.worker;

    const worker = new Worker("/engine/stockfish-19-lite-single.js");
    worker.onmessage = (event: MessageEvent<string>) => this.handleMessage(String(event.data));
    worker.onerror = () => {
      this.failPending(new Error("Stockfish ishchi jarayoni xato verdi."));
      this.failLineWaiters(new Error("Stockfish ishchi jarayoni xato verdi."));
    };
    this.worker = worker;
    return worker;
  }

  private handleMessage(line: string): void {
    const readyWaiter = this.lineWaiters.find((waiter) => waiter.line === line);
    if (readyWaiter) {
      this.lineWaiters = this.lineWaiters.filter((waiter) => waiter !== readyWaiter);
      if (readyWaiter.timer !== null) window.clearTimeout(readyWaiter.timer);
      readyWaiter.resolve();
    }

    if (line.startsWith("bestmove")) {
      const move = line.split(/\s+/)[1];
      if (!move || move === "(none)") {
        this.failPending(new Error("Stockfish yurish topa olmadi."));
        return;
      }
      this.resolvePending(move);
    }
  }

  private resolvePending(move: string): void {
    if (!this.pending) return;
    const pending = this.pending;
    this.pending = null;
    if (pending.timer !== null) window.clearTimeout(pending.timer);
    pending.resolve(move);
  }

  private failPending(error: Error): void {
    if (!this.pending) return;
    const pending = this.pending;
    this.pending = null;
    if (pending.timer !== null) window.clearTimeout(pending.timer);
    pending.reject(error);
  }

  private failLineWaiters(error: Error): void {
    const waiters = this.lineWaiters;
    this.lineWaiters = [];
    for (const waiter of waiters) {
      if (waiter.timer !== null) window.clearTimeout(waiter.timer);
      waiter.reject(error);
    }
  }

  private send(command: string): void {
    this.ensureWorker().postMessage(command);
  }

  private waitForLine(line: string, timeoutMs: number): Promise<void> {
    return new Promise<void>((resolve, reject) => {
      const timer = window.setTimeout(() => {
        this.lineWaiters = this.lineWaiters.filter((waiter) => waiter.line !== line);
        reject(new Error(`Stockfish ${line} javobini bermadi.`));
      }, timeoutMs);

      this.lineWaiters.push({ line, resolve, reject, timer });
    });
  }

  private async sendIsReady(): Promise<void> {
    const ready = this.waitForLine("readyok", 8000);
    this.send("isready");
    await ready;
  }

  private async initialize(): Promise<void> {
    const uciReady = this.waitForLine("uciok", 12000);
    this.send("uci");
    await uciReady;
    await this.sendIsReady();
  }

  async init(): Promise<void> {
    if (this.readyPromise) return this.readyPromise;

    this.readyPromise = this.initialize().catch((error: unknown) => {
      this.readyPromise = null;
      throw error;
    });

    return this.readyPromise;
  }

  async requestMove(fen: string, difficulty: Difficulty): Promise<string> {
    await this.init();

    if (this.pending) {
      throw new Error("Stockfish band. Keyingi yurishni kuting.");
    }

    const settings = getBotSettings(difficulty);
    this.send(`setoption name Skill Level value ${settings.skill}`);
    await this.sendIsReady();
    this.send(`position fen ${fen}`);
    this.send(`go movetime ${settings.moveTimeMs}`);

    return new Promise<string>((resolve, reject) => {
      const timer = window.setTimeout(() => {
        this.failPending(new Error("Stockfish javob bermadi. Qonuniy yurish tanlanadi."));
      }, Math.max(6000, settings.moveTimeMs + 4000));

      this.pending = { resolve, reject, timer };
    });
  }

  terminate(): void {
    this.failPending(new Error("Stockfish to‘xtatildi."));
    this.failLineWaiters(new Error("Stockfish to‘xtatildi."));
    this.worker?.terminate();
    this.worker = null;
    this.readyPromise = null;
  }
}

export function parseBestMove(move: string) {
  return parseUciMove(move);
}