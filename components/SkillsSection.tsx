"use client";

import { motion } from "framer-motion";
import { Code2, Cpu, Globe2 } from "lucide-react";
import { SKILL_GROUPS } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const GROUP_ICONS = {
  "ai-ml": Cpu,
  fullstack: Code2,
  domains: Globe2,
} as const;

export function SkillsSection() {
  return (
    <section
      id="skills"
      aria-labelledby="skills-heading"
      className="scroll-mt-20 border-b border-slate-800/70 bg-[#080b14]/60 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="skills-heading"
          eyebrow="Technical Skills"
          title="Verified engineering capabilities & domain focus"
          description="Core web stack and AI/ML application areas, keeping unverified tools clearly marked as placeholders."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-3">
          {SKILL_GROUPS.map((group, idx) => {
            const Icon =
              GROUP_ICONS[group.id as keyof typeof GROUP_ICONS] ?? Code2;
            return (
              <motion.div
                key={group.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.08 }}
                className="glass-panel flex flex-col rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-gradient-to-br from-violet-500/20 to-blue-500/20 text-blue-300">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <h3 className="text-lg font-semibold text-white">
                    {group.title}
                  </h3>
                </div>

                <p className="mt-3 text-sm leading-relaxed text-slate-400">
                  {group.description}
                </p>

                <ul className="mt-5 space-y-3 border-t border-slate-800/80 pt-5">
                  {group.items.map((item) => (
                    <li
                      key={item.name}
                      className={`rounded-xl border p-3 ${
                        item.isPlaceholder
                          ? "border-dashed border-amber-500/30 bg-amber-500/5"
                          : "border-slate-800/90 bg-slate-950/60"
                      }`}
                    >
                      <p
                        className={`text-sm font-medium ${
                          item.isPlaceholder ? "text-amber-200" : "text-slate-100"
                        }`}
                      >
                        {item.name}
                      </p>
                      {item.note ? (
                        <p className="mt-1 text-xs text-slate-400">
                          {item.note}
                        </p>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
