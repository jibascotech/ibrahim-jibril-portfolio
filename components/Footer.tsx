import Link from "next/link";
import { ArrowUpRight, Terminal } from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { DEVELOPER_PROFILE, PROJECTS } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-slate-800/80 bg-[#05060b]">
      <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <Link
              href="/"
              className="inline-flex items-center gap-2.5 text-slate-50"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/30 bg-gradient-to-br from-violet-600/25 to-blue-600/25 text-violet-300">
                <Terminal className="h-4 w-4" aria-hidden="true" />
              </span>
              <span className="text-base font-bold tracking-tight">
                {DEVELOPER_PROFILE.brand}
              </span>
            </Link>
            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              {DEVELOPER_PROFILE.title}. Building thoughtful AI/ML and
              full-stack web software with transparent project attribution and
              status clarity.
            </p>
            <div className="mt-5 flex flex-wrap items-center gap-3">
              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-slate-800 bg-slate-900/70 px-3.5 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-500/40 hover:text-white"
              >
                <GitHubIcon className="h-4 w-4 text-violet-300" />
                <span>{DEVELOPER_PROFILE.githubHandle}</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-slate-400" aria-hidden="true" />
              </a>
            </div>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Navigation
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm text-slate-400">
              <li>
                <Link href="/#about" className="transition hover:text-white">
                  About Me
                </Link>
              </li>
              <li>
                <Link href="/#skills" className="transition hover:text-white">
                  Technical Skills
                </Link>
              </li>
              <li>
                <Link href="/projects" className="transition hover:text-white">
                  All Projects
                </Link>
              </li>
              <li>
                <Link href="/#experience" className="transition hover:text-white">
                  Experience &amp; Milestones
                </Link>
              </li>
              <li>
                <Link href="/#services" className="transition hover:text-white">
                  Services
                </Link>
              </li>
              <li>
                <Link href="/#contact" className="transition hover:text-white">
                  Contact
                </Link>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold uppercase tracking-widest text-slate-300">
              Portfolio &amp; Reference Entries
            </h3>
            <ul className="mt-4 grid grid-cols-1 gap-2 text-sm text-slate-400 sm:grid-cols-2 md:grid-cols-1">
              {PROJECTS.map((project) => (
                <li key={project.slug}>
                  <Link
                    href={`/projects/${project.slug}`}
                    className="inline-flex items-center gap-2 transition hover:text-white"
                  >
                    <span>{project.title}</span>
                    {project.isReference ? (
                      <span className="rounded border border-blue-500/30 bg-blue-500/10 px-1.5 py-0.5 text-[10px] font-medium text-blue-300">
                        Reference
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-slate-800/80 pt-6 text-xs text-slate-500 sm:flex-row sm:items-center sm:justify-between">
          <p>
            &copy; 2026 {DEVELOPER_PROFILE.displayName}. Built with Next.js,
            TypeScript, Tailwind CSS &amp; Framer Motion.
          </p>
          <p>
            Reference entries (Samaru Waste &amp; TrustCart) are credited as
            external references without ownership claims.
          </p>
        </div>
      </div>
    </footer>
  );
}
