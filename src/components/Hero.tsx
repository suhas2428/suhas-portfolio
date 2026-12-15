"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Download,
  Mail,
  Sparkles,
} from "lucide-react";
import { aboutData, heroData, siteConfig } from "@/config/portfolio";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";

export function Hero({ ready = true }: { ready?: boolean }) {
  const animateState = ready ? "visible" : "hidden";

  return (
    <section
      id="home"
      className="relative overflow-hidden pt-28 pb-16 sm:pt-32 sm:pb-24 lg:pt-36 lg:pb-24"
    >
      {/* Subtle Background Grid & Electric Blue / Cyan Lighting */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-grid-pattern opacity-50 [mask-image:radial-gradient(ellipse_at_center,black_35%,transparent_80%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/3 h-[480px] w-[680px] -translate-x-1/2 rounded-full bg-blue-600/12 blur-[140px]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-12 h-[380px] w-[380px] rounded-full bg-cyan-500/10 blur-[130px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-8">
          {/* Left Column: Staggered Name -> Role -> Socials -> CTAs -> Stats Strip */}
          <div className="lg:col-span-7">
            {/* Step 1: Greeting & Name reveal */}
            <motion.div
              initial="hidden"
              animate={animateState}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, delay: 0.05, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-blue-500/30 bg-blue-500/10 px-3.5 py-1 text-xs font-medium text-cyan-300 backdrop-blur-md">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-cyan-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-cyan-400" />
                </span>
                <span>{siteConfig.availability}</span>
              </div>

              <p className="text-base font-medium text-slate-400 sm:text-lg">
                Hi, I am
              </p>
              <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-white sm:text-3xl">
                Suhas C
              </p>
            </motion.div>

            {/* Step 2: Role Headline & Supporting Copy */}
            <motion.div
              initial="hidden"
              animate={animateState}
              variants={{
                hidden: { opacity: 0, y: 20 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.55, delay: 0.22, ease: [0.22, 1, 0.36, 1] },
                },
              }}
            >
              <h1 className="mt-2 font-display text-4xl leading-[1.08] font-bold tracking-tight sm:text-5xl lg:text-[3.35rem]">
                <span className="bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-500 bg-clip-text text-transparent">
                  Full Stack Developer
                </span>
                <span className="mt-2 block text-2xl font-semibold text-white/95 sm:text-3xl">
                  Building Digital Experiences That Make an Impact.
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-sm leading-relaxed text-slate-300 sm:text-base">
                {heroData.subheadline}
              </p>

              {/* Professional Badges */}
              <div className="mt-5 flex flex-wrap gap-2">
                {heroData.badges.map((badge) => (
                  <span
                    key={badge}
                    className="inline-flex items-center gap-1.5 rounded-lg border border-white/10 bg-slate-900/70 px-3 py-1.5 text-xs font-medium text-slate-200 backdrop-blur-md"
                  >
                    <Sparkles className="h-3 w-3 text-cyan-400" />
                    <span>{badge}</span>
                  </span>
                ))}
              </div>
            </motion.div>

            {/* Step 3: Circular Social Icons + CTA Buttons */}
            <motion.div
              initial="hidden"
              animate={animateState}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, delay: 0.42, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="mt-7"
            >
              {/* Circular Social Links Row (like reference image) */}
              <div className="flex items-center gap-3">
                <a
                  href={siteConfig.social.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="GitHub profile"
                  title="GitHub"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/70 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                >
                  <GitHubIcon className="h-4 w-4" />
                </a>

                <a
                  href={siteConfig.social.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label="LinkedIn profile"
                  title="LinkedIn"
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/70 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-cyan-400/60 hover:text-white hover:shadow-[0_0_20px_rgba(34,211,238,0.3)]"
                >
                  <LinkedInIcon className="h-4 w-4" />
                </a>

                <a
                  href={`mailto:${siteConfig.email}`}
                  aria-label="Send email to Suhas C"
                  title={siteConfig.email}
                  className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-slate-900/70 text-slate-300 transition-all hover:-translate-y-0.5 hover:border-blue-400/60 hover:text-white hover:shadow-[0_0_20px_rgba(59,130,246,0.3)]"
                >
                  <Mail className="h-4 w-4" />
                </a>
              </div>

              {/* Action Buttons */}
              <div className="mt-6 flex flex-wrap items-center gap-3.5">
                <a
                  href="#contact"
                  className="group inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/30 transition-all hover:-translate-y-0.5 hover:from-blue-500 hover:to-cyan-500 hover:shadow-cyan-500/30 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <span>Hire Me</span>
                  <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </a>

                <a
                  href={siteConfig.resumeUrl}
                  download="Suhas_C_Resume.pdf"
                  className="inline-flex items-center gap-2 rounded-xl border border-white/20 bg-slate-900/50 px-5 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-all hover:-translate-y-0.5 hover:border-cyan-400/50 hover:text-cyan-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-cyan-400"
                >
                  <Download className="h-4 w-4 text-cyan-400" />
                  <span>Download Resume</span>
                </a>

                <a
                  href="#projects"
                  className="inline-flex items-center gap-1.5 px-3 py-3 text-sm font-semibold text-slate-300 transition-colors hover:text-white"
                >
                  <span>Explore My Work</span>
                  <ArrowRight className="h-4 w-4 text-blue-400" />
                </a>
              </div>
            </motion.div>

            {/* Step 4: Horizontal Stats Strip (mirroring reference layout) */}
            <motion.div
              initial="hidden"
              animate={animateState}
              variants={{
                hidden: { opacity: 0, y: 18 },
                visible: {
                  opacity: 1,
                  y: 0,
                  transition: { duration: 0.5, delay: 0.68, ease: [0.22, 1, 0.36, 1] },
                },
              }}
              className="glass-panel mt-9 grid grid-cols-2 divide-y divide-white/10 rounded-2xl sm:grid-cols-4 sm:divide-x sm:divide-y-0"
            >
              {aboutData.stats.map((stat) => (
                <div key={stat.label} className="px-4 py-4 sm:px-5">
                  <p className="font-display text-xl font-bold text-cyan-300 sm:text-2xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-xs font-medium text-slate-400">
                    {stat.label}
                  </p>
                </div>
              ))}
            </motion.div>
          </div>

          {/* Right Column: Circular Dark Disc + Cutout Portrait (animated AFTER name) */}
          <div className="relative flex justify-center lg:col-span-5 lg:justify-end">
            <div className="relative flex h-[385px] w-[305px] items-end justify-center sm:h-[480px] sm:w-[385px] lg:h-[520px] lg:w-[415px]">
              {/* Subtle Electric Blue Glow */}
              <motion.div
                aria-hidden="true"
                initial="hidden"
                animate={animateState}
                variants={{
                  hidden: { opacity: 0, scale: 0.8 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.65, delay: 0.45, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="pointer-events-none absolute bottom-2 h-[305px] w-[305px] rounded-full bg-blue-600/20 blur-3xl sm:h-[385px] sm:w-[385px] lg:h-[415px] lg:w-[415px]"
              />

              {/* Circular Dark Backdrop Disc (exact reference composition) */}
              <motion.div
                aria-hidden="true"
                initial="hidden"
                animate={animateState}
                variants={{
                  hidden: { opacity: 0, scale: 0.82 },
                  visible: {
                    opacity: 1,
                    scale: 1,
                    transition: { duration: 0.65, delay: 0.5, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="absolute bottom-2 h-[305px] w-[305px] rounded-full border border-blue-400/15 bg-gradient-to-b from-[#0e172e] via-[#0a1122] to-[#060a15] shadow-[inset_0_1px_0_rgba(255,255,255,0.08),0_25px_70px_-15px_rgba(37,99,235,0.28)] sm:h-[385px] sm:w-[385px] lg:h-[415px] lg:w-[415px]"
              />

              {/* Cutout Portrait rising cleanly after the name */}
              <motion.div
                initial="hidden"
                animate={animateState}
                variants={{
                  hidden: { opacity: 0, y: 36, scale: 0.96 },
                  visible: {
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transition: { duration: 0.75, delay: 0.68, ease: [0.22, 1, 0.36, 1] },
                  },
                }}
                className="relative z-10 h-full w-full overflow-hidden rounded-b-full"
              >
                <Image
                  src={heroData.portraitSrc}
                  alt={heroData.portraitAlt}
                  fill
                  priority
                  sizes="(max-width: 640px) 305px, (max-width: 1024px) 385px, 415px"
                  className="object-contain object-bottom drop-shadow-[0_18px_36px_rgba(0,0,0,0.65)]"
                />
                {/* Soft bottom gradient fade so suit bottom blends seamlessly into dark canvas */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-[#030712] via-[#030712]/60 to-transparent"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
