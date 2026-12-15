"use client";

import { motion } from "framer-motion";
import { Award, GraduationCap, ShieldCheck, Trophy } from "lucide-react";
import { achievements, certifications, education } from "@/config/portfolio";
import { SectionHeading } from "./SectionHeading";

export function Credentials() {
  return (
    <section id="credentials" className="relative py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Credentials & Academics"
          title="Certifications, Achievements & Education"
          description="Continuous learning across modern AI, networking, databases, cloud CRM, and competitive programming."
        />

        {/* Education Spotlight Card */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.5 }}
          className="glass-panel mt-12 overflow-hidden rounded-2xl border-blue-500/25 p-6 sm:p-8"
        >
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="flex items-start gap-4">
              <div className="flex h-13 w-13 shrink-0 items-center justify-center rounded-2xl border border-blue-500/35 bg-gradient-to-br from-blue-600/25 to-cyan-500/15 text-cyan-300">
                <GraduationCap className="h-6 w-6" />
              </div>
              <div>
                <span className="font-mono text-xs font-medium tracking-wider text-cyan-400 uppercase">
                  Education
                </span>
                <h3 className="mt-1 font-display text-xl font-bold text-white sm:text-2xl">
                  {education.institution}
                </h3>
                <p className="mt-1 text-sm text-slate-300 sm:text-base">
                  {education.degree}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <div className="rounded-xl border border-white/10 bg-slate-950/70 px-4 py-2.5 text-center">
                <p className="font-mono text-[11px] text-slate-400 uppercase">
                  Duration
                </p>
                <p className="mt-0.5 font-display text-sm font-semibold text-white">
                  {education.period}
                </p>
              </div>
              <div className="rounded-xl border border-cyan-500/30 bg-cyan-500/10 px-4 py-2.5 text-center">
                <p className="font-mono text-[11px] text-cyan-300 uppercase">
                  CGPA
                </p>
                <p className="mt-0.5 font-display text-sm font-bold text-white">
                  {education.cgpa}
                </p>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Certifications & Achievements Split */}
        <div className="mt-8 grid gap-8 lg:grid-cols-12">
          {/* Certifications */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.05 }}
            className="glass-panel rounded-2xl p-6 sm:p-8 lg:col-span-7"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-500/30 bg-blue-500/10 text-blue-400">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-white">
                  Certifications
                </h3>
                <p className="text-xs text-slate-400">
                  Verified technical credentials &amp; industry programs
                </p>
              </div>
            </div>

            <div className="mt-6 grid gap-3 sm:grid-cols-2">
              {certifications.map((cert) => (
                <div
                  key={`${cert.title}-${cert.issuer}`}
                  className="group rounded-xl border border-white/10 bg-slate-950/60 p-4 transition-colors hover:border-blue-500/35"
                >
                  <div className="flex items-start justify-between gap-2">
                    <ShieldCheck className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span className="rounded-md border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[10px] text-slate-400">
                      {cert.year}
                    </span>
                  </div>
                  <h4 className="mt-2.5 text-sm font-semibold leading-snug text-white group-hover:text-cyan-200">
                    {cert.title}
                  </h4>
                  <p className="mt-1 font-mono text-xs text-blue-400">
                    {cert.issuer}
                  </p>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.15 }}
            transition={{ duration: 0.5, delay: 0.12 }}
            className="glass-panel flex flex-col justify-between rounded-2xl p-6 sm:p-8 lg:col-span-5"
          >
            <div>
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-cyan-500/30 bg-cyan-500/10 text-cyan-400">
                  <Trophy className="h-5 w-5" />
                </div>
                <div>
                  <h3 className="font-display text-xl font-bold text-white">
                    Achievements
                  </h3>
                  <p className="text-xs text-slate-400">
                    Competitive programming &amp; Trailhead milestones
                  </p>
                </div>
              </div>

              <ul className="mt-6 space-y-3.5">
                {achievements.map((achievement) => (
                  <li
                    key={achievement}
                    className="flex items-start gap-3 rounded-xl border border-white/10 bg-slate-950/60 p-3.5 text-sm leading-relaxed text-slate-200 transition-colors hover:border-cyan-500/35"
                  >
                    <span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-gradient-to-r from-blue-400 to-cyan-400" />
                    <span>{achievement}</span>
                  </li>
                ))}
              </ul>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
