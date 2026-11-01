import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PortfolioGrid } from "@/components/PortfolioGrid/PortfolioGrid";
import { API_BASE_URL } from "@/services/api/httpClient";
import type { IProject } from "@/types/project.types";

export const metadata: Metadata = {
  title: "Sản phẩm & Giải pháp chiến lược (MGA Ecosystem)",
  description:
    "Khám phá 10 sản phẩm và giải pháp phần mềm, trí tuệ nhân tạo, IoT và chuyển đổi số chiến lược của Công ty TNHH Công nghệ Mekong Green AI (MEGATECH AI).",
};

async function getProjects(): Promise<IProject[]> {
  try {
    const res = await fetch(`${API_BASE_URL}/api/v1/projects`, {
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
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow mb-3">
            <Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />
            Mục V — Hệ sinh thái MGA
          </span>
          <h1 className="section-title">
            Sản phẩm & Giải pháp chiến lược
          </h1>
          <p className="section-subtitle mx-auto">
            Danh mục sản phẩm chiến lược của <strong>MEGATECH AI</strong> phục vụ quản trị doanh nghiệp nhỏ, hợp tác xã, nông nghiệp – thủy sản công nghệ cao, truy xuất nguồn gốc, du lịch thông minh và y tế số.
          </p>
        </div>

        {/* Portfolio Grid with interactive filtering */}
        <div className="mt-14">
          <PortfolioGrid initialProjects={projects} />
        </div>
      </div>
    </div>
  );
}
