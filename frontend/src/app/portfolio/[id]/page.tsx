import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import type { Metadata } from "next";
import {
  ArrowLeft,
  Building2,
  CheckCircle2,
  Code2,
  Lightbulb,
  Layers,
  Sparkles,
  Target,
} from "lucide-react";
import { API_BASE_URL } from "@/services/api/httpClient";
import type { IProject } from "@/types/project.types";
import { resolveProjectImageUrl } from "@/utils/projectImage";

interface PageProps {
  params: Promise<{ id: string }>;
}

async function getProject(id: string): Promise<IProject | null> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/projects/${encodeURIComponent(id)}`, {
      next: { revalidate: 60 },
    });
    if (!res.ok) return null;
    return await res.json();
  } catch {
    return null;
  }
}

export async function generateStaticParams() {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/projects`);
    if (!res.ok) {
      return Array.from({ length: 10 }, (_, i) => ({ id: String(i + 1) }));
    }
    const projects: IProject[] = await res.json();
    return projects.map((p) => ({ id: String(p.id) }));
  } catch {
    return Array.from({ length: 10 }, (_, i) => ({ id: String(i + 1) }));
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
    title: `${project.name} — ${project.category}`,
    description: project.description.slice(0, 160),
    openGraph: {
      title: `${project.name} | Giải pháp MEGATECH AI`,
      description: project.description.slice(0, 160),
      images: project.image_url ? [{ url: resolveProjectImageUrl(project.image_url) }] : [],
    },
  };
}

export default async function ProjectDetailPage({ params }: PageProps) {
  const { id } = await params;
  const project = await getProject(id);

  if (!project) {
    notFound();
  }

  const imageUrl = resolveProjectImageUrl(project.image_url);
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
        <div className="mt-8">
          <div className="flex flex-wrap items-center gap-3 text-xs font-medium text-ink-500">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-brand-200 bg-brand-50 px-3 py-1 font-semibold text-brand-700">
              <Sparkles className="size-3 text-brand-500" aria-hidden="true" />
              {project.challenge || project.solution ? "Case Study" : "Sản phẩm & giải pháp"}
            </span>
            <span className="inline-flex items-center gap-1.5 text-ink-600">
              <Building2 className="size-3.5 text-brand-600" aria-hidden="true" />
              {project.client}
            </span>
            <span className="rounded-full bg-gray-100 px-3 py-1 text-ink-600">
              {project.category}
            </span>
          </div>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-ink-950 sm:text-5xl lg:text-6xl">
            {project.name}
          </h1>
        </div>

        {/* Big Banner Image */}
        <div className="relative mt-8 aspect-[16/9] w-full overflow-hidden rounded-3xl border border-white/40 bg-ink-900 shadow-2xl">
          <Image
            src={imageUrl}
            alt={`Ảnh dự án ${project.name}`}
            fill
            unoptimized={imageUrl.includes("/uploads/")}
            priority
            sizes="(max-width: 1280px) 100vw, 1200px"
            className="object-cover"
          />
        </div>

        {/* Content Section: 2 columns layout */}
        <div className="mt-12 grid grid-cols-1 gap-12 lg:grid-cols-[1.8fr_1.2fr]">
          {/* Main Description */}
          <div className="space-y-8">
            {project.challenge && (
              <section className="rounded-3xl border border-amber-100 bg-amber-50/70 p-6 shadow-glass backdrop-blur-xl sm:p-8">
                <h2 className="flex items-center gap-2 text-xl font-bold text-ink-950">
                  <Target className="size-5 text-amber-600" aria-hidden="true" />
                  Bối cảnh & bài toán
                </h2>
                <div className="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-600">
                  {project.challenge}
                </div>
              </section>
            )}

            <section className="rounded-3xl border border-white/60 bg-white/70 p-6 sm:p-8 shadow-glass backdrop-blur-xl">
              <h2 className="flex items-center gap-2 text-xl font-bold text-ink-950">
                <Layers className="size-5 text-brand-600" aria-hidden="true" />
                Giới thiệu giải pháp
              </h2>
              <div className="mt-4 text-base leading-relaxed text-ink-600 whitespace-pre-line">
                {project.description}
              </div>
            </section>

            {project.solution && (
              <section className="rounded-3xl border border-teal-100 bg-teal-50/60 p-6 shadow-glass backdrop-blur-xl sm:p-8">
                <h2 className="flex items-center gap-2 text-xl font-bold text-ink-950">
                  <Lightbulb className="size-5 text-teal-700" aria-hidden="true" />
                  Cách giải quyết
                </h2>
                <div className="mt-4 whitespace-pre-line text-base leading-relaxed text-ink-600">
                  {project.solution}
                </div>
              </section>
            )}

            {project.results && project.results.length > 0 && (
              <section className="rounded-3xl border border-brand-200/60 bg-gradient-to-br from-brand-50/80 via-white/80 to-white/70 p-6 sm:p-8 shadow-glass backdrop-blur-xl">
                <h2 className="flex items-center gap-2 text-xl font-bold text-ink-950">
                  <CheckCircle2 className="size-5 text-brand-600" aria-hidden="true" />
                  Phạm vi chức năng & Giá trị hướng đến
                </h2>
                <p className="mt-2 text-xs text-ink-500">
                  Các chức năng và giá trị trọng tâm được mô tả cho giải pháp. Kết quả đo lường chỉ nên công bố khi có dữ liệu xác nhận.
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
                Nền tảng công nghệ định hướng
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
                Thông tin giải pháp
              </h3>
              <dl className="mt-4 divide-y divide-gray-100 text-xs">
                <div className="flex justify-between gap-3 py-2.5">
                  <dt className="shrink-0 text-ink-500">Nhóm đối tượng</dt>
                  <dd className="text-right font-semibold text-ink-900">{project.client}</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-ink-500">Đơn vị phát triển</dt>
                  <dd className="font-semibold text-ink-900">MEGATECH AI</dd>
                </div>
                <div className="flex justify-between py-2.5">
                  <dt className="text-ink-500">Phương thức cung cấp</dt>
                  <dd className="font-semibold text-ink-900">Theo yêu cầu / Cho thuê / Chuyển giao</dd>
                </div>
              </dl>
            </div>

            {/* Need similar project CTA */}
            <div className="rounded-3xl bg-gradient-to-br from-brand-600 to-teal-700 p-6 text-white shadow-xl">
              <h3 className="text-lg font-bold">Cần triển khai giải pháp này?</h3>
              <p className="mt-2 text-xs leading-relaxed text-brand-100">
                Đội ngũ MEGATECH AI sẵn sàng khảo sát quy trình, dữ liệu thực tế và đề xuất cấu hình triển khai phù hợp cho đơn vị của bạn.
              </p>
              <Link
                href={`/contact?service=${encodeURIComponent(project.name)}`}
                className="mt-5 inline-flex w-full items-center justify-center rounded-full bg-white px-5 py-2.5 text-xs font-bold text-brand-800 shadow-md transition hover:bg-brand-50"
              >
                Đăng ký khảo sát & nhận đề xuất
              </Link>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}
