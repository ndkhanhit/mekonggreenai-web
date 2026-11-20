import React from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight, Building2 } from "lucide-react";
import type { IProject } from "@/types/project.types";
import { cn } from "@/utils/cn";
import { resolveProjectImageUrl } from "@/utils/projectImage";

interface ProjectCardProps {
  project: IProject;
  className?: string;
  priority?: boolean;
}

export function ProjectCard({ project, className, priority = false }: ProjectCardProps) {
  const imageUrl = resolveProjectImageUrl(project.image_url);

  return (
    <Link
      href={`/portfolio/${project.id}`}
      aria-label={`Xem chi tiết giải pháp: ${project.name} - Nhóm khách hàng: ${project.client}`}
      className={cn(
        "group relative block aspect-[4/3] w-full overflow-hidden rounded-2xl border border-white/20 bg-ink-900 shadow-md transition-all duration-500 hover:-translate-y-1 hover:shadow-2xl focus:outline-none focus-visible:ring-2 focus-visible:ring-brand-500",
        className
      )}
    >
      {/* Chuyển động ảnh nhẹ để giữ nội dung ổn định khi rê chuột. */}
      <Image
        src={imageUrl}
        alt={`Ảnh minh họa giải pháp ${project.name}`}
        fill
        unoptimized={imageUrl.includes("/uploads/")}
        priority={priority}
        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />

      {/* Static gradient overlay at base for readability */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/40 to-transparent transition-opacity duration-300 group-hover:opacity-90" />

      {/* Default content (visible at bottom) */}
      <div className="absolute inset-x-0 bottom-0 p-6 text-white transition-transform duration-500 group-hover:-translate-y-2">
        <div className="flex items-center gap-2 text-xs font-medium text-brand-300">
          <Building2 className="size-3.5" aria-hidden="true" />
          <span>{project.client}</span>
        </div>

        <h3 className="mt-1 text-xl font-bold tracking-tight text-white group-hover:text-brand-200">
          {project.name}
        </h3>

        {/* Technologies tags */}
        <div className="mt-3 flex flex-wrap gap-1.5">
          {project.technologies.slice(0, 3).map((tech) => (
            <span
              key={tech}
              className="inline-flex items-center rounded-md bg-white/15 px-2 py-0.5 text-[11px] font-medium text-white/90 backdrop-blur-sm"
            >
              {tech}
            </span>
          ))}
          {project.technologies.length > 3 && (
            <span className="inline-flex items-center rounded-md bg-white/10 px-1.5 py-0.5 text-[11px] text-white/70">
              +{project.technologies.length - 3}
            </span>
          )}
        </div>

        {/* Slide-up detailed overlay info on hover */}
        <div className="max-h-0 overflow-hidden opacity-0 transition-all duration-300 ease-out group-hover:mt-3 group-hover:max-h-24 group-hover:opacity-100">
          <p className="line-clamp-2 text-xs leading-relaxed text-gray-200">
            {project.description}
          </p>
          <div className="mt-2 inline-flex items-center gap-1 text-xs font-semibold text-brand-300">
            <span>{project.challenge || project.solution ? "Xem case study" : "Xem giải pháp"}</span>
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </div>
        </div>
      </div>
    </Link>
  );
}
