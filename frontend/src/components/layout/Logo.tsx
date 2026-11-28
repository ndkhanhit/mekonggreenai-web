import Link from "next/link";
import Image from "next/image";
import { cn } from "@/utils/cn";

export function Logo({
  className,
  inverted = false,
}: {
  className?: string;
  inverted?: boolean;
}) {
  return (
    <Link
      href="/"
      aria-label="Mekong Green AI (MEGATECH AI) Trang chủ"
      className={cn("group inline-flex items-center gap-2.5 rounded-full", className)}
    >
      <span className="relative flex size-9 sm:size-10 shrink-0 items-center justify-center transition-transform duration-500 group-hover:rotate-[6deg] group-hover:scale-105">
        <Image
          src="/images/logo-icon.png"
          alt="Biểu tượng Mekong Green AI"
          width={40}
          height={40}
          priority
          className="size-full object-contain"
        />
      </span>
      <span className="flex flex-col leading-none">
        <span
          className={cn(
            "text-base font-extrabold tracking-tight sm:text-lg",
            inverted ? "text-white" : "text-ink-900"
          )}
        >
          Mekong<span className="text-gradient">Green</span>
          <span
            className={cn(
              "ml-1 text-xs font-bold align-top",
              inverted ? "text-brand-300" : "text-brand-600"
            )}
          >
            AI
          </span>
        </span>
        <span
          className={cn(
            "text-[10px] font-bold tracking-widest uppercase",
            inverted ? "text-ink-400" : "text-ink-500"
          )}
        >
          MEGATECH AI
        </span>
      </span>
    </Link>
  );
}
