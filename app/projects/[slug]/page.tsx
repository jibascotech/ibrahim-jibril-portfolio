import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Clock,
  Info,
  MapPin,
  ShieldAlert,
} from "lucide-react";
import {
  DEVELOPER_PROFILE,
  PROJECTS,
  getProjectBySlug,
} from "@/data/portfolio";
import { StatusBadge } from "@/components/StatusBadge";
import { GitHubIcon } from "@/components/GitHubIcon";

export function generateStaticParams() {
  return PROJECTS.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/projects/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project Not Found",
    };
  }

  return {
    title: project.title,
    description: project.summary,
    openGraph: {
      title: `${project.title} | ${DEVELOPER_PROFILE.displayName}`,
      description: project.summary,
      type: "article",
    },
  };
}

export default async function ProjectDetailPage({
  params,
}: PageProps<"/projects/[slug]">) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const previousProject =
    currentIndex > 0 ? PROJECTS[currentIndex - 1] : null;
  const nextProject =
    currentIndex < PROJECTS.length - 1 ? PROJECTS[currentIndex + 1] : null;

  return (
    <article className="relative overflow-hidden py-12 sm:py-16">
      <div
        className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-violet-600/15 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-20 h-80 w-80 rounded-full bg-blue-600/15 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 text-xs font-medium text-slate-400 sm:text-sm"
        >
          <Link href="/" className="transition hover:text-white">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <Link href="/projects" className="transition hover:text-white">
            Projects
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-violet-300">{project.title}</span>
        </nav>

        <header
          className={`mt-6 overflow-hidden rounded-3xl border border-slate-800 bg-gradient-to-br ${project.accentFrom} ${project.accentTo} via-[#0d1224] p-7 sm:p-10`}
        >
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="rounded-full border border-slate-700/80 bg-slate-950/70 px-3 py-1 text-xs font-medium text-slate-200">
              {project.category}
            </span>
            <StatusBadge status={project.status} />
          </div>

          <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-white sm:text-5xl">
            {project.title}
          </h1>

          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-200 sm:text-lg">
            {project.summary}
          </p>

          {project.caseStudyLocation ? (
            <div className="mt-5 inline-flex items-center gap-2 rounded-xl border border-sky-500/30 bg-sky-500/10 px-3.5 py-2 text-xs font-medium text-sky-200 sm:text-sm">
              <MapPin className="h-4 w-4 text-sky-300" aria-hidden="true" />
              <span>Case-Study Location: {project.caseStudyLocation}</span>
            </div>
          ) : null}

          <div className="mt-7 flex flex-wrap items-center gap-3">
            {project.externalUrl ? (
              <a
                href={project.externalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-violet-950/40 transition hover:from-violet-500 hover:to-blue-500"
              >
                <span>{project.externalUrlLabel ?? "Visit External Reference"}</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
            ) : null}

            {project.githubUrl ? (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-700/80 bg-slate-950/75 px-4 py-2.5 text-sm font-medium text-slate-200 transition hover:border-violet-500/50 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-violet-300" />
                <span>GitHub ({DEVELOPER_PROFILE.contact.githubHandle})</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>
            ) : null}

            <Link
              href="/projects"
              className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-900/70 px-4 py-2.5 text-sm font-medium text-slate-300 transition hover:border-slate-700 hover:text-white"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All Projects</span>
            </Link>
          </div>
        </header>

        {project.isReference ? (
          <div
            role="note"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-blue-500/35 bg-blue-500/10 p-5 text-sm leading-relaxed text-blue-100"
          >
            <ShieldAlert
              className="mt-0.5 h-5 w-5 shrink-0 text-blue-300"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-white">
                External Reference Attribution Notice
              </p>
              <p className="mt-1 text-blue-200">{project.ownershipNote}</p>
            </div>
          </div>
        ) : (
          <div
            role="note"
            className="mt-6 flex items-start gap-3 rounded-2xl border border-slate-800 bg-slate-900/60 p-5 text-sm leading-relaxed text-slate-300"
          >
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-violet-300"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-white">Project Status Note</p>
              <p className="mt-1 text-slate-400">{project.statusNote}</p>
            </div>
          </div>
        )}

        <div className="mt-8 grid gap-6 md:grid-cols-12">
          <section className="glass-panel rounded-2xl p-6 md:col-span-7">
            <h2 className="text-xl font-bold text-white">Project Overview</h2>
            <p className="mt-3 text-sm leading-relaxed text-slate-300 sm:text-base">
              {project.overview}
            </p>

            <div className="mt-6 border-t border-slate-800/80 pt-5">
              <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-400">
                {project.stackLabel}
              </h3>
              <div className="mt-3 flex flex-wrap gap-2">
                {project.conceptsAndStack.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-slate-800 bg-slate-950/80 px-3 py-1.5 text-xs font-medium text-slate-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>

            <div className="mt-6 grid gap-4 border-t border-slate-800/80 pt-5 sm:grid-cols-2">
              <div>
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-emerald-300">
                  <CheckCircle2 className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Implemented / Documented</span>
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-300">
                  {project.implementedFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-emerald-400"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h3 className="flex items-center gap-1.5 text-xs font-semibold uppercase tracking-widest text-amber-300">
                  <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Planned / Pending Verification</span>
                </h3>
                <ul className="mt-2.5 space-y-2 text-xs leading-relaxed text-slate-400">
                  {project.plannedFeatures.map((feat) => (
                    <li key={feat} className="flex items-start gap-2">
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400"
                        aria-hidden="true"
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </section>

          <aside className="glass-panel rounded-2xl p-6 md:col-span-5">
            <h2 className="text-xl font-bold text-white">Verified Details</h2>
            <dl className="mt-4 space-y-3.5">
              {project.highlights.map((item) => (
                <div
                  key={item.label}
                  className={`rounded-xl border p-3.5 ${
                    item.isPlanned
                      ? "border-dashed border-amber-500/30 bg-amber-500/[0.04]"
                      : "border-slate-800/90 bg-slate-950/65"
                  }`}
                >
                  <dt className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    {item.label}
                  </dt>
                  <dd
                    className={`mt-1 text-sm ${
                      item.isPlanned ? "text-amber-200" : "text-slate-100"
                    }`}
                  >
                    {item.value}
                  </dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>

        <nav
          aria-label="Adjacent project navigation"
          className="mt-10 grid gap-4 border-t border-slate-800/80 pt-8 sm:grid-cols-2"
        >
          {previousProject ? (
            <Link
              href={`/projects/${previousProject.slug}`}
              className="glass-panel group flex items-center justify-between rounded-2xl p-5 transition hover:border-violet-500/40"
            >
              <div>
                <span className="text-xs text-slate-400">Previous Entry</span>
                <p className="mt-1 font-semibold text-white group-hover:text-violet-200">
                  {previousProject.title}
                </p>
              </div>
              <ArrowLeft
                className="h-4 w-4 text-slate-400 transition group-hover:-translate-x-0.5 group-hover:text-violet-300"
                aria-hidden="true"
              />
            </Link>
          ) : (
            <div />
          )}

          {nextProject ? (
            <Link
              href={`/projects/${nextProject.slug}`}
              className="glass-panel group flex items-center justify-between rounded-2xl p-5 transition hover:border-violet-500/40"
            >
              <div>
                <span className="text-xs text-slate-400">Next Entry</span>
                <p className="mt-1 font-semibold text-white group-hover:text-violet-200">
                  {nextProject.title}
                </p>
              </div>
              <ArrowRight
                className="h-4 w-4 text-slate-400 transition group-hover:translate-x-0.5 group-hover:text-violet-300"
                aria-hidden="true"
              />
            </Link>
          ) : null}
        </nav>
      </div>
    </article>
  );
}
