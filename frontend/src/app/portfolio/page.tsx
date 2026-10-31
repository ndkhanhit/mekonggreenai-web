import type { Metadata } from "next";
import { cacheLife } from "next/cache";
import { Sparkles } from "lucide-react";
import { PortfolioGrid } from "@/components/PortfolioGrid/PortfolioGrid";
import { ScrollReveal } from "@/components/layout/ScrollReveal";
import type { IProject } from "@/types/project.types";

export const metadata: Metadata = {
  title: "Dự án tiêu biểu (Portfolio)",
  description:
    "Khám phá các lĩnh vực thiết kế website, phần mềm quản lý, chuyển đổi số và nghiên cứu ứng dụng AI của Mekong Green AI tại Long Xuyên, An Giang.",
};

async function getProjects(): Promise<IProject[]> {
  "use cache";
  cacheLife("hours");
  try {
    const res = await fetch("http://localhost:8095/api/v1/projects", {
      next: { revalidate: 3600 },
    });
    if (!res.ok) return [];
    return await res.json();
  } catch {
    return [];
  }
}

export default async function PortfolioPage() {
  const projects = await getProjects();

  return (
    <div className="relative pt-28 pb-20">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <span className="eyebrow mb-3">
            <Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />
            Năng lực thực thi
          </span>
          <h1 className="section-title">
            Dự án & Case Studies tiêu biểu
          </h1>
          <p className="section-subtitle mx-auto">
            Khám phá các lĩnh vực website, phần mềm quản lý, chuyển đổi số và AI mà Mekong Green AI phát triển theo nhu cầu khách hàng.
          </p>
        </ScrollReveal>

        {/* Portfolio Grid with interactive filtering */}
        <ScrollReveal delay={0.08} className="mt-14">
          <PortfolioGrid initialProjects={projects} />
        </ScrollReveal>
      </div>
    </div>
  );
}
