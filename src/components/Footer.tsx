"use client";

import React from "react";
import { ArrowUp, Mail } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/components/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function Footer() {
  const { t } = useLanguage();
  const { profile, ui } = portfolioData;

  return (
    <footer className="bg-[#181414] py-10 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col justify-between gap-6 border-b border-white/15 pb-8 md:flex-row md:items-center">
          <div>
            <p className="font-display text-2xl font-bold tracking-[0.12em] uppercase">
              {profile.shortBrand}
            </p>
            <p className="mt-1 text-xs text-white/70">{t(ui.footer.tagline)}</p>
          </div>

          <nav aria-label="Footer Navigation" className="flex flex-wrap gap-x-6 gap-y-2 text-xs font-semibold text-white/80">
            <a href="#about" className="transition hover:text-white">
              {t(ui.nav.about)}
            </a>
            <a href="#skills" className="transition hover:text-white">
              {t(ui.nav.skills)}
            </a>
            <a href="#projects" className="transition hover:text-white">
              {t(ui.nav.projects)}
            </a>
            <a href="#experience" className="transition hover:text-white">
              {t(ui.nav.experience)}
            </a>
            <a href="#contact" className="transition hover:text-white">
              {t(ui.nav.contact)}
            </a>
          </nav>

          <div className="flex items-center gap-2.5">
            <a
              href={profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/85 transition hover:border-white/40 hover:text-white"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/85 transition hover:border-white/40 hover:text-white"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
            <a
              href={`mailto:${profile.email}`}
              aria-label="Email"
              className="flex h-9 w-9 items-center justify-center rounded-lg border border-white/15 bg-white/5 text-white/85 transition hover:border-white/40 hover:text-white"
            >
              <Mail className="h-4 w-4" />
            </a>
          </div>
        </div>

        <div className="mt-6 flex flex-col items-start justify-between gap-4 text-xs text-white/60 sm:flex-row sm:items-center">
          <p>
            © 2026 {profile.name}. {t(ui.footer.rights)}
          </p>
          <a
            href="#top"
            className="inline-flex items-center gap-1.5 font-semibold text-white/80 transition hover:text-white"
          >
            <span>{t(ui.footer.backToTop)}</span>
            <ArrowUp className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>
    </footer>
  );
}
