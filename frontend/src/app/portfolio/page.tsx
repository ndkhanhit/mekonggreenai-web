import type { Metadata } from "next";
import { Sparkles } from "lucide-react";
import { PortfolioGrid } from "@/components/PortfolioGrid/PortfolioGrid";
import type { IProject } from "@/types/project.types";

export const metadata: Metadata = {
  title: "Dự án tiêu biểu (Portfolio)",
  description:
    "Khám phá các dự án phần mềm, giải pháp IoT và hệ thống AI thực tế được Mekong Green AI triển khai thành công cho khách hàng và đối tác.",
};

async function getProjects(): Promise<IProject[]> {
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
        <div className="mx-auto max-w-3xl text-center">
          <span className="eyebrow mb-3">
            <Sparkles className="size-3.5 text-brand-500" aria-hidden="true" />
            Năng lực thực thi
          </span>
          <h1 className="section-title">
            Dự án & Case Studies tiêu biểu
          </h1>
          <p className="section-subtitle mx-auto">
            Mỗi sản phẩm là một minh chứng cho chất lượng kỹ thuật, tính ứng dụng thực tiễn và cam kết đồng hành dài lâu của Mekong Green AI.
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
