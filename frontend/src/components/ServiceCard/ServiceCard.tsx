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
  type LucideIcon,
} from "lucide-react";
import { cn } from "@/utils/cn";

const ICON_MAP: Record<string, LucideIcon> = {
  globe: Globe,
  smartphone: Smartphone,
  brain: BrainCircuit,
  cloud: Cloud,
  palette: Palette,
  shield: ShieldCheck,
};

interface ServiceCardProps {
  service: IService;
  className?: string;
}

export function ServiceCard({ service, className }: ServiceCardProps) {
  const IconComponent = ICON_MAP[service.icon.toLowerCase()] ?? Code2;

  return (
    <article
      tabIndex={0}
      aria-label={`Dịch vụ: ${service.title}`}
      className={cn(
        "group relative flex flex-col justify-between overflow-hidden rounded-2xl border border-gray-100 bg-white/50 p-6 shadow-sm backdrop-blur-md transition-all duration-300 hover:-translate-y-2 hover:border-brand-200/60 hover:bg-white/80 hover:shadow-xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
        className
      )}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 size-36 rounded-full bg-brand-400/10 blur-2xl transition-all duration-500 group-hover:scale-150 group-hover:bg-brand-500/15"
      />

      <div>
        <div className="mb-5 inline-flex size-12 items-center justify-center rounded-xl bg-gradient-to-br from-brand-50 to-brand-100 text-brand-600 ring-1 ring-brand-200/60 transition-transform duration-300 group-hover:scale-110 group-hover:bg-brand-600 group-hover:text-white group-hover:shadow-md">
          <IconComponent className="size-6" aria-hidden="true" />
        </div>

        <h3 className="text-xl font-bold tracking-tight text-ink-900 transition-colors group-hover:text-brand-700">
          {service.title}
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-ink-500">
          {service.description}
        </p>
      </div>

      <Link
        href={`/contact?service=${encodeURIComponent(service.title)}`}
        className="mt-6 inline-flex items-center gap-1.5 text-xs font-semibold text-brand-600 opacity-80 transition-all duration-300 group-hover:translate-x-1 group-hover:opacity-100 focus:outline-none focus-visible:underline"
      >
        <span>Tìm hiểu thêm</span>
        <span aria-hidden="true">&rarr;</span>
      </Link>
    </article>
  );
}
