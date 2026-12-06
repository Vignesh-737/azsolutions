"use client";

import React, { useState } from "react";
import Image from "next/image";
import { PROJECTS, PROJECT_CATEGORIES, type ProjectCategory } from "@/data/projects";
import { buildQuickWhatsAppUrl } from "@/lib/whatsapp";
import { MessageCircle } from "lucide-react";

interface ProjectGalleryProps {
  limit?: number;
  showFilters?: boolean;
}

export function ProjectGallery({ limit, showFilters = true }: ProjectGalleryProps) {
  const [selectedCategory, setSelectedCategory] = useState<ProjectCategory>("All");

  const filtered =
    selectedCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === selectedCategory);

  const visibleProjects = limit ? filtered.slice(0, limit) : filtered;

  return (
    <div className="space-y-8">
      {showFilters && (
        <div
          role="tablist"
          aria-label="Filter projects by category"
          className="flex flex-wrap items-center justify-center gap-2"
        >
          {PROJECT_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setSelectedCategory(category)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition sm:text-sm ${
                  active
                    ? "bg-[#071A3D] text-white shadow-md"
                    : "border border-[#071A3D]/12 bg-white text-[#071A3D] hover:border-[#F7941D] hover:bg-[#F5F7FC]"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
        {visibleProjects.map((project) => (
          <article
            key={project.id}
            className="group flex flex-col overflow-hidden rounded-2xl border border-[#071A3D]/8 bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
          >
            <div className="relative aspect-[16/10] w-full overflow-hidden bg-[#071A3D]">
              <Image
                src={project.image}
                alt={project.title}
                width={640}
                height={400}
                loading="lazy"
                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
              />
              <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
                <span className="rounded-full bg-[#071A3D]/85 px-3 py-1 text-[11px] font-bold text-[#F7941D] backdrop-blur-md">
                  {project.category}
                </span>
                {project.isSamplePlaceholder && (
                  <span className="rounded-full bg-white/90 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-[#071A3D]">
                    Sample Setup
                  </span>
                )}
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-5">
              <div>
                <h3 className="text-lg font-bold text-[#071A3D]">{project.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {project.description}
                </p>
              </div>
              <div className="mt-4 flex items-center justify-between border-t border-[#071A3D]/6 pt-4">
                <span className="text-xs font-semibold text-[#172C79]">
                  {project.scope}
                </span>
                <a
                  href={buildQuickWhatsAppUrl(
                    `Hello AZ SOLUTIONS, I am interested in a setup similar to "${project.title}" (${project.category}). Please share consultation details.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 text-xs font-bold text-[#071A3D] hover:text-[#F7941D]"
                >
                  <MessageCircle className="h-3.5 w-3.5 text-[#25D366]" aria-hidden="true" />
                  <span>Enquire</span>
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </div>
  );
}
