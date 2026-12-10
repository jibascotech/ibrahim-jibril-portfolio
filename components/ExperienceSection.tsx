"use client";

import { motion } from "framer-motion";
import { Award, Briefcase, Clock, GraduationCap } from "lucide-react";
import { EXPERIENCE_ITEMS } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const TYPE_ICONS = {
  experience: Briefcase,
  education: GraduationCap,
  certification: Award,
} as const;

export function ExperienceSection() {
  return (
    <section
      id="experience"
      aria-labelledby="experience-heading"
      className="scroll-mt-20 border-b border-slate-800/70 bg-[#080b14]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="experience-heading"
          eyebrow="Experience & Education"
          title="Practical work, education & verified credentials"
          description="Grounded directly in Ibrahim Jibril's verified professional CV across web design, IT & network support, NILEST academic progression, and certifications."
        />

        <div className="mt-12 space-y-5">
          {EXPERIENCE_ITEMS.map((item, idx) => {
            const Icon = TYPE_ICONS[item.type];
            return (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-panel rounded-2xl border-violet-500/20 p-6 transition hover:border-violet-500/40"
              >
                <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                  <div className="flex items-start gap-4">
                    <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-violet-500/15 text-violet-300">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </span>
                    <div>
                      <h3 className="text-lg font-semibold text-white">
                        {item.role}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-slate-300">
                        {item.organization}
                      </p>
                    </div>
                  </div>

                  <span className="inline-flex items-center gap-1.5 self-start rounded-full border border-slate-700/80 bg-slate-900/80 px-3 py-1 font-mono text-xs text-slate-300">
                    <Clock
                      className="h-3.5 w-3.5 text-blue-300"
                      aria-hidden="true"
                    />
                    {item.period}
                  </span>
                </div>

                <p className="mt-4 text-sm leading-relaxed text-slate-400">
                  {item.description}
                </p>

                <div className="mt-4 flex flex-wrap gap-2">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-lg border border-slate-800 bg-slate-900/90 px-2.5 py-1 text-xs text-slate-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
