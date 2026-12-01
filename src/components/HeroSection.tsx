"use client";

import React from "react";
import { ArrowDownRight, FileDown, MapPin, Sparkles } from "lucide-react";
import { SafeImage } from "@/components/SafeImage";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/components/LanguageContext";
import { portfolioData } from "@/data/portfolio";

interface HeroSectionProps {
  onOpenCvModal: () => void;
}

export function HeroSection({ onOpenCvModal }: HeroSectionProps) {
  const { t } = useLanguage();
  const { profile, ui } = portfolioData;

  return (
    <section
      id="top"
      className="editorial-crimson-surface editorial-grid-dark relative overflow-hidden border-b border-white/15 text-white"
    >
      {/* Subtle decorative radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 -right-24 h-80 w-80 rounded-full bg-white/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -left-24 h-80 w-80 rounded-full bg-[#5C0B10]/80 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8 lg:py-20">
        {/* Editorial Magazine Masthead Row */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-white/20 pb-5">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-1.5 backdrop-blur-xs">
            <span className="h-2 w-2 animate-pulse rounded-full bg-emerald-300" />
            <span className="text-xs font-semibold tracking-wide text-white">
              {t(profile.statusBadge)}
            </span>
          </div>

          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.18em] text-white/80 uppercase">
            <MapPin className="h-3.5 w-3.5 text-white/90" />
            <span>{t(profile.location)}</span>
          </div>
        </div>

        {/* Main Editorial Split */}
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Content Column */}
          <div className="space-y-6 lg:col-span-7">
            <div className="space-y-2">
              <p className="font-serif text-xl italic text-white/90 sm:text-2xl">
                {t(profile.heroDisplayAccent)}
              </p>
              <h1 className="font-display text-5xl leading-[0.95] font-bold tracking-tight text-white uppercase sm:text-6xl lg:text-7xl">
                {t(profile.heroDisplayTitle)}
              </h1>
            </div>

            <div className="border-l-2 border-white/40 pl-4 sm:pl-5">
              <p className="text-xs font-bold tracking-[0.2em] text-white/75 uppercase">
                {profile.brandSublabel}
              </p>
              <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-white sm:text-3xl">
                {profile.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed font-medium text-white/90 sm:text-base">
                {t(profile.roleHeadline)}
              </p>
            </div>

            <p className="max-w-2xl text-sm leading-relaxed text-white/85 sm:text-base">
              {t(profile.heroSummary)}
            </p>

            {/* Primary & Secondary CTAs */}
            <div className="flex flex-wrap items-center gap-3 pt-1">
              <a
                href="#projects"
                className="inline-flex items-center gap-2 rounded-lg bg-white px-5 py-3 text-sm font-bold text-[#7A1118] shadow-md transition hover:bg-[#FBF7F4]"
              >
                <span>{t(ui.hero.exploreProjects)}</span>
                <ArrowDownRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onOpenCvModal}
                className="inline-flex items-center gap-2 rounded-lg border border-white/35 bg-[#5C0B10]/80 px-5 py-3 text-sm font-bold text-white transition hover:border-white hover:bg-[#5C0B10]"
              >
                <FileDown className="h-4 w-4" />
                <span>{t(ui.hero.downloadCv)}</span>
              </button>

              <a
                href={profile.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <GithubIcon className="h-4 w-4" />
                <span>GitHub</span>
              </a>

              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg border border-white/25 bg-white/10 px-4 py-3 text-sm font-semibold text-white transition hover:bg-white/20"
              >
                <LinkedinIcon className="h-4 w-4" />
                <span>LinkedIn</span>
              </a>
            </div>

            {/* 4 Highlight Metric Cards */}
            <div className="grid grid-cols-2 gap-3 pt-4 sm:grid-cols-4">
              {profile.heroMetrics.map((metric, idx) => (
                <div
                  key={idx}
                  className="rounded-xl border border-white/20 bg-white/10 p-3.5 backdrop-blur-xs"
                >
                  <p className="font-display text-lg font-bold tracking-wide text-white sm:text-xl">
                    {t(metric.value)}
                  </p>
                  <p className="mt-1 text-xs leading-snug text-white/80">
                    {t(metric.label)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Right Editorial Visual Portrait Frame */}
          <div className="lg:col-span-5">
            <div className="mx-auto max-w-lg rounded-2xl border border-white/25 bg-[#FBF7F4] p-3 text-[#181414] shadow-2xl">
              <div className="relative aspect-[940/788] w-full overflow-hidden rounded-xl border border-[#E5D8D0] bg-[#7A1118]">
                <SafeImage
                  src={profile.profileImage}
                  alt={t(profile.profileImageAlt)}
                  preload
                  sizes="(max-width: 1024px) 100vw, 480px"
                  className="object-cover object-center"
                  fallbackVariant="crimson"
                  fallbackTitle={profile.name}
                  fallbackSubtitle={profile.profileImage}
                />
              </div>
              <div className="mt-3 flex items-center justify-between gap-2 px-1.5 pb-1">
                <div className="flex items-center gap-1.5 text-xs font-semibold text-[#4A4242]">
                  <Sparkles className="h-3.5 w-3.5 text-[#7A1118]" />
                  <span>{t(ui.hero.replacePhotoHint)}</span>
                </div>
                <span className="rounded bg-[#F3ECE6] px-2 py-0.5 font-mono text-[11px] font-bold text-[#7A1118]">
                  2026
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
