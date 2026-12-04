"use client";

import { useEffect, useRef, useState } from "react";
import type { Color } from "chess.js";
import { Bot, Check, Clock3, Crown, Play, UserRound, Users } from "lucide-react";
import type { Difficulty, TimeControl } from "@/types/chess";
import type { GameConfig } from "@/types/chess";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Input } from "@/components/ui/Input";
import { useUser } from "@/components/providers/UserProvider";
import { validateUsername } from "@/lib/storage/username";
import { BOT_SETTINGS } from "@/lib/chess/bot-engine";
import { cn } from "@/lib/utils";

const DIFFICULTIES: { id: Difficulty; title: string; description: string }[] = [
  { id: "easy", title: "Oson", description: "Yangi boshlovchilar uchun" },
  { id: "medium", title: "O‘rtacha", description: "Mashq qilish uchun" },
  { id: "hard", title: "Qiyin", description: "Haqiqiy sinov" },
];

const TIMES: TimeControl[] = [1, 3, 5, 10];

export function GameSetup({
  mode,
  onStart,
}: {
  mode: "bot" | "local";
  onStart: (config: GameConfig) => void;
}) {
  const { username, hydrated, save } = useUser();
  const [name, setName] = useState("");
  const [secondName, setSecondName] = useState("");
  const [color, setColor] = useState<Color>("w");
  const [difficulty, setDifficulty] = useState<Difficulty>("medium");
  const [time, setTime] = useState<TimeControl>(5);
  const [error, setError] = useState("");

  const initialized = useRef(false);

  useEffect(() => {
    if (hydrated && !initialized.current) {
      initialized.current = true;
      if (username) setName((current) => current || username);
    }
  }, [hydrated, username]);

  const start = () => {
    setError("");

    if (mode === "bot") {
      const validation = validateUsername(name);
      if (!validation.ok) {
        setError(validation.error ?? "Username noto‘g‘ri.");
        return;
      }
      if (!save(validation.value)) {
        setError("Username brauzerda saqlanmadi.");
        return;
      }

      const botName = `Bot — ${BOT_SETTINGS[difficulty].label}`;
      onStart({
        mode: "bot",
        whiteName: color === "w" ? validation.value : botName,
        blackName: color === "b" ? validation.value : botName,
        playerColor: color,
        difficulty,
        timeControl: time,
      });
      return;
    }

    const first = validateUsername(name);
    const second = validateUsername(secondName);
    if (!first.ok) {
      setError(`1-o‘yinchi: ${first.error}`);
      return;
    }
    if (!second.ok) {
      setError(`2-o‘yinchi: ${second.error}`);
      return;
    }
    save(first.value);

    onStart({
      mode: "local",
      whiteName: first.value,
      blackName: second.value,
      playerColor: "w",
      difficulty: "medium",
      timeControl: time,
    });
  };

  return (
    <div className="mx-auto w-full max-w-5xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-8">
        <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
          {mode === "bot" ? <Bot className="h-3.5 w-3.5" /> : <Users className="h-3.5 w-3.5" />}
          {mode === "bot" ? "Stockfish dvigateli" : "Bitta qurilmada"}
        </div>
        <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
          {mode === "bot" ? "Bot bilan o‘ynash" : "Ikki kishilik o‘yin"}
        </h1>
        <p className="mt-2 max-w-2xl text-zinc-400">
          {mode === "bot"
            ? "Daraja, rang va vaqtni tanlang. Bot Stockfish dvigatelida ishlaydi va o‘yinning barcha qoidalari amal qiladi."
            : "Ikkala o‘yinchi username kiriting. Oq va qora figuralar bitta doskada navbat bilan harakat qiladi."}
        </p>
      </div>

      <div className="grid gap-5 lg:grid-cols-[1.15fr_0.85fr]">
        <Card className="p-5 sm:p-6">
          <div className="space-y-6">
            <div>
              <label className="mb-2 block text-sm font-medium text-zinc-300">
                {mode === "bot" ? "Sizning username’ingiz" : "1-o‘yinchi username’i"}
              </label>
              <div className="relative">
                <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                <Input
                  className="pl-10"
                  value={name}
                  maxLength={20}
                  placeholder="Username kiriting"
                  onChange={(event) => {
                    setName(event.target.value);
                    setError("");
                  }}
                />
              </div>
            </div>

            {mode === "local" ? (
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">
                  2-o‘yinchi username’i
                </label>
                <div className="relative">
                  <UserRound className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-zinc-500" />
                  <Input
                    className="pl-10"
                    value={secondName}
                    maxLength={20}
                    placeholder="Ikkinchi o‘yinchi"
                    onChange={(event) => {
                      setSecondName(event.target.value);
                      setError("");
                    }}
                  />
                </div>
              </div>
            ) : (
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">Rang tanlash</label>
                <div className="grid grid-cols-2 gap-3">
                  {(["w", "b"] as Color[]).map((option) => (
                    <button
                      key={option}
                      type="button"
                      onClick={() => setColor(option)}
                      className={cn(
                        "flex items-center gap-3 rounded-xl border p-3 text-left transition-all",
                        color === option
                          ? "border-emerald-400/60 bg-emerald-500/10"
                          : "border-white/10 bg-black/20 hover:bg-white/5",
                      )}
                    >
                      <span
                        className={cn(
                          "grid h-10 w-10 place-items-center rounded-lg",
                          option === "w"
                            ? "bg-zinc-100 text-zinc-900"
                            : "bg-zinc-900 text-zinc-100 ring-1 ring-white/20",
                        )}
                      >
                        <Crown className="h-5 w-5" />
                      </span>
                      <div>
                        <p className="font-semibold text-white">{option === "w" ? "Oq" : "Qora"}</p>
                        <p className="text-xs text-zinc-500">
                          {option === "w" ? "Birinchi yurish" : "Ikkinchi yurish"}
                        </p>
                      </div>
                      {color === option ? <Check className="ml-auto h-4 w-4 text-emerald-400" /> : null}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {mode === "bot" ? (
              <div>
                <label className="mb-2 block text-sm font-medium text-zinc-300">Bot darajasi</label>
                <div className="grid gap-2 sm:grid-cols-3">
                  {DIFFICULTIES.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      onClick={() => setDifficulty(item.id)}
                      className={cn(
                        "rounded-xl border p-3 text-left transition-all",
                        difficulty === item.id
                          ? "border-emerald-400/60 bg-emerald-500/10"
                          : "border-white/10 bg-black/20 hover:bg-white/5",
                      )}
                    >
                      <p className="font-semibold text-white">{item.title}</p>
                      <p className="mt-1 text-xs leading-relaxed text-zinc-500">{item.description}</p>
                    </button>
                  ))}
                </div>
              </div>
            ) : null}

            <div>
              <label className="mb-2 flex items-center gap-2 text-sm font-medium text-zinc-300">
                <Clock3 className="h-4 w-4 text-zinc-500" />
                O‘yin vaqti
              </label>
              <div className="grid grid-cols-4 gap-2">
                {TIMES.map((option) => (
                  <button
                    key={option}
                    type="button"
                    onClick={() => setTime(option)}
                    className={cn(
                      "rounded-xl border py-3 text-center transition-all",
                      time === option
                        ? "border-emerald-400/60 bg-emerald-500/10 text-emerald-300"
                        : "border-white/10 bg-black/20 text-zinc-400 hover:bg-white/5",
                    )}
                  >
                    <span className="block font-mono text-lg font-bold">{option}</span>
                    <span className="text-[10px] uppercase tracking-wider">daqiqa</span>
                  </button>
                ))}
              </div>
            </div>

            {error ? (
              <p className="rounded-xl border border-red-500/20 bg-red-500/10 px-3 py-2 text-sm text-red-300">
                {error}
              </p>
            ) : null}

            <Button size="lg" className="w-full" onClick={start}>
              <Play className="h-5 w-5" />
              O‘yinni boshlash
            </Button>
            <p className="text-center text-xs text-zinc-600">
              Username bo‘sh bo‘lsa o‘yin boshlanmaydi. Ma’lumotlar faqat brauzerda saqlanadi.
            </p>
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-zinc-500">
              Qanday ishlaydi?
            </h2>
            <ul className="space-y-3 text-sm text-zinc-400">
              <li className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-emerald-500/10 text-xs font-bold text-emerald-300">1</span>
                Username va sozlamalarni tanlang.
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-emerald-500/10 text-xs font-bold text-emerald-300">2</span>
                Figuralarni bosing yoki sudrab yuring.
              </li>
              <li className="flex gap-3">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-md bg-emerald-500/10 text-xs font-bold text-emerald-300">3</span>
                Vaqt, yurishlar tarixi va natija avtomatik yangilanadi.
              </li>
            </ul>
          </Card>
          <Card className="border-emerald-500/15 bg-emerald-500/[0.04] p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-emerald-500/15 text-emerald-300">
                <Bot className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">
                  {mode === "bot" ? "Stockfish 19" : "Mahalliy ikki o‘yinchi"}
                </p>
                <p className="mt-1 text-sm leading-relaxed text-zinc-400">
                  {mode === "bot"
                    ? "Bot Web Worker orqali alohida hisoblanadi. Interfeys qotib qolmaydi."
                    : "Bot ishlatilmaydi. Ikkala o‘yinchi bir xil doskada o‘ynaydi."}
                </p>
              </div>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}