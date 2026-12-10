"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  MapPin,
  ShieldAlert,
} from "lucide-react";
import type { ProjectEntry } from "@/data/portfolio";
import { StatusBadge } from "@/components/StatusBadge";

interface ProjectCardProps {
  project: ProjectEntry;
  index: number;
}

export function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.4, delay: Math.min(index * 0.05, 0.25) }}
      className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-800/90 bg-[#0b0f1c]/90 transition-all duration-300 hover:-translate-y-1 hover:border-violet-500/45 hover:shadow-xl hover:shadow-violet-950/30"
    >
      <div
        className={`relative border-b border-slate-800/80 bg-gradient-to-br ${project.accentFrom} ${project.accentTo} via-[#0d1224] p-5`}
      >
        <div className="flex flex-wrap items-center justify-between gap-2">
          <span className="text-xs font-medium tracking-wide text-slate-300">
            {project.category}
          </span>
          <StatusBadge status={project.status} />
        </div>

        <h3 className="mt-4 text-xl font-bold tracking-tight text-white transition group-hover:text-violet-200">
          <Link
            href={`/projects/${project.slug}`}
            className="focus-visible:outline-none focus-visible:underline"
          >
            {project.title}
          </Link>
        </h3>

        {project.caseStudyLocation ? (
          <p className="mt-2 inline-flex items-center gap-1.5 rounded-md border border-slate-700/70 bg-slate-950/60 px-2.5 py-1 text-xs text-sky-200">
            <MapPin className="h-3.5 w-3.5 text-sky-400" aria-hidden="true" />
            <span>Case study: {project.caseStudyLocation}</span>
          </p>
        ) : null}
      </div>

      <div className="flex flex-1 flex-col justify-between p-5">
        <div>
          <p className="text-sm leading-relaxed text-slate-300">
            {project.summary}
          </p>

          {project.isReference ? (
            <div className="mt-4 flex items-start gap-2 rounded-xl border border-blue-500/25 bg-blue-500/10 p-3 text-xs leading-relaxed text-blue-200">
              <ShieldAlert
                className="mt-0.5 h-4 w-4 shrink-0 text-blue-300"
                aria-hidden="true"
              />
              <span>
                External reference project. Not presented as Ibrahim
                Jibril&apos;s original work.
              </span>
            </div>
          ) : null}

          <div className="mt-4">
            <p className="mb-2 text-[11px] font-semibold uppercase tracking-wider text-slate-500">
              {project.stackLabel}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {project.conceptsAndStack.map((item) => (
                <span
                  key={item}
                  className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-xs text-slate-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-slate-800/80 pt-4">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition hover:text-violet-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
          >
            <BookOpen className="h-4 w-4" aria-hidden="true" />
            <span>Project Details</span>
            <ArrowRight
              className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>

          {project.externalUrl ? (
            <a
              href={project.externalUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.externalUrlLabel ?? "Reference link"} for ${project.title}`}
              className="inline-flex items-center gap-1 rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-200 transition hover:border-blue-400/60 hover:bg-blue-500/20"
            >
              <span>{project.externalUrlLabel ?? "Reference Link"}</span>
              <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          ) : null}
        </div>
      </div>
    </motion.article>
  );
}
