import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import {
  ArrowLeft,
  Building2,
  Calendar,
  CheckCircle2,
  Code2,
  Layers,
  Sparkles,
} from "lucide-react";
import type { IProject } from "@/types/project.types";
import { ScrollReveal } from "@/components/layout/ScrollReveal";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getProject(id: string): Promise<IProject | null> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch(`http://localhost:8095/api/v1/projects/${encodeURIComponent(id)}`, {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const res = await fetch("http://localhost:8095/api/v1/projects");
    if (!res.ok) return [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }, { id: "5" }, { id: "6" }];
    const projects: IProject[] = await res.json();
    return projects.map((p) => ({ id: String(p.id) }));
  } catch {
    return [{ id: "1" }, { id: "2" }, { id: "3" }, { id: "4" }, { id: "5" }, { id: "6" }];
  }
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    return {
      title: "Không tìm thấy dự án",
    };
  }

  return {
    title: `${project.name} — Khách hàng: ${project.client}`,
    description: project.description.slice(0, 160),
    openGraph: {
      title: `${project.name} | Case Study Mekong Green AI`,
      description: project.description.slice(0, 160),
      images: project.image_url ? [{ url: project.image_url }] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  const imageUrl = project.image_url || "/images/projects/agrisense.jpg";
  const formattedDate = new Date(project.created_at).toLocaleDateString("vi-VN", {
    month: "long",
    year: "numeric",
  });

  return (
    <div className="relative pt-28 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Back navigation */}
        <div>
          <Link
            href="/portfolio"
            className="group inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white/70 px-4 py-2 text-xs font-semibold text-ink-700 shadow-sm backdrop-blur-md transition hover:bg-white hover:text-ink-900"
          >
            <ArrowLeft className="size-3.5 transition-transform group-hover:-translate-x-1" aria-hidden="true" />
            <span>Quay lại danh sách dự án</span>
          </Link>
        </div>

        {/* Hero header */}
        <ScrollReveal className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-ink-500">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 font-semibold text-brand-700">
              <Sparkles className="size-3 text-brand-500" aria-hidden="true" />
              Case Study
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink-600">
              <Building2 className="size-3.5 text-brand-600" aria-hidden="true" />
              {project.client}
            </span>
            <span aria-hidden="true">•</span>
            <span className="inline-flex items-center gap-1.5 text-ink-500">
              <Calendar className="size-3.5" aria-hidden="true" />
              {formattedDate}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
            {project.name}
          </h1>
        </ScrollReveal>

        {/* Big Banner Image */}
        <ScrollReveal className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/40 bg-ink-900 shadow-2xl" delay={0.08}>
          <Image
            src={imageUrl}
            alt={`Ảnh dự án ${project.name}`}
            fill
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
        </ScrollReveal>

        {/* Content Section: 2 columns layout */}
        <ScrollReveal className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.8fr_1.2fr]" delay={0.12}>
          {/* Main Description */}
          <div className="space-y-8">
            <section className="rounded-3xl border border-white/60 bg-white/70 p-6 sm:p-8 shadow-glass backdrop-blur-xl">
              <h2 className="flex items-center gap-2 text-xl font-bold text-ink-950">
                <Layers className="size-5 text-brand-600" aria-hidden="true" />
                Tổng quan dự án & Bối cảnh
              </h2>
              <div className="mt-4 text-base leading-relaxed text-ink-600 whitespace-pre-line">
                {project.description}
              </div>
            </section>

            {/* Kết quả & Tác động (Results) */}
            {project.results && project.results.length > 0 && (
              <section className="rounded-3xl border border-brand-200/60 bg-gradient-to-br from-brand-50/80 via-white/80 to-white/70 p-6 sm:p-8 shadow-glass backdrop-blur-xl">
                <h2 className="flex items-center gap-2 text-xl font-bold text-ink-950">
                  <CheckCircle2 className="size-5 text-brand-600" aria-hidden="true" />
                  Kết quả đạt được & Hiệu quả thực tế
                </h2>
                <p className="mt-2 text-xs text-ink-500">
                  Các chỉ số đo lường thực tế sau khi giải pháp được đưa vào vận hành:
                </p>
                <ul className="mt-6 space-y-4">
                  {project.results.map((result, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-3 rounded-2xl border border-brand-100 bg-white/80 p-4 shadow-sm"
                    >
                      <span className="grid size-6 shrink-0 place-items-center rounded-full bg-brand-100 text-xs font-bold text-brand-700">
                        {idx + 1}
                      </span>
                      <span className="text-sm font-semibold text-ink-900">{result}</span>
                    </li>
                  ))}
                </ul>
              </section>
            )}
          </div>

          {/* Sidebar: Tech Stack & Project Info & CTA */}
          <aside className="space-y-6">
            {/* Tech stack card */}
            <div className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-glass backdrop-blur-xl">
              <h3 className="flex items-center gap-2 text-base font-bold text-ink-950">
                <Code2 className="size-4 text-brand-600" aria-hidden="true" />
                Công nghệ sử dụng
              </h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="inline-flex items-center rounded-xl border border-brand-200/80 bg-brand-50/80 px-3 py-1.5 text-xs font-semibold text-brand-800 shadow-sm"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>

            {/* Quick summary */}
            <div className="rounded-3xl border border-white/60 bg-white/70 p-6 shadow-glass backdrop-blur-xl">
              <h3 className="text-sm font-bold uppercase tracking-wider text-ink-400">
                Thông tin dự án
              </h3>
              <dl className="mt-4 divide-y divide-gray-100 text-xs">
                <div className="flex justify-between py-2.5">
                  <dt className="text-ink-500">Khách hàng</dt>
                  <dd className="font-semibold text-ink-900">{project.client}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-ink-500">Thời gian triển khai</dt>
                  <dd className="font-semibold text-ink-900">{formattedDate}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-ink-500">Mô hình</dt>
                  <dd className="font-semibold text-ink-900">Dedicated Team & Agile</dd>
                </div>
              </dl>
            </div>

            {/* Need similar project CTA */}
            <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-teal-700 p-6 text-white shadow-xl">
              <h3 className="text-lg font-bold">Cần giải pháp tương tự?</h3>
              <p className="mt-2 text-xs leading-relaxed text-brand-100">
                Đội ngũ kỹ sư Mekong Green AI sẵn sàng tư vấn kiến trúc và lộ trình triển khai chi tiết cho doanh nghiệp bạn.
              </p>
              <Link
                href="/contact"
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-bold text-brand-800 shadow-md transition hover:bg-brand-50"
              >
                Nhận tư vấn dự án ngay
              </Link>
            </div>
          </aside>
        </ScrollReveal>
      </div>
    </div>
  );
}
