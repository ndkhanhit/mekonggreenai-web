import React from "react";
import Link from "next/link";
import type { IService } from "@/types/service.types";
import {
  Globe,
  Smartphone,
  BrainCircuit,
  Cloud,
  Palette,
  ShieldCheck,
  Code2,
  Settings,
  TrendingUp,
  Lightbulb,
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";
import { ArrowUpRight } from "lucide-react";

const ICON_MAP: Record<string, LucideIcon> = {
  globe: Globe,
  smartphone: Smartphone,
  brain: BrainCircuit,
  cloud: Cloud,
  palette: Palette,
  shield: ShieldCheck,
  settings: Settings,
  "trending-up": TrendingUp,
  lightbulb: Lightbulb,
};

interface ServiceCardProps {
  service: IService;
  index?: number;
  className?: string;
}

export function ServiceCard({ service, index = 0, className }: ServiceCardProps) {
  const IconComponent = ICON_MAP[service.icon.toLowerCase()] ?? Code2;

  return (
    <article
      tabIndex={0}
      aria-label={`Dịch vụ: ${service.title}`}
      className={cn(
        "group relative flex items-start gap-4 overflow-hidden py-6 transition-colors duration-300 hover:bg-white/70 focus:outline-none focus-visible:bg-white/70 focus-visible:ring-2 focus-visible:ring-brand-500 sm:gap-6 sm:py-7",
        className
      )}
    >
      <span className="mt-1 w-9 shrink-0 text-xs font-semibold text-brand-700 sm:w-12 sm:text-sm">
        {String(index + 1).padStart(2, "0")}/
      </span>

      <div className="grid size-10 shrink-0 place-items-center rounded-full bg-brand-100 text-brand-800 transition-all duration-300 group-hover:bg-brand-700 group-hover:text-white sm:size-12">
        <IconComponent className="size-5 sm:size-6" aria-hidden="true" />
      </div>

      <div className="min-w-0 flex-1">
        <h3 className="text-base font-bold leading-snug text-ink-900 transition-colors group-hover:text-brand-800 sm:text-lg">
          {service.title}
        </h3>

        <p className="mt-2 max-w-2xl text-xs leading-relaxed text-ink-500 sm:text-sm">
          {service.description}
        </p>
      </div>

      <Link
        href="/contact"
        aria-label={`Trao đổi về dịch vụ: ${service.title}`}
        className="mt-1 grid size-9 shrink-0 place-items-center rounded-full text-brand-800 transition-all duration-300 group-hover:translate-x-1 group-hover:bg-brand-100 sm:size-10"
      >
        <ArrowUpRight className="size-4 sm:size-5" aria-hidden="true" />
      </Link>
    </article>
  );
}
