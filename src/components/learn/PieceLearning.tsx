"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Chess, type PieceSymbol, type Square } from "chess.js";
import { ArrowRight, BookOpen, Check, CircleHelp, RotateCcw, Sparkles, X } from "lucide-react";
import { PIECE_LESSONS, SPECIAL_RULES } from "@/data/pieces";
import { ChessBoard, type BoardAnimation } from "@/components/chess/ChessBoard";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { cn } from "@/lib/utils";

function createLessonFen(piece: PieceSymbol, square: Square): string {
  const chess = new Chess();
  chess.clear();
  chess.put({ type: "k", color: "b" }, "e8");

  if (piece === "k") {
    chess.put({ type: "k", color: "w" }, square);
  } else {
    chess.put({ type: "k", color: "w" }, "h1");
    chess.put({ type: piece, color: "w" }, square);
  }

  return chess.fen();
}

export function PieceLearning() {
  const [lessonId, setLessonId] = useState<PieceSymbol>("p");
  const lesson = PIECE_LESSONS.find((item) => item.id === lessonId) ?? PIECE_LESSONS[0];
  const initialFen = useMemo(
    () => createLessonFen(lesson.id, lesson.initialSquare),
    [lesson.id, lesson.initialSquare],
  );

  const [fen, setFen] = useState(initialFen);
  const [selected, setSelected] = useState<Square | null>(null);
  const [lastMove, setLastMove] = useState<{ from: Square; to: Square } | null>(null);
  const [animation, setAnimation] = useState<BoardAnimation | null>(null);
  const [answer, setAnswer] = useState<number | null>(null);
  const resetTimer = useRef<number | null>(null);

  useEffect(() => {
    if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    setFen(initialFen);
    setSelected(null);
    setLastMove(null);
    setAnimation(null);
    setAnswer(null);
  }, [initialFen, lessonId]);

  useEffect(() => {
    return () => {
      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
    };
  }, []);

  const legalTargets = useMemo(() => {
    if (!selected) return [];
    return new Chess(fen)
      .moves({ square: selected, verbose: true })
      .map((move) => move.to);
  }, [fen, selected]);

  const makeMove = (from: Square, to: Square) => {
    const chess = new Chess(fen);
    try {
      const move = chess.move({ from, to });
      setFen(chess.fen());
      setSelected(null);
      setLastMove({ from: move.from, to: move.to });
      setAnimation({
        id: `${Date.now()}`,
        from: move.from,
        to: move.to,
        color: move.color,
        piece: move.piece,
      });

      if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
      resetTimer.current = window.setTimeout(() => {
        setFen(initialFen);
        setLastMove(null);
        setAnimation(null);
        setSelected(null);
      }, 1000);
    } catch {
      setSelected(null);
    }
  };

  const handleSquareClick = (square: Square) => {
    const chess = new Chess(fen);
    if (selected) {
      if (square === selected) {
        setSelected(null);
        return;
      }
      const legal = chess
        .moves({ square: selected, verbose: true })
        .some((move) => move.to === square);
      if (legal) {
        makeMove(selected, square);
        return;
      }
    }

    const piece = chess.get(square);
    if (piece?.color === "w") {
      setSelected(square);
    } else {
      setSelected(null);
    }
  };

  const quizCorrect = answer === lesson.quiz.correctIndex;

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-8 max-w-3xl">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          <BookOpen className="h-3.5 w-3.5" />
          Interaktiv darslar
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
          Shaxmat figuralarini o‘rganing
        </h1>
        <p className="mt-3 text-zinc-400">
          Figura tanlang, doskada yurishlarni bosib ko‘ring va qisqa mashqni bajaring. Har bir
          darsda o‘zbekcha va inglizcha nom, yurish, olish usuli va maxsus qoidalar berilgan.
        </p>
      </div>

      <div className="mb-6 grid grid-cols-3 gap-2 sm:grid-cols-6">
        {PIECE_LESSONS.map((item) => (
          <button
            key={item.id}
            type="button"
            aria-label={item.nameUz}
            onClick={() => setLessonId(item.id)}
            className={cn(
              "group flex flex-col items-center gap-2 rounded-2xl border p-3 transition-all",
              lessonId === item.id
                ? "border-emerald-400/60 bg-emerald-500/10"
                : "border-white/10 bg-[#111713]/80 hover:border-white/20 hover:bg-white/5",
            )}
          >
            <span className="grid h-12 w-12 place-items-center rounded-xl bg-black/25">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={`/pieces/w${item.id}.svg`}
                alt={item.nameUz}
                className="h-10 w-10 transition-transform group-hover:scale-110"
              />
            </span>
            <span className="text-xs font-medium text-zinc-300">{item.nameUz}</span>
            <span className="text-[10px] uppercase tracking-wider text-zinc-600">{item.nameEn}</span>
          </button>
        ))}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,1fr)_400px]">
        <Card className="p-4 sm:p-5">
          <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white">{lesson.nameUz}</h2>
                <Badge tone="green">{lesson.nameEn}</Badge>
              </div>
              <p className="mt-1 text-sm text-zinc-500">{lesson.tagline}</p>
            </div>
            <Button
              variant="ghost"
              size="sm"
              onClick={() => {
                if (resetTimer.current !== null) window.clearTimeout(resetTimer.current);
                setFen(initialFen);
                setSelected(null);
                setLastMove(null);
                setAnimation(null);
              }}
            >
              <RotateCcw className="h-4 w-4" />
              Boshlang‘ich holat
            </Button>
          </div>

          <div className="mx-auto w-full max-w-[620px]">
            <ChessBoard
              fen={fen}
              orientation="w"
              selected={selected}
              legalTargets={legalTargets}
              lastMove={lastMove}
              checkSquare={null}
              animation={animation}
              onSquareClick={handleSquareClick}
              onMove={makeMove}
            />
          </div>
          <p className="mt-3 text-center text-xs text-zinc-500">
            Figurni bosing va yashil belgilangan katakni tanlang. Yurish animatsiyadan keyin doska
            qayta tiklanadi.
          </p>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <h3 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
              {lesson.nameUz} haqida
            </h3>
            <p className="text-sm leading-relaxed text-zinc-300">{lesson.description}</p>
            <div className="mt-4 space-y-3">
              <div className="rounded-xl bg-black/20 p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Yurishi</p>
                <p className="mt-1 text-sm text-zinc-300">{lesson.movement}</p>
              </div>
              <div className="rounded-xl bg-black/20 p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Olish</p>
                <p className="mt-1 text-sm text-zinc-300">{lesson.capture}</p>
              </div>
              <div className="rounded-xl bg-black/20 p-3">
                <p className="text-xs font-semibold uppercase tracking-wider text-emerald-400">Maxsus qoida</p>
                <p className="mt-1 text-sm text-zinc-300">{lesson.special}</p>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="mb-3 flex items-center gap-2">
              <span className="grid h-8 w-8 place-items-center rounded-lg bg-amber-500/15 text-amber-300">
                <CircleHelp className="h-4 w-4" />
              </span>
              <h3 className="font-semibold text-white">Amaliy mashq</h3>
            </div>
            <p className="text-sm text-zinc-300">{lesson.quiz.question}</p>
            <div className="mt-3 grid gap-2">
              {lesson.quiz.answers.map((option, index) => {
                const isPicked = answer === index;
                const isCorrect = index === lesson.quiz.correctIndex;
                const showCorrect = answer !== null && isCorrect;
                const showWrong = isPicked && !isCorrect;
                return (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setAnswer(index)}
                    className={cn(
                      "flex items-center justify-between gap-2 rounded-xl border px-3 py-2.5 text-left text-sm transition-all",
                      showCorrect
                        ? "border-emerald-400/50 bg-emerald-500/10 text-emerald-200"
                        : showWrong
                          ? "border-red-400/50 bg-red-500/10 text-red-200"
                          : "border-white/10 bg-black/20 text-zinc-300 hover:bg-white/5",
                    )}
                  >
                    <span>{option}</span>
                    {showCorrect ? <Check className="h-4 w-4" /> : null}
                    {showWrong ? <X className="h-4 w-4" /> : null}
                  </button>
                );
              })}
            </div>
            {answer !== null ? (
              <div
                className={cn(
                  "mt-3 rounded-xl border p-3 text-sm",
                  quizCorrect
                    ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-200"
                    : "border-amber-500/20 bg-amber-500/10 text-amber-200",
                )}
              >
                <p className="font-semibold">{quizCorrect ? "To‘g‘ri!" : "Ushbu safar emas."}</p>
                <p className="mt-1 text-zinc-300">{lesson.quiz.explanation}</p>
              </div>
            ) : null}
          </Card>
        </div>
      </div>

      <section className="mt-10">
        <div className="mb-4 flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-emerald-400" />
          <h2 className="text-2xl font-bold text-white">Maxsus qoidalar</h2>
        </div>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {SPECIAL_RULES.map((rule) => (
            <Card key={rule.title} className="p-4">
              <h3 className="font-semibold text-white">{rule.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{rule.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <div className="mt-8 flex flex-col items-start justify-between gap-4 rounded-2xl border border-emerald-500/20 bg-emerald-500/[0.05] p-5 sm:flex-row sm:items-center">
        <div>
          <p className="font-semibold text-white">Tayyormisiz?</p>
          <p className="mt-1 text-sm text-zinc-400">Bilimingizni botga qarshi o‘yinda sinab ko‘ring.</p>
        </div>
        <Button href="/play">
          Bot bilan o‘ynash
          <ArrowRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}