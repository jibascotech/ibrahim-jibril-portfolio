import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { ProjectsShowcase } from "@/components/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects",
  description: `Explore portfolio builds and external reference case studies curated by ${DEVELOPER_PROFILE.displayName}.`,
};

export default function ProjectsPage() {
  return (
    <div className="py-12 sm:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-400 transition hover:text-white"
        >
          <ArrowLeft className="h-4 w-4" aria-hidden="true" />
          <span>Back to Home</span>
        </Link>

        <div className="mt-6 max-w-3xl">
          <p className="font-mono text-xs uppercase tracking-widest text-violet-300">
            Portfolio &amp; Reference Directory
          </p>
          <h1 className="mt-2 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            Projects &amp; Case Studies
          </h1>
          <p className="mt-4 text-base leading-relaxed text-slate-300">
            Every entry below clearly distinguishes ongoing work, planned
            builds, and external reference projects (Samaru Waste and TrustCart)
            with transparent attribution.
          </p>
        </div>
      </div>

      <ProjectsShowcase showHeader={false} showArchiveLink={false} />
    </div>
  );
}
