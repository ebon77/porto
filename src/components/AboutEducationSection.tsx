"use client";

import React from "react";
import { Award, BookOpen, CheckCircle2, FlaskConical, GraduationCap, MapPin } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function AboutEducationSection() {
  const { locale, t } = useLanguage();
  const { about, education } = portfolioData;

  return (
    <section
      id="about"
      className="editorial-grid-light border-b border-[#E5D8D0] bg-[#FBF7F4] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E5D8D0] pb-6 md:flex-row md:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#7A1118] uppercase">
              {t(about.kicker)}
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-2xl italic text-[#7A1118] sm:text-3xl">
                {t(about.accentWord)}
              </span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#181414] uppercase sm:text-5xl">
                {t(about.heading)}
              </h2>
            </div>
          </div>

          <span className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5D8D0] bg-white px-4 py-1.5 text-xs font-bold tracking-wide text-[#7A1118]">
            <GraduationCap className="h-4 w-4" />
            {t(education.semesterLabel)}
          </span>
        </div>

        {/* Two-Column Editorial Layout */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: About Biography */}
          <div className="space-y-6 lg:col-span-6">
            <div className="rounded-2xl border border-[#E5D8D0] bg-white p-6 shadow-xs sm:p-8">
              <p className="text-base leading-relaxed font-medium text-[#181414] sm:text-lg">
                {t(about.biography)}
              </p>
              <p className="mt-4 text-sm leading-relaxed text-[#4A4242] sm:text-base">
                {t(about.secondaryParagraph)}
              </p>

              <div className="mt-6 border-t border-[#E5D8D0] pt-6">
                <ul className="space-y-3">
                  {about.highlights[locale].map((point, index) => (
                    <li key={index} className="flex items-start gap-3 text-sm text-[#181414]">
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1118]" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* Right: Education & Coursework */}
          <div className="space-y-6 lg:col-span-6">
            {/* Institution Card */}
            <div className="editorial-crimson-surface rounded-2xl border border-[#5C0B10] p-6 text-white shadow-md sm:p-8">
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div>
                  <p className="text-xs font-bold tracking-[0.2em] text-white/75 uppercase">
                    {t(education.kicker)}
                  </p>
                  <h3 className="mt-1 font-display text-2xl font-bold tracking-wide uppercase sm:text-3xl">
                    {education.institution}
                  </h3>
                </div>
                <span className="rounded-full border border-white/25 bg-white/15 px-3 py-1 text-xs font-bold text-white">
                  {t(education.period)}
                </span>
              </div>

              <p className="mt-3 text-base font-bold text-white/95">
                {t(education.degree)}
              </p>
              <p className="mt-1 inline-flex items-center gap-1.5 text-xs font-medium text-white/80">
                <MapPin className="h-3.5 w-3.5" />
                {t(education.city)}
              </p>

              {/* Optional GPA Slot */}
              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-xs">
                <span className="inline-flex items-center gap-2 font-bold tracking-wider uppercase">
                  <Award className="h-4 w-4 text-white" />
                  {locale === "id" ? "Indeks Prestasi (IPK)" : "Cumulative GPA"}
                </span>
                <span className="font-mono text-white/90">
                  {education.gpa ?? t(education.gpaPlaceholderLabel)}
                </span>
              </div>
            </div>

            {/* Research Focus & Relevant Coursework */}
            <div className="rounded-2xl border border-[#E5D8D0] bg-white p-6 shadow-xs sm:p-7">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#7A1118]/10 text-[#7A1118]">
                  <FlaskConical className="h-5 w-5" />
                </span>
                <div>
                  <h4 className="text-sm font-extrabold tracking-wide text-[#181414] uppercase">
                    {t(education.researchFocusTitle)}
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#4A4242]">
                    {t(education.researchFocusDescription)}
                  </p>
                </div>
              </div>

              <div className="mt-6 border-t border-[#E5D8D0] pt-5">
                <div className="mb-3 flex items-center gap-2 text-xs font-extrabold tracking-[0.16em] text-[#7A1118] uppercase">
                  <BookOpen className="h-4 w-4" />
                  <span>{t(education.courseworkTitle)}</span>
                </div>
                <div className="flex flex-wrap gap-2">
                  {education.coursework[locale].map((course, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg border border-[#E5D8D0] bg-[#FBF7F4] px-3 py-1.5 text-xs font-semibold text-[#181414] transition hover:border-[#7A1118]/40 hover:bg-[#F3ECE6]"
                    >
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
