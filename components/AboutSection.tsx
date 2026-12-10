"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  ArrowRight,
  CheckCircle2,
  Compass,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const HIGHLIGHTS = [
  {
    icon: Compass,
    title: "Purpose-Driven Engineering",
    description:
      "Focusing software on financial inclusion (GreenCredit AI), environmental sustainability (EcoVision AI), digital media (WMA TV), and pharmacy operations (M-Care MCPMS).",
  },
  {
    icon: CheckCircle2,
    title: "Core Stack & Craft",
    description:
      "Python, PHP, JavaScript, TypeScript, React, Next.js, FastAPI, MySQL, PostgreSQL, Neon, Git, and GitHub.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Attribution",
    description:
      "Clearly distinguishing implemented systems, planned integrations, and external reference case studies.",
  },
];

export function AboutSection() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="scroll-mt-20 border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.45 }}
            className="space-y-5 lg:col-span-5"
          >
            <div className="glass-panel overflow-hidden rounded-3xl p-4">
              <div className="overflow-hidden rounded-2xl border border-slate-800/90 bg-slate-950">
                <Image
                  src={DEVELOPER_PROFILE.photo.src}
                  alt={DEVELOPER_PROFILE.photo.alt}
                  width={DEVELOPER_PROFILE.photo.width}
                  height={DEVELOPER_PROFILE.photo.height}
                  sizes="(max-width: 1024px) 92vw, 420px"
                  className="h-auto w-full object-cover object-top"
                />
              </div>
              <div className="mt-4 flex flex-wrap items-center justify-between gap-2 px-1">
                <div>
                  <p className="text-base font-bold text-white">
                    {DEVELOPER_PROFILE.fullName}
                  </p>
                  <p className="text-xs font-medium text-violet-300">
                    {DEVELOPER_PROFILE.title}
                  </p>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 text-xs text-slate-300">
                  <MapPin className="h-3.5 w-3.5 text-blue-300" aria-hidden="true" />
                  {DEVELOPER_PROFILE.location}
                </span>
              </div>
            </div>

            <div className="grid gap-3.5">
              {HIGHLIGHTS.map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="glass-panel rounded-2xl p-4 transition hover:border-violet-500/35"
                  >
                    <div className="flex items-start gap-3.5">
                      <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                        <Icon className="h-4 w-4" aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="text-sm font-semibold text-white">
                          {item.title}
                        </h3>
                        <p className="mt-1 text-xs leading-relaxed text-slate-400">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </motion.div>

          <div className="lg:col-span-7">
            <SectionHeading
              id="about-heading"
              eyebrow="About Me"
              title={`${DEVELOPER_PROFILE.fullName} — ${DEVELOPER_PROFILE.title}`}
              description={`Based in ${DEVELOPER_PROFILE.location} · Languages: ${DEVELOPER_PROFILE.languages.join(" & ")}`}
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-6 space-y-4 text-[15px] leading-relaxed text-slate-300 sm:text-base"
            >
              {DEVELOPER_PROFILE.professionalStatement.map((paragraph, idx) => {
                const isClosingMotto =
                  idx === DEVELOPER_PROFILE.professionalStatement.length - 1;
                return (
                  <p
                    key={idx}
                    className={
                      isClosingMotto
                        ? "rounded-xl border border-violet-500/25 bg-gradient-to-r from-violet-500/10 to-blue-500/10 px-4 py-3 font-medium text-violet-200"
                        : undefined
                    }
                  >
                    {paragraph}
                  </p>
                );
              })}
            </motion.div>

            <div className="mt-8 rounded-2xl border border-slate-800/90 bg-slate-900/50 p-5">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-slate-200">
                Portfolio Introduction
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-400">
                Below, you can inspect individual builds across FinTech &amp; AI
                (<span className="text-slate-200">GreenCredit AI</span>),
                environmental management rooted in a{" "}
                <span className="text-slate-200">
                  Palladan, Zaria, Kaduna State, Nigeria
                </span>{" "}
                case study (<span className="text-slate-200">EcoVision AI</span>),
                women&apos;s digital publishing (
                <span className="text-slate-200">WMA TV / She Speaks Power</span>
                ), and pharmacy inventory operations (
                <span className="text-slate-200">M-Care MCPMS</span>), alongside
                clearly labeled external reference projects.
              </p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Link
                  href="/#projects"
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-violet-300 transition hover:text-violet-200"
                >
                  <span>Explore Featured Projects</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
