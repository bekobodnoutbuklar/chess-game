"use client";

import { useEffect, useState } from "react";
import {
  BarChart3,
  Bot,
  ChartNoAxesColumn,
  Handshake,
  RotateCcw,
  Swords,
  Target,
  Trash2,
  Trophy,
  Users,
} from "lucide-react";
import type { ChessStats, Difficulty } from "@/types/chess";
import { Card } from "@/components/ui/Card";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { Modal } from "@/components/ui/Modal";
import { readJson, writeJson } from "@/lib/storage/local-storage";
import { STATS_KEY, createEmptyStats } from "@/lib/storage/statistics";
import { cn } from "@/lib/utils";

const DIFFICULTY_LABELS: Record<Difficulty, string> = {
  easy: "Oson",
  medium: "O‘rtacha",
  hard: "Qiyin",
};

function StatCard({
  icon: Icon,
  label,
  value,
  tone = "neutral",
}: {
  icon: typeof Trophy;
  label: string;
  value: number;
  tone?: "neutral" | "green" | "red" | "amber";
}) {
  const tones = {
    neutral: "bg-white/5 text-zinc-300",
    green: "bg-emerald-500/10 text-emerald-300",
    red: "bg-red-500/10 text-red-300",
    amber: "bg-amber-500/10 text-amber-300",
  };
  return (
    <Card className="p-4">
      <div className="flex items-center justify-between gap-3">
        <span className={cn("grid h-9 w-9 place-items-center rounded-xl", tones[tone])}>
          <Icon className="h-4.5 w-4.5" />
        </span>
        <span className="font-mono text-2xl font-bold text-white">{value}</span>
      </div>
      <p className="mt-3 text-sm text-zinc-500">{label}</p>
    </Card>
  );
}

