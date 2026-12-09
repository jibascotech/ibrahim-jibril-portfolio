"use client";

import { motion } from "framer-motion";
import { Brain, Code2, Layers, Sparkles } from "lucide-react";
import { SERVICES } from "@/data/portfolio";
import { SectionHeading } from "@/components/SectionHeading";

const SERVICE_ICONS = {
  brain: Brain,
  code: Code2,
  layers: Layers,
  sparkles: Sparkles,
} as const;

export function ServicesSection() {
  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="scroll-mt-20 border-b border-slate-800/70 py-20 sm:py-24"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          id="services-heading"
          eyebrow="Services"
          title="How I can help your team or product"
          description="Practical AI/ML engineering and full-stack Next.js delivery focused on clarity, usability, and maintainable architecture."
        />

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {SERVICES.map((service, idx) => {
            const Icon = SERVICE_ICONS[service.iconName];
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.4, delay: idx * 0.07 }}
                className="glass-panel group rounded-2xl p-6 transition hover:border-blue-500/40"
              >
                <div className="flex items-start gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-violet-500/30 bg-gradient-to-br from-violet-600/20 to-blue-600/20 text-violet-300 transition group-hover:text-white">
                    <Icon className="h-5 w-5" aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {service.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-slate-300">
                      {service.description}
                    </p>
                  </div>
                </div>

                <ul className="mt-5 space-y-2 border-t border-slate-800/80 pt-4">
                  {service.deliverables.map((item) => (
                    <li
                      key={item}
                      className="flex items-center gap-2.5 text-xs text-slate-400 sm:text-sm"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full bg-gradient-to-r from-violet-400 to-blue-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
