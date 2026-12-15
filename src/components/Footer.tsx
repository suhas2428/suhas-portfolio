import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "./BrandIcons";
import { siteConfig } from "@/config/portfolio";

export function Footer() {
  const year = 2026;

  return (
    <footer className="border-t border-white/10 bg-[#02050e]">
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-6 px-4 py-10 sm:flex-row sm:px-6 lg:px-8">
        <div className="flex flex-col items-center gap-1 sm:items-start">
          <div className="flex items-center gap-2">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg border border-blue-500/35 bg-blue-500/15 font-display text-xs font-bold text-white">
              SC
            </span>
            <span className="font-display text-sm font-semibold text-white">
              {siteConfig.name}
            </span>
          </div>
          <p className="text-xs text-slate-500">
            &copy; {year} {siteConfig.name}. Crafted with Next.js, TypeScript &amp; Tailwind CSS.
          </p>
        </div>

        <div className="flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-400">
          <a href="#about" className="transition-colors hover:text-white">
            About
          </a>
          <a href="#skills" className="transition-colors hover:text-white">
            Skills
          </a>
          <a href="#projects" className="transition-colors hover:text-white">
            Projects
          </a>
          <a href="#services" className="transition-colors hover:text-white">
            Services
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </div>

        <div className="flex items-center gap-2.5">
          <a
            href={siteConfig.social.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub profile"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-slate-900/60 text-slate-400 transition-colors hover:border-blue-500/40 hover:text-white"
          >
            <GitHubIcon className="h-4 w-4" />
          </a>

          {siteConfig.social.linkedin ? (
            <a
              href={siteConfig.social.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn profile"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-slate-900/60 text-slate-400 transition-colors hover:border-blue-500/40 hover:text-white"
            >
              <LinkedInIcon className="h-4 w-4" />
            </a>
          ) : null}

          <a
            href={`mailto:${siteConfig.email}`}
            aria-label="Email Suhas C"
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/10 bg-slate-900/60 text-slate-400 transition-colors hover:border-blue-500/40 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}
