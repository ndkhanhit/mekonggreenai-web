import React from "react";
import Link from "next/link";
import { cacheLife } from "next/cache";
import {
  ArrowRight,
  ArrowUpRight,
  Globe2,
  Leaf,
  MapPin,
  MessageCircle,
  Phone,
  TrendingUp,
} from "lucide-react";
import { ServiceSection } from "@/components/ServiceSection/ServiceSection";
import { CapabilitySection } from "@/components/CapabilitySection/CapabilitySection";
import { ProjectCard } from "@/components/ProjectCard/ProjectCard";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import { HeroShowcase } from "@/components/layout/HeroShowcase";
import type { IProject } from "@/types/project.types";

async function getFeaturedProjects(): Promise<IProject[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch("http://localhost:8095/api/v1/projects", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    const data: IProject[] = await res.json();
    return data.slice(0, 3);
  } catch {
    return [];
  }
}

export default async function HomePage() {
  const featuredProjects = await getFeaturedProjects();

  return (
    <div className="relative">
      <section className="hero-immersive relative isolate flex min-h-[100svh] flex-col overflow-hidden px-5 pb-6 pt-28 text-white sm:px-8 sm:pt-32 lg:px-12 lg:pt-36">
        <HeroShowcase />
        <div aria-hidden="true" className="hero-tech-grid absolute inset-0 z-[1]" />
        <div className="relative z-10 mx-auto flex w-full max-w-[1320px] flex-1 flex-col justify-center">
          <div className="hero-copy max-w-5xl pb-12">
            <div className="inline-flex max-w-full items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-[10px] font-bold uppercase text-green-50 shadow-sm backdrop-blur sm:text-xs">
              <Leaf className="size-4 shrink-0 text-lime-200" aria-hidden="true" />
              Công ty TNHH Công nghệ Mekong Green AI
            </div>

            <p className="mt-8 text-xs font-bold uppercase text-lime-200 sm:text-sm">
              Giải pháp số cho doanh nghiệp & hợp tác xã
            </p>
            <h1 className="mt-3 max-w-5xl text-4xl font-extrabold leading-[1.08] text-white sm:text-6xl lg:text-7xl">
              Công nghệ xanh,
              <span className="mt-1 block hero-accent">kiến tạo tương lai.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-sm leading-relaxed text-white/85 sm:text-lg">
              Thiết kế website, xây dựng phần mềm quản lý và tư vấn chuyển đổi số cho doanh nghiệp, hợp tác xã. Nghiên cứu AI để giải quyết những nhu cầu thực tế.
            </p>

            <div className="mt-8 flex flex-wrap gap-3">
              <Link href="/contact" className="btn-primary text-sm px-6 py-3.5 sm:text-base sm:px-7">
                <span>Kết nối với chúng tôi</span>
                <ArrowRight className="size-4" aria-hidden="true" />
              </Link>
              <Link href="/#services" className="hero-secondary-action text-sm px-6 py-3.5 sm:text-base sm:px-7">
                <span>Khám phá dịch vụ</span>
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="hero-contact-strip relative z-20 flex flex-col gap-3 border-t border-white/25 pt-4 text-xs text-white/85 sm:flex-row sm:items-center sm:justify-between sm:gap-5 sm:text-sm">
            <span className="inline-flex items-center gap-2">
              <MapPin className="size-4 shrink-0 text-lime-200" aria-hidden="true" />
              183 Hà Huy Tập, Long Xuyên, An Giang
            </span>
            <div className="flex flex-wrap gap-x-5 gap-y-2">
              <a className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-lime-200" href="tel:+84858300789">
                <Phone className="size-4 shrink-0 text-lime-200" aria-hidden="true" />
                0858 300 789
              </a>
              <a className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-lime-200" href="https://zalo.me/0858300789" target="_blank" rel="noreferrer">
                <MessageCircle className="size-4 shrink-0 text-lime-200" aria-hidden="true" />
                Nhắn Zalo
              </a>
              <a className="inline-flex items-center gap-2 font-semibold text-white transition-colors hover:text-lime-200" href="https://www.megatechaiag.com" target="_blank" rel="noreferrer">
                <Globe2 className="size-4 shrink-0 text-lime-200" aria-hidden="true" />
                megatechaiag.com
              </a>
            </div>
          </div>
        </div>
      </section>

      <div className="brand-marquee" aria-label="Các lĩnh vực công nghệ">
        <p className="sr-only">Thiết kế website, phần mềm quản lý, chuyển đổi số, nghiên cứu và ứng dụng AI, giải pháp công nghệ số theo yêu cầu.</p>
        <div className="brand-marquee-track" aria-hidden="true">
          {[0, 1].map((group) => (
            <div className="brand-marquee-group" key={group}>
              {["Thiết kế website", "Phần mềm quản lý", "Chuyển đổi số", "Nghiên cứu và ứng dụng AI", "Giải pháp số theo yêu cầu"].map((service) => (
                <span className="brand-marquee-item" key={service}>
                  <Leaf className="size-4" />
                  {service}
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      <CapabilitySection />

      {/* UC-2.1.1.10: ServiceSection tích hợp vào Landing Page */}
      <ServiceSection />

      {/* Featured Portfolio Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <ScrollReveal className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow mb-3">
              <TrendingUp className="size-3.5 text-brand-500" aria-hidden="true" />
              Đồng hành cùng khách hàng
            </span>
            <h2 className="section-title">Dự án tiêu biểu</h2>
            <p className="section-subtitle">
              Một số sản phẩm và bài toán công nghệ được giới thiệu trong hồ sơ năng lực.
            </p>
          </div>
          <Link href="/portfolio" className="btn-ghost group">
            <span>Xem tất cả dự án</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </ScrollReveal>

        {featuredProjects.length > 0 ? (
          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredProjects.map((project, idx) => (
              <ScrollReveal key={project.id} delay={idx * 0.08}>
                <ProjectCard project={project} priority={idx === 0} />
              </ScrollReveal>
            ))}
          </div>
        ) : (
          <ScrollReveal className="mt-10 flex flex-col items-start justify-between gap-5 border-y border-brand-200 py-7 sm:flex-row sm:items-center">
            <div>
              <h3 className="text-lg font-bold text-ink-900">Cùng bắt đầu một giải pháp phù hợp</h3>
              <p className="mt-1 max-w-2xl text-sm leading-relaxed text-ink-600">
                Thiết kế website, phần mềm quản lý, chuyển đổi số và AI theo nhu cầu doanh nghiệp, hợp tác xã.
              </p>
            </div>
            <Link href="/contact" className="btn-primary shrink-0">
              Trao đổi nhu cầu
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
          </ScrollReveal>
        )}
      </section>

      {/* CTA Section */}
      <section className="mt-8 border-y border-brand-100 bg-gradient-to-br from-brand-50 via-white to-emerald-50 px-4 py-12 text-ink-900 sm:px-6 sm:py-16 lg:px-8">
        <ScrollReveal className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
          <div className="max-w-2xl">
            <h2 className="text-2xl font-extrabold sm:text-3xl">Cùng kiến tạo hành trình số xanh</h2>
            <p className="mt-3 text-sm leading-relaxed text-ink-600 sm:text-base">
              Liên hệ Mekong Green AI tại Long Xuyên để trao đổi về nhu cầu công nghệ của bạn.
            </p>
          </div>
          <Link href="/contact" className="btn-primary shrink-0">
            Liên hệ tư vấn
            <ArrowRight className="size-4" aria-hidden="true" />
          </Link>
        </ScrollReveal>
      </section>
    </div>
  );
}
