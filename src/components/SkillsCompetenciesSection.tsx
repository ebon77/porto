"use client";

import React from "react";
import { Code2, Cpu, Globe, Layers, Wrench } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { portfolioData } from "@/data/portfolio";

function getGroupIcon(groupId: string) {
  switch (groupId) {
    case "programming-languages":
      return <Code2 className="h-5 w-5" />;
    case "web-mobile-data":
      return <Cpu className="h-5 w-5" />;
    default:
      return <Wrench className="h-5 w-5" />;
  }
}

export function SkillsCompetenciesSection() {
  const { locale, t } = useLanguage();
  const { skills } = portfolioData;

  return (
    <section
      id="skills"
      className="border-b border-[#E5D8D0] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[#E5D8D0] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#7A1118] uppercase">
              {t(skills.kicker)}
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-2xl italic text-[#7A1118] sm:text-3xl">
                {t(skills.accentWord)}
              </span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#181414] uppercase sm:text-5xl">
                {t(skills.heading)}
              </h2>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#4A4242]">
            {t(skills.intro)}
          </p>
        </div>

        {/* Core Competencies Editorial Strip */}
        <div className="mb-8 rounded-2xl border border-[#E5D8D0] bg-[#FBF7F4] p-6 sm:p-7">
          <div className="mb-4 flex items-center gap-2.5">
            <span className="flex h-9 w-9 items-center justify-center rounded-lg bg-[#7A1118] text-white">
              <Layers className="h-4 w-4" />
            </span>
            <h3 className="text-base font-extrabold tracking-wide text-[#181414] uppercase">
              {t(skills.coreCompetenciesTitle)}
            </h3>
          </div>

          <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4">
            {skills.coreCompetencies[locale].map((item, index) => (
              <div
                key={index}
                className="flex items-center gap-2.5 rounded-xl border border-[#E5D8D0] bg-white px-4 py-3 text-sm font-semibold text-[#181414] shadow-2xs"
              >
                <span className="h-2 w-2 shrink-0 rounded-full bg-[#7A1118]" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Technical Skills 3-Column Cards */}
        <div className="grid gap-6 md:grid-cols-3">
          {skills.technicalGroups.map((group) => (
            <article
              key={group.id}
              className="flex flex-col justify-between rounded-2xl border border-[#E5D8D0] bg-[#FBF7F4] p-6 transition hover:border-[#7A1118]/45 hover:bg-white hover:shadow-sm"
            >
              <div>
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7A1118]/10 text-[#7A1118]">
                    {getGroupIcon(group.id)}
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-wide text-[#181414] uppercase">
                    {t(group.title)}
                  </h3>
                </div>
                <p className="mt-2.5 text-xs leading-relaxed text-[#4A4242]">
                  {t(group.subtitle)}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {group.items[locale].map((skill, idx) => (
                    <span
                      key={idx}
                      className="rounded-lg border border-[#E5D8D0] bg-white px-3 py-1.5 text-xs font-bold text-[#181414]"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </div>
            </article>
          ))}
        </div>

        {/* Languages Proficiency Bar */}
        <div className="mt-8 rounded-2xl border border-[#E5D8D0] bg-[#F3ECE6]/70 p-6">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#7A1118] text-white">
                <Globe className="h-5 w-5" />
              </span>
              <div>
                <h3 className="text-sm font-extrabold tracking-wider text-[#181414] uppercase">
                  {t(skills.languagesTitle)}
                </h3>
                <p className="text-xs text-[#4A4242]">
                  {locale === "id"
                    ? "Komunikasi profesional lisan dan tulisan"
                    : "Written and verbal professional communication"}
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 md:min-w-[440px]">
              {skills.languages.map((lang) => (
                <div
                  key={lang.code}
                  className="flex items-center justify-between gap-4 rounded-xl border border-[#E5D8D0] bg-white px-4 py-3"
                >
                  <div>
                    <p className="text-sm font-bold text-[#181414]">{t(lang.name)}</p>
                    <p className="text-xs text-[#4A4242]">{t(lang.level)}</p>
                  </div>
                  <span className="rounded-md bg-[#7A1118]/10 px-2.5 py-1 font-mono text-xs font-extrabold text-[#7A1118]">
                    {lang.code}
                  </span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
