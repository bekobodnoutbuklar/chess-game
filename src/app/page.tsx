"use client";

import Link from "next/link";
import {
  ArrowRight,
  Bot,
  BookOpen,
  ChartNoAxesColumn,
  Clock3,
  Crown,
  Gamepad2,
  GraduationCap,
  ShieldCheck,
  Sparkles,
  Users,
} from "lucide-react";
import { ChessBoard } from "@/components/chess/ChessBoard";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { PIECE_LESSONS } from "@/data/pieces";

const features = [
  {
    icon: Bot,
    title: "Uch darajali bot",
    text: "Stockfish 19 dvigateli Easy, Medium va Hard darajalarida haqiqiy shaxmat o‘ynaydi.",
  },
  {
    icon: Users,
    title: "Ikki kishilik o‘yin",
    text: "Bitta telefon yoki kompyuterda ikki o‘yinchi navbat bilan o‘ynaydi. Internet talab qilinmaydi.",
  },
  {
    icon: GraduationCap,
    title: "Interaktiv darslar",
    text: "Har bir figura uchun alohida doska, yurish animatsiyasi va qisqa amaliy mashq.",
  },
  {
    icon: ChartNoAxesColumn,
    title: "Shaxsiy statistika",
    text: "G‘alaba, mag‘lubiyat, durang va darajalar bo‘yicha natijalar brauzerda saqlanadi.",
  },
];

const steps = [
  { title: "Username kiriting", text: "3–20 belgi. Akkaunt yaratish shart emas." },
  { title: "Rejim tanlang", text: "Bot bilan yoki ikki kishilik mahalliy o‘yin." },
  { title: "O‘ynang va o‘rganing", text: "Vaqt, yurishlar tarixi va natija avtomatik yangilanadi." },
];

