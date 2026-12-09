"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Cpu,
  Layers,
  Sparkles,
  Terminal,
} from "lucide-react";
import { GitHubIcon } from "@/components/GitHubIcon";
import { DEVELOPER_PROFILE, PROJECTS } from "@/data/portfolio";
import { CvDownloadButton } from "@/components/CvDownloadButton";

export function HeroSection() {
  const portfolioCount = PROJECTS.filter((p) => !p.isReference).length;
  const referenceCount = PROJECTS.filter((p) => p.isReference).length;

  return (
    <section
      aria-labelledby="hero-heading"
      className="relative overflow-hidden border-b border-slate-800/70"
    >
      <div
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-40"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -left-32 -top-24 h-96 w-96 rounded-full bg-violet-600/20 blur-[120px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-16 h-96 w-96 rounded-full bg-blue-600/20 blur-[120px]"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-16 sm:px-6 sm:pb-24 sm:pt-24 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200">
              <Sparkles className="h-3.5 w-3.5 text-violet-400" aria-hidden="true" />
              <span>{DEVELOPER_PROFILE.contact.availabilityNote}</span>
            </div>

            <p className="mt-6 font-mono text-sm font-medium text-blue-300">
              Hello, I&apos;m{" "}
              <span className="text-violet-300">{DEVELOPER_PROFILE.displayName}</span>
            </p>

            <h1
              id="hero-heading"
              className="mt-2 text-4xl font-extrabold tracking-tight text-white sm:text-5xl lg:text-6xl"
            >
              <span className="text-gradient">{DEVELOPER_PROFILE.title}</span>
            </h1>

            <p className="mt-5 max-w-2xl text-base leading-relaxed text-slate-300 sm:text-lg">
              {DEVELOPER_PROFILE.tagline}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href="/#projects"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-violet-600 to-blue-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-950/50 transition hover:from-violet-500 hover:to-blue-500 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span>Explore Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-500/50 hover:bg-slate-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span>Contact Me</span>
              </Link>

              <CvDownloadButton variant="secondary" />

              <a
                href={DEVELOPER_PROFILE.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-4 py-3 text-sm font-medium text-slate-300 transition hover:border-violet-500/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <GitHubIcon className="h-4 w-4 text-blue-300" />
                <span>GitHub</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative overflow-hidden rounded-3xl p-6 shadow-2xl shadow-black/50">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl"
                aria-hidden="true"
              />
              <div className="flex items-center justify-between border-b border-slate-800/80 pb-4">
                <div className="flex items-center gap-2.5">
                  <span className="flex h-9 w-9 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                    <Terminal className="h-4 w-4" aria-hidden="true" />
                  </span>
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {DEVELOPER_PROFILE.displayName}
                    </p>
                    <p className="font-mono text-xs text-slate-400">
                      {DEVELOPER_PROFILE.githubHandle}
                    </p>
                  </div>
                </div>
                <span className="rounded-full border border-emerald-500/30 bg-emerald-500/10 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                  Builder Profile
                </span>
              </div>

              <div className="mt-5 space-y-3.5">
                <div className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5">
                  <Cpu
                    className="mt-0.5 h-4 w-4 shrink-0 text-violet-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Core Focus
                    </p>
                    <p className="mt-0.5 text-sm text-slate-200">
                      AI/ML Engineering &amp; Full-Stack Web Applications
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3 rounded-xl border border-slate-800/80 bg-slate-950/60 p-3.5">
                  <Layers
                    className="mt-0.5 h-4 w-4 shrink-0 text-blue-400"
                    aria-hidden="true"
                  />
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                      Active Domains
                    </p>
                    <p className="mt-0.5 text-sm text-slate-200">
                      FinTech Inclusion, Environmental AI, Healthcare Operations,
                      Digital Media &amp; Marketplaces
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-5 grid grid-cols-2 gap-3 border-t border-slate-800/80 pt-5">
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3 text-center">
                  <p className="text-2xl font-bold text-white">
                    {portfolioCount}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Portfolio Entries
                  </p>
                </div>
                <div className="rounded-xl border border-slate-800/80 bg-slate-900/50 p-3 text-center">
                  <p className="text-2xl font-bold text-blue-300">
                    {referenceCount}
                  </p>
                  <p className="mt-0.5 text-xs text-slate-400">
                    Reference Studies
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
