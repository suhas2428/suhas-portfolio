"use client";

import { motion } from "framer-motion";
import { Briefcase, Calendar, CheckCircle2 } from "lucide-react";
import { experiences } from "@/config/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Experience() {
  return (
    <section id="experience" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Industry Experience & Training"
          description="Hands-on full-stack software engineering and exposure to enterprise technology operations."
        />

        <div className="relative mt-14">
          {/* Vertical Timeline Spine */}
          <div
            aria-hidden="true"
            className="absolute top-2 bottom-2 left-4 w-px bg-gradient-to-b from-blue-500 via-cyan-400/60 to-transparent sm:left-6"
          />

          <div className="space-y-8">
            {experiences.map((exp, index) => (
              <motion.article
                key={`${exp.company}-${exp.period}`}
                initial={{ opacity: 0, y: 22 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative pl-12 sm:pl-16"
              >
                {/* Timeline Marker */}
                <div
                  aria-hidden="true"
                  className="absolute top-7 left-1.5 flex h-5 w-5 items-center justify-center rounded-full border border-cyan-400/60 bg-[#030712] shadow-[0_0_16px_rgba(34,211,238,0.45)] sm:left-3.5"
                >
                  <span className="h-2 w-2 rounded-full bg-cyan-400" />
                </div>

                <div className="glass-panel glass-panel-hover rounded-2xl p-6 sm:p-8">
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
                    <div>
                      <div className="inline-flex items-center gap-2 rounded-lg border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 text-xs font-medium text-blue-300">
                        <Briefcase className="h-3.5 w-3.5" />
                        <span>{exp.type}</span>
                      </div>
                      <h3 className="mt-3 font-display text-xl font-bold text-white sm:text-2xl">
                        {exp.company}
                      </h3>
                      <p className="mt-1 text-base font-medium text-cyan-300">
                        {exp.role}
                      </p>
                    </div>

                    <div className="inline-flex shrink-0 items-center gap-2 rounded-xl border border-white/10 bg-slate-950/70 px-3.5 py-2 font-mono text-xs text-slate-300">
                      <Calendar className="h-3.5 w-3.5 text-blue-400" />
                      <span>{exp.period}</span>
                    </div>
                  </div>

                  <ul className="mt-6 space-y-3">
                    {exp.highlights.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-3 text-sm leading-relaxed text-slate-300 sm:text-base"
                      >
                        <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                    {exp.stack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-white/10 bg-white/5 px-3 py-1 font-mono text-xs text-slate-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
