"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import {
  BadgeCheck,
  Blocks,
  Handshake,
  Layers3,
  Lightbulb,
  Sparkles,
} from "lucide-react";

const METRICS = [
  { value: "350+", label: "Dự án" },
  { value: "200+", label: "Khách hàng" },
  { value: "500+", label: "Sản phẩm" },
  { value: "30+", label: "Ngành nghề" },
];

const REASONS = [
  {
    icon: BadgeCheck,
    title: "Hơn 10 năm hoạt động",
    description: "Quy trình rõ ràng, đội ngũ giàu kinh nghiệm và giải pháp phù hợp thực tế.",
  },
  {
    icon: Lightbulb,
    title: "Giải pháp đúng nhu cầu",
    description: "Tập trung vào vấn đề cần giải quyết, tránh lãng phí thời gian và nguồn lực.",
  },
  {
    icon: Handshake,
    title: "Đối tác tin cậy",
    description: "Kinh nghiệm hợp tác cùng doanh nghiệp và tổ chức ở nhiều lĩnh vực.",
  },
  {
    icon: Layers3,
    title: "Sản phẩm thiết thực",
    description: "Ưu tiên trải nghiệm đơn giản, rõ ràng và có thể ứng dụng vào công việc.",
  },
  {
    icon: Sparkles,
    title: "Đồng hành sau triển khai",
    description: "Tôn trọng sản phẩm đã tạo ra và hỗ trợ khách hàng trong quá trình sử dụng.",
  },
  {
    icon: Blocks,
    title: "Hệ sinh thái giải pháp",
    description: "Kết nối website, phần mềm quản lý, chuyển đổi số và AI theo nhu cầu.",
  },
];

function MetricNumber({ value }: { value: string }) {
  const [displayValue, setDisplayValue] = useState(0);
  const metricRef = useRef<HTMLParagraphElement>(null);
  const target = Number.parseInt(value, 10);

  useEffect(() => {
    const element = metricRef.current;
    if (!element) return;

    let frameId = 0;
    let started = false;
    const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const animate = () => {
      const start = performance.now();
      const duration = 1400;
      const tick = (now: number) => {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        setDisplayValue(Math.round(target * eased));
        if (progress < 1) frameId = window.requestAnimationFrame(tick);
      };
      frameId = window.requestAnimationFrame(tick);
    };

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          if (started) return;
          started = true;
          if (prefersReducedMotion) {
            setDisplayValue(target);
          } else {
            animate();
          }
        } else {
          started = false;
          window.cancelAnimationFrame(frameId);
          setDisplayValue(0);
        }
      },
      { threshold: 0.35 },
    );

    observer.observe(element);
    return () => {
      observer.disconnect();
      window.cancelAnimationFrame(frameId);
    };
  }, [target]);

  return (
    <p ref={metricRef} className="metric-number text-4xl font-extrabold leading-none text-lime-200" aria-label={value}>
      {displayValue}+
    </p>
  );
}

