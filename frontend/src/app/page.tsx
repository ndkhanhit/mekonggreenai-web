import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  ArrowUpRight,
  Sparkles,
  ShieldCheck,
  Zap,
  TrendingUp,
  Cpu,
} from "lucide-react";
import { ServiceSection } from "@/components/ServiceSection/ServiceSection";
import { ProjectCard } from "@/components/ProjectCard/ProjectCard";
import type { IProject } from "@/types/project.types";

const METRICS = [
  { value: "50+", label: "Dự án đã bàn giao" },
  { value: "98%", label: "Khách hàng hài lòng" },
  { value: "100%", label: "Chuẩn kiến trúc Cloud" },
  { value: "24/7", label: "Hỗ trợ kỹ thuật" },
];

const ADVANTAGES = [
  {
    icon: Cpu,
    title: "Tiên phong công nghệ & AI",
    desc: "Tận dụng Computer Vision, LLMs và IoT để tự động hoá quy trình và tối ưu chi phí vận hành cho doanh nghiệp.",
  },
  {
    icon: Zap,
    title: "Tốc độ & Hiệu năng cao",
    desc: "Xây dựng trên nền tảng Next.js, Spring Boot và microservices cloud-native với thời gian tải trang dưới 1.5 giây.",
  },
  {
    icon: ShieldCheck,
    title: "Bảo mật & Ổn định",
    desc: "Tuân thủ tiêu chuẩn an toàn thông tin khắt khe, tự động kiểm thử và sao lưu đa vùng trên hạ tầng đám mây.",
  },
];

async function getFeaturedProjects(): Promise<IProject[]> {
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
    <div className="relative pt-24 pb-16">
      {/* Hero Section */}
      <section className="relative overflow-hidden px-4 pt-12 pb-20 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-5xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-brand-200/80 bg-white/70 px-4 py-1.5 text-xs font-semibold text-brand-700 shadow-sm backdrop-blur-md">
            <Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />
            <span>Đối tác công nghệ chuyển đổi số hàng đầu ĐBSCL</span>
          </div>

          <h1 className="mt-6 text-4xl font-extrabold tracking-tight text-ink-950 sm:text-6xl lg:text-7xl">
            Kiến tạo tương lai số với{" "}
            <span className="text-gradient">Phần mềm & AI</span> vượt trội
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-ink-500 sm:text-xl">
            Mekong Green AI đồng hành cùng doanh nghiệp thiết kế và phát triển các giải pháp Web, Mobile, IoT và Trí tuệ nhân tạo hiện đại, chuẩn hoá quốc tế.
          </p>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
            <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
              <span>Bắt đầu dự án</span>
              <ArrowRight className="size-4" aria-hidden="true" />
            </Link>
            <Link href="/portfolio" className="btn-ghost text-base px-8 py-3.5">
              <span>Xem các dự án tiêu biểu</span>
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </div>

          {/* Metrics bar */}
          <div className="mt-16 grid grid-cols-2 gap-4 rounded-3xl border border-white/60 bg-white/60 p-6 shadow-glass backdrop-blur-xl sm:grid-cols-4">
            {METRICS.map((metric) => (
              <div key={metric.label} className="text-center">
                <div className="text-2xl font-extrabold text-ink-950 sm:text-4xl text-gradient">
                  {metric.value}
                </div>
                <div className="mt-1 text-xs font-medium text-ink-500 sm:text-sm">
                  {metric.label}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* UC-2.1.1.10: ServiceSection tích hợp vào Landing Page */}
      <ServiceSection />

      {/* Featured Portfolio Section */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="flex flex-col items-start justify-between gap-4 md:flex-row md:items-end">
          <div>
            <span className="eyebrow mb-3">
              <TrendingUp className="size-3.5 text-brand-500" aria-hidden="true" />
              Case Studies
            </span>
            <h2 className="section-title">Dự án tiêu biểu</h2>
            <p className="section-subtitle">
              Những sản phẩm thực tế mang lại giá trị đo lường được cho đối tác và khách hàng.
            </p>
          </div>
          <Link href="/portfolio" className="btn-ghost group">
            <span>Xem tất cả dự án</span>
            <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" aria-hidden="true" />
          </Link>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {featuredProjects.map((project, idx) => (
            <ProjectCard key={project.id} project={project} priority={idx === 0} />
          ))}
        </div>
      </section>

      {/* Advantages / Why Choose Us */}
      <section className="container mx-auto px-4 py-16 sm:px-6 lg:px-8">
        <div className="rounded-3xl border border-white/60 bg-gradient-to-br from-white/80 via-white/50 to-brand-50/40 p-8 shadow-glass backdrop-blur-xl sm:p-12">
          <div className="mx-auto max-w-2xl text-center">
            <span className="eyebrow mb-3">Thế mạnh cốt lõi</span>
            <h2 className="text-2xl font-bold tracking-tight text-ink-950 sm:text-3xl">
              Tại sao chọn Mekong Green AI?
            </h2>
            <p className="mt-2 text-sm text-ink-500">
              Chúng tôi kết hợp chuyên môn kỹ thuật sâu rộng với sự thấu hiểu sâu sắc đặc thù kinh doanh tại địa phương.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-3">
            {ADVANTAGES.map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="rounded-2xl border border-gray-100 bg-white/70 p-6 shadow-sm backdrop-blur-md transition-all hover:-translate-y-1 hover:shadow-md"
                >
                  <div className="inline-flex size-11 items-center justify-center rounded-xl bg-brand-100 text-brand-600">
                    <Icon className="size-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 text-base font-bold text-ink-900">{adv.title}</h3>
                  <p className="mt-2 text-xs leading-relaxed text-ink-500">{adv.desc}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="container mx-auto px-4 pt-10 sm:px-6 lg:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-ink-950 via-ink-900 to-brand-950 px-6 py-14 text-center text-white shadow-2xl sm:px-12 sm:py-16">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-20 -top-20 size-80 rounded-full bg-brand-500/20 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-20 -bottom-20 size-80 rounded-full bg-teal-500/20 blur-3xl"
          />

          <div className="relative mx-auto max-w-2xl">
            <h2 className="text-3xl font-extrabold tracking-tight sm:text-4xl">
              Sẵn sàng hiện thực hoá ý tưởng phần mềm của bạn?
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-ink-300 sm:text-base">
              Hãy liên hệ với chúng tôi hôm nay để nhận tư vấn kỹ thuật chuyên sâu và ước tính chi phí miễn phí cho dự án của bạn.
            </p>
            <div className="mt-8 flex flex-wrap justify-center gap-4">
              <Link href="/contact" className="btn-primary text-base px-8 py-3.5">
                Nhận tư vấn & báo giá
              </Link>
              <Link
                href="/portfolio"
                className="btn inline-flex items-center justify-center rounded-full border border-white/20 bg-white/10 px-8 py-3.5 text-base font-semibold text-white backdrop-blur-md transition hover:bg-white/20"
              >
                Khám phá năng lực
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
