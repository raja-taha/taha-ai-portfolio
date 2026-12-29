"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import {
  projectCategories,
  type Project,
  type ProjectCategory,
} from "@/data/projects";
import { cn } from "@/lib/utils";

export function ProjectFilters({
  initialProjects,
}: {
  initialProjects: Project[];
}) {
  const [filter, setFilter] = useState<ProjectCategory | "all">("all");

  const filtered = useMemo(
    () =>
      filter === "all"
        ? initialProjects
        : initialProjects.filter((p) => p.category === filter),
    [filter, initialProjects],
  );

  return (
    <div>
      <div
        role="tablist"
        aria-label="Filter projects"
        className="flex flex-wrap gap-2"
      >
        {projectCategories.map((cat) => (
          <button
            key={cat.id}
            role="tab"
            type="button"
            aria-selected={filter === cat.id}
            onClick={() => setFilter(cat.id)}
            className={cn(
              "focus-ring rounded-md border px-4 py-2 text-sm transition",
              filter === cat.id
                ? "border-accent/40 bg-accent-dim text-text"
                : "border-border text-text-muted hover:border-border-strong hover:text-text",
            )}
          >
            {cat.label}
          </button>
        ))}
      </div>

      <ul className="mt-10 space-y-4">
        {filtered.map((project) => (
          <li key={project.slug}>
            <Link
              href={`/projects/${project.slug}`}
              className="group grid gap-6 border border-border bg-bg-elevated/30 p-6 transition hover:border-border-strong hover:bg-bg-soft/40 md:grid-cols-12 md:p-8"
            >
              <div className="md:col-span-2">
                <p className="font-mono text-xs text-text-dim">
                  {project.number}
                </p>
                <p
                  className="mt-2 font-mono text-[11px] uppercase tracking-[0.12em]"
                  style={{ color: project.accent }}
                >
                  {project.categoryLabel}
                </p>
              </div>
              <div className="md:col-span-7">
                <div className="flex items-start justify-between gap-3">
                  <h2 className="text-2xl font-semibold tracking-tight text-text transition group-hover:text-accent">
                    {project.title}
                  </h2>
                  <ArrowUpRight className="mt-1 size-5 text-text-dim transition group-hover:text-accent" />
                </div>
                <p className="mt-3 max-w-2xl text-sm leading-relaxed text-text-muted">
                  {project.summary}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {project.stack.slice(0, 6).map((tech) => (
                    <li
                      key={tech}
                      className="rounded border border-border px-2 py-1 font-mono text-[10px] text-text-dim"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </div>
              <div className="md:col-span-3">
                <div className="relative aspect-[16/10] overflow-hidden rounded border border-border bg-bg">
                  <div
                    className="absolute inset-0 opacity-30"
                    style={{
                      background: `radial-gradient(circle at 40% 30%, ${project.accent}, transparent 60%)`,
                    }}
                  />
                  <div className="absolute inset-0 grid-bg opacity-40" />
                  <div className="absolute inset-x-0 bottom-0 p-3">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-text-dim">
                      Placeholder
                    </p>
                    <p className="text-xs text-text-muted">
                      {project.diagramHint}
                    </p>
                  </div>
                </div>
              </div>
            </Link>
          </li>
        ))}
      </ul>

      {filtered.length === 0 ? (
        <p className="mt-10 text-sm text-text-muted">
          No projects in this category yet.
        </p>
      ) : null}
    </div>
  );
}