export function StatisticsView() {
  const [stats, setStats] = useState<ChessStats>(() => createEmptyStats());
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    setStats(readJson(STATS_KEY, createEmptyStats()));
  }, []);

  const botTotal = stats.wins + stats.losses + stats.draws;
  const winRate = botTotal > 0 ? Math.round((stats.wins / botTotal) * 100) : 0;

  const reset = () => {
    const empty = createEmptyStats();
    setStats(empty);
    writeJson(STATS_KEY, empty);
    setConfirmReset(false);
  };

  return (
    <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:py-12">
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300">
            <ChartNoAxesColumn className="h-3.5 w-3.5" />
            Brauzer statistikasi
          </div>
          <h1 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">O‘yin statistikasi</h1>
          <p className="mt-2 max-w-2xl text-zinc-400">
            Natijalar faqat o‘yin tugaganida yangilanadi. Ma’lumotlar shu brauzerda saqlanadi.
          </p>
        </div>
        <Button variant="secondary" onClick={() => setConfirmReset(true)}>
          <RotateCcw className="h-4 w-4" />
          Tozalash
        </Button>
      </div>

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        <StatCard icon={Swords} label="Jami o‘yinlar" value={stats.totalGames} />
        <StatCard icon={Trophy} label="G‘alabalar" value={stats.wins} tone="green" />
        <StatCard icon={Target} label="Mag‘lubiyatlar" value={stats.losses} tone="red" />
        <StatCard icon={Handshake} label="Duranglar" value={stats.draws} tone="amber" />
      </div>

      <div className="mt-4 grid gap-4 lg:grid-cols-[1.1fr_0.9fr]">
        <Card className="p-5">
          <div className="mb-4 flex items-center justify-between gap-3">
            <div>
              <h2 className="font-semibold text-white">Botga qarshi natijalar</h2>
              <p className="mt-1 text-sm text-zinc-500">Darajalar bo‘yicha g‘alaba / mag‘lubiyat / durang</p>
            </div>
            <Badge tone="green">{winRate}% g‘alaba</Badge>
          </div>
          <div className="space-y-3">
            {(["easy", "medium", "hard"] as Difficulty[]).map((difficulty) => {
              const item = stats.difficulty[difficulty];
              const total = item.wins + item.losses + item.draws;
              const rate = total > 0 ? Math.round((item.wins / total) * 100) : 0;
              return (
                <div key={difficulty} className="rounded-xl border border-white/10 bg-black/20 p-3">
                  <div className="flex items-center justify-between gap-3">
                    <div className="flex items-center gap-2">
                      <Bot className="h-4 w-4 text-emerald-400" />
                      <span className="font-medium text-zinc-200">{DIFFICULTY_LABELS[difficulty]}</span>
                    </div>
                    <span className="font-mono text-xs text-zinc-500">{total} o‘yin</span>
                  </div>
                  <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/5">
                    <div
                      className="h-full rounded-full bg-emerald-500"
                      style={{ width: `${rate}%` }}
                    />
                  </div>
                  <div className="mt-2 flex justify-between text-xs text-zinc-500">
                    <span>{item.wins} g‘alaba</span>
                    <span>{item.losses} mag‘lubiyat</span>
                    <span>{item.draws} durang</span>
                  </div>
                </div>
              );
            })}
          </div>
        </Card>

        <div className="space-y-4">
          <Card className="p-5">
            <h2 className="mb-3 font-semibold text-white">Rejimlar</h2>
            <div className="space-y-2">
              <div className="flex items-center justify-between rounded-xl bg-black/20 p-3">
                <span className="flex items-center gap-2 text-sm text-zinc-300">
                  <Bot className="h-4 w-4 text-emerald-400" />
                  Bot bilan
                </span>
                <span className="font-mono text-lg font-bold text-white">{stats.botGames}</span>
              </div>
              <div className="flex items-center justify-between rounded-xl bg-black/20 p-3">
                <span className="flex items-center gap-2 text-sm text-zinc-300">
                  <Users className="h-4 w-4 text-emerald-400" />
                  Ikki kishilik
                </span>
                <span className="font-mono text-lg font-bold text-white">{stats.localGames}</span>
              </div>
            </div>
          </Card>

          <Card className="p-5">
            <div className="flex items-start gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-emerald-500/10 text-emerald-300">
                <BarChart3 className="h-5 w-5" />
              </span>
              <div>
                <p className="font-semibold text-white">Umumiy g‘alaba darajasi</p>
                <p className="mt-1 text-sm text-zinc-400">
                  {botTotal > 0
                    ? `Botga qarshi ${botTotal} o‘yinning ${stats.wins} tasida g‘alaba qozonilgan.`
                    : "Statistika uchun avval bot bilan o‘yin yakunlang."}
                </p>
              </div>
            </div>
          </Card>

          {stats.totalGames === 0 ? (
            <Card className="border-emerald-500/15 bg-emerald-500/[0.04] p-5">
              <p className="text-sm leading-relaxed text-zinc-400">
                Hali o‘yinlar yo‘q. Bot bilan o‘ynashni boshlang yoki do‘stingiz bilan ikki kishilik
                o‘yinda qatnashing.
              </p>
              <div className="mt-4 flex flex-col gap-2 sm:flex-row">
                <Button href="/play" size="sm">
                  Bot bilan
                </Button>
                <Button href="/local-game" variant="secondary" size="sm">
                  Ikki kishilik
                </Button>
              </div>
            </Card>
          ) : null}
        </div>
      </div>

      <Modal
        open={confirmReset}
        title="Statistikani tozalash"
        onClose={() => setConfirmReset(false)}
        footer={
          <>
            <Button variant="ghost" onClick={() => setConfirmReset(false)}>
              Bekor qilish
            </Button>
            <Button variant="danger" onClick={reset}>
              <Trash2 className="h-4 w-4" />
              Tozalash
            </Button>
          </>
        }
      >
        <p className="text-zinc-400">
          Barcha o‘yin natijalari va darajalar statistikasi o‘chiriladi. Bu amalni ortga
          qaytarib bo‘lmaydi.
        </p>
      </Modal>
    </div>
  );
}