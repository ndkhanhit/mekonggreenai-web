import Link from "next/link";
import { Sprout } from "lucide-react";
import { cn } from "@/utils/cn";

export function Logo({ className, inverted = false }: { className?: string; inverted?: boolean }) {
  return (
    <Link
      href="/"
      aria-label="Mekong Green AI — Trang chủ"
      className={cn("group inline-flex items-center gap-2.5 rounded-full", className)}
    >
      <span className="relative grid size-9 place-items-center rounded-xl bg-gradient-to-br from-brand-500 to-teal-600 text-white shadow-glow transition-transform duration-500 group-hover:rotate-[8deg] group-hover:scale-105">
        <Sprout className="size-5" aria-hidden="true" />
      </span>
      <span className="flex flex-col leading-none">
        <span className={cn("text-base font-extrabold tracking-tight sm:text-lg", inverted ? "text-white" : "text-ink-900")}>
          Mekong<span className="text-gradient">Green</span>
          <span className={cn("ml-1 text-xs font-bold align-top", inverted ? "text-brand-300" : "text-brand-600")}>
            AI
          </span>
        </span>
        <span className={cn("text-[10px] font-bold tracking-widest uppercase", inverted ? "text-ink-400" : "text-ink-500")}>
          MEGATECH AI
        </span>
      </span>
    </Link>
  );
}
