"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Crown, Menu, UserRound, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { UsernameDialog } from "@/components/layout/UsernameDialog";
import { useUser } from "@/components/providers/UserProvider";
import { cn } from "@/lib/utils";

const links = [
  { href: "/", label: "Bosh sahifa" },
  { href: "/play", label: "Bot bilan" },
  { href: "/local-game", label: "Ikki kishilik" },
  { href: "/learn", label: "Figuralar" },
  { href: "/statistics", label: "Statistika" },
];

export function Header() {
  const pathname = usePathname();
  const { username, hydrated } = useUser();
  const [menuOpen, setMenuOpen] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  return (
    <>
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#0b0f0d]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 w-full max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <span className="grid h-9 w-9 place-items-center rounded-xl bg-emerald-500 text-emerald-950 shadow-[0_8px_30px_rgba(16,185,129,0.25)]">
              <Crown className="h-5 w-5" strokeWidth={2.4} />
            </span>
            <span className="text-lg font-bold tracking-tight">
              Chess<span className="text-emerald-400">Master</span>
            </span>
          </Link>

          <nav className="hidden items-center gap-1 lg:flex">
            {links.map((link) => {
              const active = pathname === link.href;
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={cn(
                    "rounded-lg px-3 py-2 text-sm font-medium transition-colors",
                    active
                      ? "bg-white/10 text-white"
                      : "text-zinc-400 hover:bg-white/5 hover:text-white",
                  )}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="flex items-center gap-2">
            <Button
              variant="secondary"
              size="sm"
              className="hidden sm:inline-flex"
              onClick={() => setDialogOpen(true)}
            >
              <UserRound className="h-4 w-4" />
              {hydrated && username ? username : "Username"}
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden"
              onClick={() => setMenuOpen((open) => !open)}
              aria-label={menuOpen ? "Menyuni yopish" : "Menyuni ochish"}
            >
              {menuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </Button>
          </div>
        </div>

        {menuOpen ? (
          <div className="border-t border-white/10 bg-[#0b0f0d] px-4 py-3 lg:hidden">
            <nav className="grid gap-1">
              {links.map((link) => {
                const active = pathname === link.href;
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={cn(
                      "rounded-lg px-3 py-2.5 text-sm font-medium",
                      active ? "bg-white/10 text-white" : "text-zinc-400",
                    )}
                  >
                    {link.label}
                  </Link>
                );
              })}
              <Button
                variant="secondary"
                className="mt-2 justify-start"
                onClick={() => {
                  setMenuOpen(false);
                  setDialogOpen(true);
                }}
              >
                <UserRound className="h-4 w-4" />
                {hydrated && username ? username : "Username kiriting"}
              </Button>
            </nav>
          </div>
        ) : null}
      </header>
      <UsernameDialog open={dialogOpen} onClose={() => setDialogOpen(false)} />
    </>
  );
}