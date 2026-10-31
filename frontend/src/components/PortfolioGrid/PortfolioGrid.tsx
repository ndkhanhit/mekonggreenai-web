"use client";

import React, { useState, useMemo } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { Globe2, MessageCircle, Search, Sparkles } from "lucide-react";
import type { IProject } from "@/types/project.types";
import { ProjectCard } from "@/components/ProjectCard/ProjectCard";

interface PortfolioGridProps {
  initialProjects: IProject[];
}

const CATEGORIES = [
  { id: "all", label: "Tất cả" },
  { id: "web", label: "Web Apps" },
  { id: "mobile", label: "Mobile" },
  { id: "ai", label: "AI & Data" },
  { id: "iot", label: "IoT & Cloud" },
] as const;

export function PortfolioGrid({ initialProjects }: PortfolioGridProps) {
  const shouldReduceMotion = useReducedMotion();
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      // Category filter
      const techLower = project.technologies.map((t) => t.toLowerCase()).join(" ");
      const descLower = (project.description + " " + project.name).toLowerCase();

      let matchCat = true;
      if (selectedCategory === "web") {
        matchCat = techLower.includes("next.js") || techLower.includes("react") || techLower.includes("spring");
      } else if (selectedCategory === "mobile") {
        matchCat = techLower.includes("flutter") || techLower.includes("react native") || techLower.includes("kotlin");
      } else if (selectedCategory === "ai") {
        matchCat = techLower.includes("python") || techLower.includes("pytorch") || descLower.includes("ai") || descLower.includes("vision");
      } else if (selectedCategory === "iot") {
        matchCat = techLower.includes("mqtt") || techLower.includes("timescale") || techLower.includes("iot") || techLower.includes("kafka");
      }

      // Search filter
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.technologies.some((t) => t.toLowerCase().includes(q));

      return matchCat && matchSearch;
    });
  }, [initialProjects, selectedCategory, searchQuery]);

  return (
    <div>
      {/* Search and category filters */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        {/* Category Pills */}
        <div className="flex flex-wrap gap-2">
          {CATEGORIES.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-all duration-300 ${
                  active
                    ? "bg-brand-600 text-white shadow-md shadow-brand-500/25"
                    : "glass text-ink-600 hover:bg-white hover:text-ink-900"
                }`}
              >
                {cat.label}
              </button>
            );
          })}
        </div>

        {/* Search input */}
        <div className="relative w-full sm:w-72">
          <Search className="pointer-events-none absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-ink-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Tìm theo tên, công nghệ..."
            className="w-full rounded-full border border-gray-200 bg-white/70 py-2 pl-9 pr-4 text-xs text-ink-900 placeholder:text-ink-400 backdrop-blur-md transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>
      </div>

      {/* Projects Grid / Masonry */}
      <div className="mt-8">
        {initialProjects.length === 0 ? (
          <div className="border-y border-brand-200 py-12 text-center sm:py-16">
            <span className="mx-auto grid size-14 place-items-center rounded-full bg-brand-100 text-brand-700">
              <Sparkles className="size-6" aria-hidden="true" />
            </span>
            <h2 className="mt-5 text-xl font-bold text-ink-900">Danh mục dự án đang được cập nhật</h2>
            <p className="mx-auto mt-2 max-w-xl text-sm leading-relaxed text-ink-600">
              Mekong Green AI cung cấp dịch vụ thiết kế website, phần mềm quản lý, tư vấn chuyển đổi số và nghiên cứu ứng dụng AI theo nhu cầu.
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              <Link href="https://zalo.me/0858300789" target="_blank" rel="noreferrer" className="btn-primary">
                <MessageCircle className="size-4" aria-hidden="true" />
                Trao đổi qua Zalo
              </Link>
              <Link href="https://www.megatechaiag.com" target="_blank" rel="noreferrer" className="btn-ghost">
                <Globe2 className="size-4" aria-hidden="true" />
                Website công ty
              </Link>
            </div>
          </div>
        ) : filteredProjects.length === 0 ? (
          <div className="rounded-3xl border border-white/60 bg-white/50 p-12 text-center backdrop-blur-md">
            <Sparkles className="mx-auto size-8 text-brand-400" />
            <h3 className="mt-3 text-base font-bold text-ink-900">Không tìm thấy dự án phù hợp</h3>
            <p className="mt-1 text-xs text-ink-500">
              Hãy thử từ khóa khác hoặc chuyển sang danh mục &ldquo;Tất cả&rdquo;.
            </p>
          </div>
        ) : (
          <motion.div
            layout
            className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3"
          >
            <AnimatePresence>
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95 }}
                  whileInView={shouldReduceMotion ? undefined : { opacity: 1, scale: 1 }}
                  viewport={{ once: true, amount: 0.12 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, delay: idx * 0.05 }}
                >
                  <ProjectCard project={project} />
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </div>
  );
}
