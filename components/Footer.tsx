import Link from "next/link";
import {
  ArrowUpRight,
  Download,
  Mail,
  MapPin,
  MessageCircle,
  Terminal,
} from "lucide-react";
import { DEVELOPER_PROFILE, PROJECTS } from "@/data/portfolio";
import { GitHubIcon } from "@/components/GitHubIcon";
import { LinkedInIcon } from "@/components/LinkedInIcon";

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
              <span className="flex flex-col">
                <span className="text-base font-bold tracking-tight">
                  {DEVELOPER_PROFILE.brand}
                </span>
                <span className="text-xs text-slate-400">
                  {DEVELOPER_PROFILE.fullName}
                </span>
              </span>
            </Link>

            <p className="mt-3 max-w-sm text-sm leading-relaxed text-slate-400">
              {DEVELOPER_PROFILE.title} based in{" "}
              <span className="text-slate-200">
                {DEVELOPER_PROFILE.location}
              </span>
              . Building purposeful AI/ML and full-stack software solutions.
            </p>

            <div className="mt-4 flex items-center gap-2 text-xs text-slate-400">
              <MapPin className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
              <span>{DEVELOPER_PROFILE.contact.location}</span>
            </div>

            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <a
                href={DEVELOPER_PROFILE.contact.emailHref}
                aria-label="Send email to Ibrahim Jibril at jibascotech@gmail.com"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-500/40 hover:text-white"
              >
                <Mail className="h-3.5 w-3.5 text-violet-300" aria-hidden="true" />
                <span>Email</span>
              </a>

              <a
                href={DEVELOPER_PROFILE.contact.whatsappHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Chat with Ibrahim Jibril on WhatsApp"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-emerald-500/40 hover:text-white"
              >
                <MessageCircle
                  className="h-3.5 w-3.5 text-emerald-300"
                  aria-hidden="true"
                />
                <span>WhatsApp</span>
              </a>

              <a
                href={DEVELOPER_PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Ibrahim Jibril LinkedIn profile"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-sky-500/40 hover:text-white"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-sky-300" />
                <span>LinkedIn</span>
                <ArrowUpRight
                  className="h-3 w-3 text-slate-400"
                  aria-hidden="true"
                />
              </a>

              <a
                href={DEVELOPER_PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Ibrahim Jibril GitHub profile"
                className="inline-flex items-center gap-1.5 rounded-lg border border-slate-800 bg-slate-900/70 px-3 py-2 text-xs font-medium text-slate-200 transition hover:border-violet-500/40 hover:text-white"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-violet-300" />
                <span>GitHub</span>
                <ArrowUpRight
                  className="h-3 w-3 text-slate-400"
                  aria-hidden="true"
                />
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
                <Link
                  href="/#experience"
                  className="transition hover:text-white"
                >
                  Experience &amp; Education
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
              <li>
                <a
                  href={DEVELOPER_PROFILE.cvPath}
                  download={DEVELOPER_PROFILE.cvDownloadFilename}
                  aria-label="Download Ibrahim Jibril CV PDF"
                  className="inline-flex items-center gap-1.5 text-violet-300 transition hover:text-violet-200"
                >
                  <Download className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Download CV</span>
                </a>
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
            &copy; 2026 {DEVELOPER_PROFILE.fullName} (
            {DEVELOPER_PROFILE.displayName}). Built with Next.js, TypeScript,
            Tailwind CSS &amp; Framer Motion.
          </p>
          <p>
            Reference entries (Samaru Waste &amp; TrustCart) are credited
            strictly as external references without ownership claims.
          </p>
        </div>
      </div>
    </footer>
  );
}
