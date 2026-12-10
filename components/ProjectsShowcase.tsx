"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, Filter, Info } from "lucide-react";
import {
  PROJECTS,
  PROJECT_STATUS_META,
  type ProjectStatus,
} from "@/data/portfolio";
import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";

type FilterValue = "all" | ProjectStatus;

const FILTER_OPTIONS: { value: FilterValue; label: string }[] = [
  { value: "all", label: "All Entries" },
  { value: "ongoing", label: "Ongoing" },
  { value: "planned", label: "Planned" },
  { value: "completed", label: "Completed" },
  { value: "deployed", label: "Deployed" },
  { value: "reference", label: "Reference" },
];

interface ProjectsShowcaseProps {
  showHeader?: boolean;
  showArchiveLink?: boolean;
}

export function ProjectsShowcase({
  showHeader = true,
  showArchiveLink = true,
}: ProjectsShowcaseProps) {
  const [activeFilter, setActiveFilter] = useState<FilterValue>("all");

  const counts = useMemo(() => {
    const map: Record<FilterValue, number> = {
      all: PROJECTS.length,
      ongoing: 0,
      planned: 0,
      completed: 0,
      deployed: 0,
      reference: 0,
    };
    for (const p of PROJECTS) {
      map[p.status] += 1;
    }
    return map;
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeFilter === "all") return PROJECTS;
    return PROJECTS.filter((p) => p.status === activeFilter);
  }, [activeFilter]);

  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="scroll-mt-20 border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        {showHeader ? (
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <SectionHeading
              id="projects-heading"
              eyebrow="Featured Projects"
              title="Portfolio projects & external reference studies"
              description="Distinguishing implemented architectures, planned integrations, and external reference platforms without unverified claims."
            />
            {showArchiveLink ? (
              <Link
                href="/projects"
                className="inline-flex shrink-0 items-center gap-2 self-start rounded-xl border border-slate-700/80 bg-slate-900/80 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-500/50 hover:text-white md:self-auto"
              >
                <span>All Projects View</span>
                <ArrowRight
                  className="h-4 w-4 text-violet-300"
                  aria-hidden="true"
                />
              </Link>
            ) : null}
          </div>
        ) : null}

        <div
          className="mt-8 flex flex-wrap items-center gap-2"
          role="tablist"
          aria-label="Filter projects by status"
        >
          <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-slate-400">
            <Filter className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
            Status:
          </span>
          {FILTER_OPTIONS.map((option) => {
            const isActive = activeFilter === option.value;
            return (
              <button
                key={option.value}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveFilter(option.value)}
                className={`inline-flex items-center gap-2 rounded-xl border px-3.5 py-2 text-xs font-medium transition focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400 ${
                  isActive
                    ? "border-violet-500/60 bg-violet-500/20 text-white shadow-sm shadow-violet-950/40"
                    : "border-slate-800 bg-slate-900/60 text-slate-300 hover:border-slate-700 hover:text-white"
                }`}
              >
                <span>{option.label}</span>
                <span
                  className={`rounded-md px-1.5 py-0.5 font-mono text-[10px] ${
                    isActive
                      ? "bg-violet-400/20 text-violet-100"
                      : "bg-slate-800 text-slate-400"
                  }`}
                >
                  {counts[option.value]}
                </span>
              </button>
            );
          })}
        </div>

        <div className="mt-4 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5 text-xs text-slate-400">
          <div className="flex items-start gap-2">
            <Info
              className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
              aria-hidden="true"
            />
            <p>
              <strong className="font-medium text-slate-200">
                Accuracy &amp; Attribution Policy:
              </strong>{" "}
              Implemented components are separated from planned features (such as
              Cloudinary on WMA TV) and public deployment URLs are not claimed
              unless verified.{" "}
              <strong className="font-medium text-blue-200">
                Samaru Waste
              </strong>{" "}
              and{" "}
              <strong className="font-medium text-blue-200">TrustCart</strong>{" "}
              are listed strictly as external reference projects and are not
              presented as Ibrahim Jibril&apos;s original work.
            </p>
          </div>
        </div>

        {filteredProjects.length > 0 ? (
          <div className="mt-8 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
            {filteredProjects.map((project, idx) => (
              <ProjectCard key={project.slug} project={project} index={idx} />
            ))}
          </div>
        ) : (
          <div className="mt-8 rounded-2xl border border-dashed border-slate-800 bg-slate-900/40 p-10 text-center">
            <p className="text-base font-semibold text-slate-200">
              No entries currently marked as{" "}
              {activeFilter !== "all"
                ? PROJECT_STATUS_META[activeFilter].label
                : ""}
            </p>
            <p className="mx-auto mt-2 max-w-lg text-sm text-slate-400">
              {activeFilter !== "all"
                ? PROJECT_STATUS_META[activeFilter].description
                : ""}{" "}
              Ongoing builds are only promoted to Completed or Deployed once
              verified public links and final benchmarks are confirmed.
            </p>
            <button
              type="button"
              onClick={() => setActiveFilter("all")}
              className="mt-5 rounded-xl border border-violet-500/40 bg-violet-500/15 px-4 py-2 text-xs font-semibold text-violet-200 transition hover:bg-violet-500/25"
            >
              Show All Entries
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
