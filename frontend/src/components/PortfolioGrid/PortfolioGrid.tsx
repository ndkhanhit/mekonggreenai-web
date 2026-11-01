"use client";

import React, { useState, useMemo } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Search, Sparkles } from "lucide-react";
import type { IProject } from "@/types/project.types";
import { ProjectCard } from "@/components/ProjectCard/ProjectCard";

interface PortfolioGridProps {
  initialProjects: IProject[];
}

const CATEGORIES = [
  { id: "all", label: "Tất cả giải pháp" },
  { id: "coop_agri", label: "HTX & Nông nghiệp – Thủy sản" },
  { id: "enterprise", label: "Doanh nghiệp & Truy xuất" },
  { id: "health_tourism", label: "Y tế & Du lịch thông minh" },
  { id: "ai_iot", label: "AI & IoT" },
] as const;

export function PortfolioGrid({ initialProjects }: PortfolioGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("all");
  const [searchQuery, setSearchQuery] = useState<string>("");

  const filteredProjects = useMemo(() => {
    return initialProjects.filter((project) => {
      const techLower = project.technologies.map((t) => t.toLowerCase()).join(" ");
      const textLower = `${project.name} ${project.client} ${project.description}`.toLowerCase();

      let matchCat = true;
      if (selectedCategory === "coop_agri") {
        matchCat =
          textLower.includes("coop360") ||
          textLower.includes("smartrice") ||
          textLower.includes("aquaai") ||
          textLower.includes("mushroom") ||
          textLower.includes("insecttrap") ||
          textLower.includes("hợp tác xã");
      } else if (selectedCategory === "enterprise") {
        matchCat =
          textLower.includes("microbiz") ||
          textLower.includes("tracehub") ||
          textLower.includes("innovation hub") ||
          textLower.includes("sale ai");
      } else if (selectedCategory === "health_tourism") {
        matchCat =
          textLower.includes("chroniccare") ||
          textLower.includes("smarttourism") ||
          textLower.includes("y tế") ||
          textLower.includes("du lịch");
      } else if (selectedCategory === "ai_iot") {
        matchCat =
          techLower.includes("ai") ||
          techLower.includes("iot") ||
          techLower.includes("mqtt") ||
          techLower.includes("vision") ||
          techLower.includes("chatbot") ||
          textLower.includes("ai");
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
        {filteredProjects.length === 0 ? (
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
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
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
