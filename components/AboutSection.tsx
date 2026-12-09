"use client";

import { motion } from "framer-motion";
import { CheckCircle2, Compass, ShieldCheck } from "lucide-react";
import { DEVELOPER_PROFILE } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const PRINCIPLES = [
  {
    icon: Compass,
    title: "Impact-Driven Engineering",
    description:
      "Focusing software on practical challenges including financial inclusion, waste classification & sustainability, pharmacy inventory workflows, and inclusive digital media.",
  },
  {
    icon: CheckCircle2,
    title: "Full-Stack Execution",
    description:
      "Combining AI/ML product thinking with modern TypeScript, React, Next.js App Router, and responsive dark-mode interface architecture.",
  },
  {
    icon: ShieldCheck,
    title: "Transparent Attribution",
    description:
      "Maintaining clear separation between personal portfolio builds, ongoing case studies, planned concepts, and external reference projects.",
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
          <div className="lg:col-span-6">
            <SectionHeading
              id="about-heading"
              eyebrow="About Me"
              title={`Engineering purposeful software as ${DEVELOPER_PROFILE.displayName}`}
              description="Building at the intersection of applied AI/ML and modern full-stack web development."
            />

            <motion.div
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.2 }}
              transition={{ duration: 0.45, delay: 0.08 }}
              className="mt-6 space-y-4 text-sm leading-relaxed text-slate-300 sm:text-base"
            >
              <p>
                As an <strong className="font-semibold text-white">{DEVELOPER_PROFILE.title}</strong>,
                my work centers on translating complex domain needs—from sustainable business
                credit evaluation and environmental waste classification to pharmacy inventory
                systems and digital storytelling—into clean, dependable web software.
              </p>
              <p>
                In initiatives like <span className="text-violet-300">EcoVision AI</span>,
                design decisions are grounded in concrete local context such as{" "}
                <span className="text-slate-100">Palladan, Zaria, Kaduna State, Nigeria</span>,
                ensuring technical workflows align with real community environments.
              </p>
              <p className="rounded-xl border border-slate-800/90 bg-slate-900/50 p-3.5 text-xs text-slate-400">
                Profile details such as verified location ({DEVELOPER_PROFILE.contact.locationPlaceholder})
                and direct email ({DEVELOPER_PROFILE.contact.emailPlaceholder}) are marked as
                placeholders until finalized.
              </p>
            </motion.div>
          </div>

          <div className="grid gap-4 lg:col-span-6">
            {PRINCIPLES.map((item, idx) => {
              const Icon = item.icon;
              return (
                <motion.div
                  key={item.title}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.4, delay: idx * 0.08 }}
                  className="glass-panel rounded-2xl p-5 transition hover:border-violet-500/35"
                >
                  <div className="flex items-start gap-4">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-base font-semibold text-white">
                        {item.title}
                      </h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
