"use client";

import { useState } from "react";
import ProjectCard from "@/components/ProjectCard";
import type { Project } from "@/lib/projects";

type FilterKey = "all" | "web" | "ml-control" | "embedded";

const filters: { key: FilterKey; label: string }[] = [
  { key: "all", label: "All Projects" },
  { key: "web", label: "Web & Product" },
  { key: "ml-control", label: "ML & Control" },
  { key: "embedded", label: "Embedded & IoT" },
];

function matchesFilter(project: Project, filter: FilterKey): boolean {
  if (filter === "all") return true;
  if (filter === "web") return project.category.includes("PRODUCT");
  if (filter === "ml-control") {
    return (
      project.category.includes("MACHINE LEARNING") ||
      project.category.includes("CONTROL")
    );
  }
  return project.category.includes("EMBEDDED");
}

export default function WorkArchive({ projects }: { projects: Project[] }) {
  const [activeFilter, setActiveFilter] = useState<FilterKey>("all");
  const filtered = projects.filter((p) => matchesFilter(p, activeFilter));

  return (
    <div>
      <div className="mb-10 flex flex-wrap items-center justify-between gap-4 border-y border-[var(--line)] py-4">
        <div
          role="tablist"
          aria-label="Filter projects by discipline"
          className="flex flex-wrap items-center gap-2"
        >
          {filters.map((filter) => {
            const selected = activeFilter === filter.key;
            const count = projects.filter((p) =>
              matchesFilter(p, filter.key)
            ).length;
            return (
              <button
                key={filter.key}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActiveFilter(filter.key)}
                className={`mono inline-flex min-h-[36px] cursor-pointer items-center gap-2 rounded-[3px] border px-3.5 text-[11px] tracking-[0.08em] uppercase transition-colors ${
                  selected
                    ? "border-[var(--text)] bg-[var(--text)] font-medium text-[var(--bg)]"
                    : "border-[var(--line)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--line-strong)] hover:text-[var(--text)]"
                }`}
              >
                <span>{filter.label}</span>
                <span
                  className={selected ? "opacity-70" : "text-[var(--dim)]"}
                >
                  {String(count).padStart(2, "0")}
                </span>
              </button>
            );
          })}
        </div>

        <p className="mono text-[11px] tracking-[0.12em] text-[var(--dim)] uppercase">
          Showing {String(filtered.length).padStart(2, "0")} of{" "}
          {String(projects.length).padStart(2, "0")}
        </p>
      </div>

      <div className="grid gap-6 md:grid-cols-2">
        {filtered.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
    </div>
  );
}
