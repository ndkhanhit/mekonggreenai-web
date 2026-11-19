"use client";

import React, { useState, useMemo } from "react";
import { Search, Sparkles } from "lucide-react";
import { AnimatePresence, motion } from "framer-motion";
import type { IProject } from "@/types/project.types";
import { ProjectCard } from "@/components/ProjectCard/ProjectCard";

interface PortfolioGridProps {
  initialProjects: IProject[];
}

export function PortfolioGrid({ initialProjects }: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const categories = useMemo(() => [
    { id: "all", label: "Tất cả giải pháp" },
    ...Array.from(new Set(initialProjects.map((project) => project.category).filter(Boolean)))
      .sort((left, right) => left.localeCompare(right, "vi"))
      .map((category) => ({ id: category, label: category })),
  ], [initialProjects]);

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      const matchCat = selectedCategory === "all" || project.category === selectedCategory;

      // Search filter
      const q = searchQuery.trim().toLowerCase();
      const matchSearch =
        !q ||
        project.name.toLowerCase().includes(q) ||
        project.client.toLowerCase().includes(q) ||
        (project.category ?? "").toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        (project.challenge ?? "").toLowerCase().includes(q) ||
        (project.solution ?? "").toLowerCase().includes(q) ||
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
          {categories.map((cat) => {
            const active = selectedCategory === cat.id;
            return (
              <button
                key={cat.id}
                type="button"
                onClick={() => setSelectedCategory(cat.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors duration-200 ${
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
            className="w-full rounded-full border border-gray-200 bg-white/70 py-2 pl-9 pr-4 text-xs text-ink-900 placeholder:text-ink-400  transition focus:border-brand-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-brand-200"
          />
        </div>
      </div>

      {/* Projects Grid / Masonry */}
      <div className="mt-8">
        {filteredProjects.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            className="rounded-3xl border border-white/60 bg-white/50 p-12 text-center backdrop-blur-md"
          >
            <Sparkles className="mx-auto size-8 text-brand-400" />
            <h3 className="mt-3 text-base font-bold text-ink-900">Không tìm thấy dự án phù hợp</h3>
            <p className="mt-1 text-xs text-ink-500">
              Hãy thử từ khóa khác hoặc chuyển sang danh mục &ldquo;Tất cả&rdquo;.
            </p>
          </motion.div>
        ) : (
          <motion.div layout className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filteredProjects.map((project, idx) => (
                <motion.div
                  key={project.id}
                  layout
                  initial={{ opacity: 0, scale: 0.92, y: 18 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.92, y: 12 }}
                  transition={{ duration: 0.35, delay: idx * 0.04, ease: "easeOut" }}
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
