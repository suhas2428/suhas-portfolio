"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  CheckCircle2,
  ExternalLink,
  Info,
  X,
} from "lucide-react";
import { GitHubIcon } from "./BrandIcons";
import { projects, type ProjectItem } from "@/config/portfolio";
import { ProjectPreview } from "./ProjectPreview";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <section id="projects" className="relative py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-24 right-0 h-96 w-96 rounded-full bg-blue-600/10 blur-[140px]"
      />

      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Featured Work"
          title="Projects Built for Real-World Impact"
          description="Full-stack web applications and machine learning systems engineered for intelligence, accessibility, and scale."
        />

        <div className="mt-12 grid gap-7 lg:grid-cols-3">
          {projects.map((project, index) => (
            <motion.article
              key={project.id}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.5, delay: index * 0.08 }}
              className="glass-panel glass-panel-hover group flex flex-col justify-between rounded-2xl p-5 sm:p-6"
            >
              <div>
                <div className="transition-transform duration-300 group-hover:scale-[1.01]">
                  <ProjectPreview type={project.previewType} />
                </div>

                <div className="mt-5 flex items-center justify-between gap-2">
                  <span className="rounded-lg border border-blue-500/25 bg-blue-500/10 px-2.5 py-1 font-mono text-[11px] font-medium text-cyan-300">
                    {project.category}
                  </span>
                </div>

                <h3 className="mt-3 font-display text-xl font-bold text-white transition-colors group-hover:text-cyan-200 sm:text-2xl">
                  {project.title}
                </h3>
                <p className="mt-0.5 text-sm font-medium text-blue-400">
                  {project.subtitle}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-300">
                  {project.description}
                </p>

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {project.tech.map((item) => (
                    <span
                      key={item}
                      className="rounded-md border border-white/10 bg-slate-950/70 px-2.5 py-1 font-mono text-[11px] text-slate-300"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="mt-6 flex items-center gap-3 border-t border-white/10 pt-5">
                {project.demoUrl ? (
                  <a
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-cyan-500 sm:text-sm"
                  >
                    <span>View Project</span>
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-xl bg-gradient-to-r from-blue-600 to-blue-500 px-4 py-2.5 text-xs font-semibold text-white shadow-md shadow-blue-600/20 transition-all hover:from-blue-500 hover:to-cyan-500 sm:text-sm"
                  >
                    <span>View Project</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                )}

                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white sm:text-sm"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-slate-900/70 px-4 py-2.5 text-xs font-semibold text-slate-200 transition-colors hover:border-blue-400/50 hover:text-white sm:text-sm"
                  >
                    <GitHubIcon className="h-4 w-4" />
                    <span>GitHub</span>
                  </button>
                )}
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Project Overview & Configurable URL Modal */}
      <AnimatePresence>
        {selectedProject ? (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.96, y: 12 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel relative w-full max-w-xl rounded-2xl p-6 shadow-2xl shadow-blue-950/50 sm:p-8"
            >
              <button
                type="button"
                aria-label="Close project details"
                onClick={() => setSelectedProject(null)}
                className="absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-slate-900/70 text-slate-400 transition-colors hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <span className="rounded-lg border border-blue-500/30 bg-blue-500/10 px-2.5 py-1 font-mono text-xs text-cyan-300">
                {selectedProject.category}
              </span>
              <h3
                id="project-modal-title"
                className="mt-3 font-display text-2xl font-bold text-white"
              >
                {selectedProject.title}
              </h3>
              <p className="text-sm font-medium text-blue-400">
                {selectedProject.subtitle}
              </p>

              <p className="mt-4 text-sm leading-relaxed text-slate-300 sm:text-base">
                {selectedProject.longDescription}
              </p>

              <ul className="mt-5 space-y-2.5">
                {selectedProject.highlights.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-2.5 text-sm text-slate-200"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>

              <div className="mt-5 flex flex-wrap gap-1.5">
                {selectedProject.tech.map((item) => (
                  <span
                    key={item}
                    className="rounded-md border border-white/10 bg-slate-950/70 px-2.5 py-1 font-mono text-xs text-slate-300"
                  >
                    {item}
                  </span>
                ))}
              </div>

              {!selectedProject.demoUrl || !selectedProject.githubUrl ? (
                <div className="mt-6 flex items-start gap-3 rounded-xl border border-blue-500/25 bg-blue-950/35 p-3.5 text-xs leading-relaxed text-slate-300">
                  <Info className="mt-0.5 h-4 w-4 shrink-0 text-cyan-400" />
                  <div>
                    <p className="font-medium text-white">
                      External links are configurable
                    </p>
                    <p className="mt-0.5 text-slate-400">
                      Add your live deployment and repository URLs in{" "}
                      <code className="text-cyan-300">.env.local</code> or{" "}
                      <code className="text-cyan-300">
                        src/config/portfolio.ts
                      </code>{" "}
                      to enable direct external links, or{" "}
                      <a
                        href="#contact"
                        onClick={() => setSelectedProject(null)}
                        className="text-blue-400 underline underline-offset-2 hover:text-cyan-300"
                      >
                        request a walkthrough
                      </a>
                      .
                    </p>
                  </div>
                </div>
              ) : null}
            </motion.div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </section>
  );
}
