import Link from "next/link";
import { Crown } from "lucide-react";

export function Footer() {
  return (
    <footer className="mt-16 border-t border-white/10">
      <div className="mx-auto flex w-full max-w-7xl flex-col gap-4 px-4 py-8 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
        <div className="flex items-center gap-2">
          <span className="grid h-7 w-7 place-items-center rounded-lg bg-white/5 text-emerald-400">
            <Crown className="h-4 w-4" />
          </span>
          <span>ChessMaster — o‘zbek tilida shaxmat o‘rganish platformasi.</span>
        </div>
        <div className="flex flex-wrap gap-x-5 gap-y-2">
          <Link href="/learn" className="hover:text-zinc-300">
            Qoidalar
          </Link>
          <Link href="/statistics" className="hover:text-zinc-300">
            Statistika
          </Link>
          <span>Ma’lumotlar brauzerda saqlanadi.</span>
        </div>
      </div>
    </footer>
  );
}