export default function Home() {
  return (
    <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <section className="grid items-center gap-10 py-12 lg:grid-cols-[1.05fr_0.95fr] lg:py-20">
        <div className="animate-slide-up">
          <div className="mb-5 flex flex-wrap gap-2">
            <Badge tone="green">
              <Sparkles className="mr-1 h-3 w-3" />
              O‘zbek tilida
            </Badge>
            <Badge>
              <ShieldCheck className="mr-1 h-3 w-3" />
              Akkauntsiz
            </Badge>
            <Badge>
              <Clock3 className="mr-1 h-3 w-3" />
              1–10 daqiqa
            </Badge>
          </div>
          <h1 className="max-w-2xl text-4xl font-extrabold leading-[1.05] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Shaxmatni <span className="text-emerald-400">o‘rganing</span> va mahoratingizni oshiring.
          </h1>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-zinc-400 sm:text-lg">
            ChessMaster — qoidalarni interaktiv o‘rganish, uch darajali bot bilan mashq qilish va
            ikki kishilik mahalliy o‘yin uchun zamonaviy platforma.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button size="lg" href="/play" className="sm:min-w-44">
              <Bot className="h-5 w-5" />
              Bot bilan o‘ynash
            </Button>
            <Button variant="secondary" size="lg" href="/learn" className="sm:min-w-44">
              <BookOpen className="h-5 w-5" />
              Figuralarni o‘rganish
            </Button>
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-zinc-500">
            <span className="flex items-center gap-2">
              <Crown className="h-4 w-4 text-emerald-400" />
              6 ta figura darsi
            </span>
            <span className="flex items-center gap-2">
              <Gamepad2 className="h-4 w-4 text-emerald-400" />
              Mahalliy ikki o‘yinchi
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-emerald-400" />
              Bepul, server talab qilmaydi
            </span>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-[560px]">
          <div className="absolute -inset-6 rounded-[2rem] bg-emerald-500/5 blur-2xl" />
          <div className="relative rotate-1 rounded-[1.7rem] border border-white/10 bg-[#111713]/80 p-3 shadow-2xl">
            <ChessBoard
              fen="rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1"
              orientation="w"
              selected={null}
              legalTargets={[]}
              lastMove={null}
              checkSquare={null}
              disabled
              onSquareClick={() => undefined}
              onMove={() => undefined}
            />
            <div className="mt-3 flex items-center justify-between px-2 pb-1">
              <div className="flex items-center gap-2">
                <span className="h-2.5 w-2.5 rounded-full bg-emerald-400" />
                <span className="text-xs text-zinc-400">Stockfish 19 · Web Worker</span>
              </div>
              <span className="font-mono text-xs text-zinc-500">ChessMaster</span>
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-4 py-8 sm:grid-cols-2 lg:grid-cols-4">
        {features.map((feature) => (
          <Card key={feature.title} className="p-5 transition-transform duration-200 hover:-translate-y-0.5">
            <span className="mb-4 grid h-10 w-10 place-items-center rounded-xl bg-emerald-500/10 text-emerald-300">
              <feature.icon className="h-5 w-5" />
            </span>
            <h2 className="font-semibold text-white">{feature.title}</h2>
            <p className="mt-2 text-sm leading-relaxed text-zinc-400">{feature.text}</p>
          </Card>
        ))}
      </section>

      <section className="grid gap-6 py-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-center">
        <div>
          <p className="mb-3 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Figuralar bilan tanishing
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Har bir figura — alohida imkoniyat.
          </h2>
          <p className="mt-3 max-w-lg text-zinc-400">
            Darslarda figurangizni tanlang, mumkin bo‘lgan yurishlarni ko‘ring va amaliy mashqni
            bajaring. Rokirovka, en passant va piyodani aylantirish ham tushuntirilgan.
          </p>
          <Button variant="outline" href="/learn" className="mt-6">
            Barcha darslar
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
        <div className="grid grid-cols-3 gap-3 sm:grid-cols-6">
          {PIECE_LESSONS.map((lesson) => (
            <Link
              key={lesson.id}
              href="/learn"
              className="group flex flex-col items-center gap-2 rounded-2xl border border-white/10 bg-[#111713]/80 p-3 text-center transition-all hover:-translate-y-1 hover:border-emerald-400/30 hover:bg-emerald-500/5"
            >
              <span className="grid h-14 w-14 place-items-center rounded-xl bg-black/25">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={`/pieces/w${lesson.id}.svg`}
                  alt={lesson.nameUz}
                  className="h-11 w-11 transition-transform group-hover:scale-110"
                />
              </span>
              <span className="text-xs font-medium text-zinc-300">{lesson.nameUz}</span>
            </Link>
          ))}
        </div>
      </section>

      <section className="py-10">
        <div className="mb-6 text-center">
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-emerald-400">
            Boshlash uchun uch qadam
          </p>
          <h2 className="text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Ro‘yxatdan o‘tish yo‘q. Darhol o‘ynang.
          </h2>
        </div>
        <div className="grid gap-4 md:grid-cols-3">
          {steps.map((step, index) => (
            <Card key={step.title} className="p-5">
              <span className="mb-4 grid h-9 w-9 place-items-center rounded-xl bg-emerald-500 text-sm font-bold text-emerald-950">
                {index + 1}
              </span>
              <h3 className="font-semibold text-white">{step.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-zinc-400">{step.text}</p>
            </Card>
          ))}
        </div>
      </section>

      <section className="mb-14 overflow-hidden rounded-3xl border border-emerald-500/20 bg-gradient-to-br from-emerald-500/[0.12] via-[#111713] to-[#111713] p-6 sm:p-10">
        <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-2xl font-bold text-white sm:text-3xl">Bugun birinchi yurishingizni qiling.</h2>
            <p className="mt-2 max-w-xl text-zinc-400">
              Bot darajasini tanlang yoki do‘stingiz bilan bir doskada o‘ynang. Natijalar avtomatik
              saqlanadi.
            </p>
          </div>
          <div className="flex flex-col gap-2 sm:flex-row">
            <Button href="/play">
              O‘ynash
              <ArrowRight className="h-4 w-4" />
            </Button>
            <Button variant="secondary" href="/local-game">
              Ikki kishilik
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}