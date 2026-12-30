"use client";

import { useState } from "react";

import { ProjectsStack } from "@/components/sections/ProjectsStack";
import { PROJECT_CATEGORIES, type PortfolioProject } from "@/lib/projects-data";
import { ROUTES } from "@/lib/navigation";

interface ProjectsFilterGridProps {
  projects: PortfolioProject[];
}

export function ProjectsFilterGrid({ projects }: ProjectsFilterGridProps) {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered =
    selectedCategory === "All"
      ? projects
      : projects.filter((proj) => proj.category === selectedCategory);

  return (
    <div>
      <div className="filter-pills-row" role="tablist" aria-label="Filter projects by sector">
        {PROJECT_CATEGORIES.map((category) => (
          <button
            key={category}
            type="button"
            role="tab"
            aria-selected={selectedCategory === category}
            className={`filter-pill-btn${selectedCategory === category ? " is-active" : ""}`}
            onClick={() => setSelectedCategory(category)}
          >
            {category}
          </button>
        ))}
      </div>

      <ProjectsStack
        projects={filtered}
        linkHref={ROUTES.contact}
        linkVerb="Enquire about"
        mediaChamfer="both-lg"
      />
    </div>
  );
}
