"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, MapPin, Sparkles } from "lucide-react";
import { DEVELOPER_PROFILE, PROJECTS } from "@/data/portfolio";
import { CvDownloadButton } from "@/components/CvDownloadButton";
import { GitHubIcon } from "@/components/GitHubIcon";
import { LinkedInIcon } from "@/components/LinkedInIcon";

export function HeroSection() {
  const ownProjectsCount = PROJECTS.filter((p) => !p.isReference).length;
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

      <div className="relative mx-auto max-w-6xl px-4 pb-20 pt-14 sm:px-6 sm:pb-24 sm:pt-20 lg:px-8">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: "easeOut" }}
            className="lg:col-span-7"
          >
            <div className="inline-flex flex-wrap items-center gap-2 rounded-full border border-violet-500/30 bg-violet-500/10 px-3.5 py-1.5 text-xs font-medium text-violet-200">
              <Sparkles
                className="h-3.5 w-3.5 text-violet-400"
                aria-hidden="true"
              />
              <span>{DEVELOPER_PROFILE.displayName}</span>
              <span className="text-slate-500" aria-hidden="true">
                ·
              </span>
              <span className="inline-flex items-center gap-1 text-blue-200">
                <MapPin className="h-3 w-3 text-blue-300" aria-hidden="true" />
                {DEVELOPER_PROFILE.location}
              </span>
            </div>

            <p className="mt-6 font-mono text-sm font-medium text-blue-300">
              Hello, I&apos;m{" "}
              <span className="text-white">{DEVELOPER_PROFILE.fullName}</span>{" "}
              <span className="text-slate-400">
                ({DEVELOPER_PROFILE.displayName})
              </span>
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
                <span>View Projects</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>

              <Link
                href="/#contact"
                className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-700/80 bg-slate-900/75 px-5 py-3 text-sm font-semibold text-slate-100 transition hover:border-blue-500/50 hover:bg-slate-800/80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <span>Contact Me</span>
              </Link>

              <CvDownloadButton variant="secondary" />
            </div>

            <div className="mt-6 flex flex-wrap items-center gap-3">
              <a
                href={DEVELOPER_PROFILE.contact.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Ibrahim Jibril GitHub profile"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-violet-500/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <GitHubIcon className="h-3.5 w-3.5 text-blue-300" />
                <span>GitHub</span>
              </a>

              <a
                href={DEVELOPER_PROFILE.contact.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Visit Ibrahim Jibril LinkedIn profile"
                className="inline-flex items-center gap-2 rounded-xl border border-slate-800 bg-slate-950/70 px-3.5 py-2 text-xs font-medium text-slate-300 transition hover:border-blue-500/40 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-violet-400"
              >
                <LinkedInIcon className="h-3.5 w-3.5 text-sky-300" />
                <span>LinkedIn</span>
              </a>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.1, ease: "easeOut" }}
            className="lg:col-span-5"
          >
            <div className="glass-panel relative mx-auto max-w-md overflow-hidden rounded-3xl p-4 shadow-2xl shadow-black/50 sm:p-5">
              <div
                className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-violet-500/20 blur-3xl"
                aria-hidden="true"
              />

              <div className="relative overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950">
                <Image
                  src={DEVELOPER_PROFILE.photo.src}
                  alt={DEVELOPER_PROFILE.photo.alt}
                  width={DEVELOPER_PROFILE.photo.width}
                  height={DEVELOPER_PROFILE.photo.height}
                  priority
                  sizes="(max-width: 768px) 92vw, (max-width: 1024px) 440px, 400px"
                  className="h-auto w-full object-cover object-top"
                />
                <div
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#06070d]/90 via-[#06070d]/35 to-transparent"
                  aria-hidden="true"
                />
                <div className="absolute inset-x-3 bottom-3 flex items-center justify-between gap-2 rounded-xl border border-slate-700/70 bg-[#090d1a]/85 px-3.5 py-2.5 backdrop-blur-md">
                  <div>
                    <p className="text-sm font-semibold text-white">
                      {DEVELOPER_PROFILE.fullName}
                    </p>
                    <p className="font-mono text-[11px] text-violet-300">
                      {DEVELOPER_PROFILE.displayName}
                    </p>
                  </div>
                  <span className="rounded-full border border-emerald-500/35 bg-emerald-500/15 px-2.5 py-1 text-[11px] font-medium text-emerald-300">
                    {ownProjectsCount} Builds · {referenceCount} Refs
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