export function CapabilitySection() {
  return (
    <section id="capabilities" className="capability-section scroll-mt-24">
      <div className="capability-metrics relative overflow-hidden px-5 py-14 text-white sm:px-8 sm:py-16 lg:px-12">
        <div aria-hidden="true" className="capability-mesh absolute inset-0" />
        <div className="relative mx-auto max-w-[1320px]">
          <div className="capability-metrics-art group relative hidden min-h-[300px] overflow-hidden lg:flex lg:items-center">
            <div className="relative z-10 grid w-full grid-cols-[1.25fr_repeat(4,1fr)] items-end gap-7 px-8 py-14">
              <div className="max-w-[14rem]">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-lime-200">Mekong Green AI</p>
                <h2 className="mt-3 text-3xl font-extrabold leading-tight text-white">Năng lực tạo nên khác biệt.</h2>
                <p className="mt-3 text-sm leading-relaxed text-white/65">Kinh nghiệm triển khai thực tế, đo bằng những giá trị cụ thể.</p>
              </div>
              {METRICS.map((metric, index) => (
                <div key={metric.label} className="metric-item border-l border-white/20 pl-6">
                  <MetricNumber value={metric.value} />
                  <p className="mt-3 text-[10px] font-bold uppercase tracking-[0.14em] text-white/70">{metric.label}</p>
                  <span className="mt-5 block h-px w-12 bg-lime-200/60 transition-all duration-500 group-hover:w-20" />
                </div>
              ))}
            </div>
          </div>

          <div className="capability-metrics-mobile lg:hidden">
            <ScrollReveal className="flex flex-col gap-3 border-b border-white/20 pb-7">
              <p className="text-[10px] font-bold uppercase text-lime-200">MEKONG GREEN AI · NĂNG LỰC</p>
              <h2 className="text-2xl font-extrabold leading-tight">Kinh nghiệm tạo nên những giải pháp có giá trị.</h2>
              <p className="text-xs leading-relaxed text-white/75">Năng lực được tích lũy qua các dự án, khách hàng, sản phẩm và lĩnh vực đã đồng hành.</p>
            </ScrollReveal>
            <div className="mt-7 grid grid-cols-2 gap-y-7">
              {METRICS.map((metric, index) => (
                <ScrollReveal key={metric.label} delay={index * 0.05} className="metric-item border-l border-white/20 pl-4 first:border-l-0 first:pl-0">
                  <MetricNumber value={metric.value} />
                  <p className="mt-2 text-[10px] font-bold uppercase text-white/75">{metric.label}</p>
                </ScrollReveal>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="mx-auto grid max-w-[1320px] gap-10 px-5 py-16 sm:px-8 sm:py-20 lg:grid-cols-[0.85fr_1.15fr] lg:gap-16 lg:px-12 lg:py-24">
        <ScrollReveal className="capability-visual relative min-h-[360px] overflow-hidden rounded-xl sm:min-h-[470px]">
          <div
            role="img"
            aria-label="Ứng dụng công nghệ AI hỗ trợ nông nghiệp tại miền Tây"
            className="capability-photo capability-photo-agri absolute inset-0 z-0"
          />
          <div className="absolute inset-0 z-10 bg-gradient-to-t from-[#062f2b]/90 via-[#062f2b]/10 to-transparent" />
          <div aria-hidden="true" className="capability-image-rule absolute inset-0 z-20" />
          <div className="absolute inset-x-5 bottom-5 z-30 text-white sm:inset-x-7 sm:bottom-7">
            <p className="text-[10px] font-bold uppercase text-lime-200">CÔNG NGHỆ XANH · AI · MEKONG</p>
            <p className="mt-2 max-w-md text-xl font-extrabold leading-tight sm:text-2xl">Đổi mới công nghệ, bắt đầu từ thực tế địa phương.</p>
          </div>
          <span className="absolute left-5 top-5 z-30 text-[10px] font-bold tracking-[0.12em] text-white/75 sm:left-7 sm:top-7">MG / CAPABILITIES</span>
        </ScrollReveal>

        <div className="self-center">
          <ScrollReveal>
            <p className="text-[10px] font-bold uppercase text-brand-700 sm:text-xs">02 / Vì sao chọn chúng tôi</p>
            <h2 className="mt-3 max-w-xl text-3xl font-extrabold leading-tight text-ink-950 sm:text-4xl">
              Năng lực vững vàng. Đồng hành tận tâm.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-ink-600">
              Chúng tôi kết hợp kinh nghiệm triển khai với sự thấu hiểu khách hàng để tạo ra giải pháp dễ dùng, phù hợp và có thể phát triển lâu dài.
            </p>
          </ScrollReveal>

          <div className="mt-8 grid gap-x-8 sm:grid-cols-2">
            {REASONS.map((reason, index) => {
              const Icon = reason.icon;
              return (
                <ScrollReveal key={reason.title} delay={index * 0.05} className="capability-reason flex gap-3 border-t border-brand-200/80 py-5">
                  <span className="grid size-9 shrink-0 place-items-center rounded-full bg-brand-50 text-brand-800 ring-1 ring-brand-200/80">
                    <Icon className="size-4" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-sm font-bold text-ink-900">{reason.title}</h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-ink-600">{reason.description}</p>
                  </div>
                </ScrollReveal>
              );
            })}
          </div>

          <details className="capability-infographic group mt-5 border-y border-brand-200/80">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 py-4 text-xs font-bold text-brand-800 transition hover:text-brand-600">
              <span>Xem infographic năng lực</span>
              <span className="capability-infographic-icon grid size-8 shrink-0 place-items-center rounded-full bg-brand-50 text-lg transition group-open:rotate-45">+</span>
            </summary>
            <div className="border-t border-brand-100 py-3">
              <Image
                src="/images/brand-assets/why-mekong-green-ai.jpg"
                alt="Infographic tổng hợp sáu lý do chọn Mekong Green AI"
                width={1024}
                height={682}
                quality={100}
                unoptimized
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="h-auto w-full"
              />
            </div>
          </details>
        </div>
      </div>
    </section>
  );
}
