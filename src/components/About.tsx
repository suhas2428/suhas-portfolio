"use client";

import { motion } from "framer-motion";
import { aboutData } from "@/config/portfolio";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-center lg:gap-16">
          {/* Narrative */}
          <div className="lg:col-span-7">
            <SectionHeading eyebrow="About" title={aboutData.heading} />

            <motion.div
              initial={{ opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.5, delay: 0.08 }}
              className="mt-8 space-y-5 text-base leading-relaxed text-slate-300 sm:text-lg"
            >
              {aboutData.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </motion.div>
          </div>

          {/* Key Statistics */}
          <div className="lg:col-span-5">
            <div className="grid grid-cols-2 gap-4 sm:gap-5">
              {aboutData.stats.map((stat, index) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: index * 0.07 }}
                  className="glass-panel glass-panel-hover group relative overflow-hidden rounded-2xl p-6"
                >
                  <div
                    aria-hidden="true"
                    className="absolute -top-10 -right-10 h-24 w-24 rounded-full bg-blue-500/10 blur-2xl transition-opacity group-hover:bg-cyan-400/20"
                  />
                  <p className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
                    <span className="bg-gradient-to-r from-white via-blue-100 to-cyan-300 bg-clip-text text-transparent">
                      {stat.value}
                    </span>
                  </p>
                  <p className="mt-2 text-xs font-medium leading-snug text-slate-400 sm:text-sm">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
