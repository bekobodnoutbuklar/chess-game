import type { ButtonHTMLAttributes, ReactNode } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "danger" | "outline";
type Size = "sm" | "md" | "lg";

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: Variant;
  size?: Size;
  href?: string;
  children: ReactNode;
}

const variants: Record<Variant, string> = {
  primary:
    "bg-emerald-500 text-emerald-950 hover:bg-emerald-400 active:bg-emerald-600 shadow-[0_8px_30px_rgba(16,185,129,0.18)]",
  secondary:
    "bg-white/10 text-white hover:bg-white/15 active:bg-white/20 border border-white/10",
  ghost: "text-zinc-300 hover:bg-white/10 hover:text-white",
  danger: "bg-red-500/15 text-red-300 hover:bg-red-500/25 border border-red-500/20",
  outline:
    "border border-emerald-500/40 text-emerald-300 hover:bg-emerald-500/10 hover:border-emerald-400",
};

const sizes: Record<Size, string> = {
  sm: "h-9 px-3 text-sm",
  md: "h-11 px-5 text-sm",
  lg: "h-13 px-7 text-base",
};

export function Button({
  variant = "primary",
  size = "md",
  className,
  href,
  children,
  ...props
}: ButtonProps) {
  const classes = cn(
    "inline-flex select-none items-center justify-center gap-2 rounded-xl font-semibold transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-emerald-400/70 focus-visible:ring-offset-2 focus-visible:ring-offset-[#0b0f0d] disabled:pointer-events-none disabled:opacity-40",
    variants[variant],
    sizes[size],
    className,
  );

  if (href) {
    return (
      <Link href={href} className={classes}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}