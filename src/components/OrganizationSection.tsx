"use client";

import React from "react";
import { Calendar, CheckCircle2, Users } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { portfolioData } from "@/data/portfolio";

export function OrganizationSection() {
  const { locale, t } = useLanguage();
  const { organizations } = portfolioData;

  return (
    <section
      id="experience"
      className="border-b border-[#E5D8D0] bg-white py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#E5D8D0] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#7A1118] uppercase">
              {t(organizations.kicker)}
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-2xl italic text-[#7A1118] sm:text-3xl">
                {t(organizations.accentWord)}
              </span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#181414] uppercase sm:text-5xl">
                {t(organizations.heading)}
              </h2>
            </div>
          </div>

          <div className="flex flex-col items-start gap-2 lg:items-end">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#7A1118] px-4 py-1.5 text-xs font-bold tracking-wider text-white uppercase">
              <Users className="h-3.5 w-3.5" />
              {t(organizations.periodRange)}
            </span>
            <p className="max-w-lg text-sm leading-relaxed text-[#4A4242] lg:text-right">
              {t(organizations.intro)}
            </p>
          </div>
        </div>

        {/* Chronology / Timeline Cards */}
        <div className="relative space-y-6 before:absolute before:top-4 before:bottom-4 before:left-5 before:hidden before:w-0.5 before:bg-[#E5D8D0] md:before:block">
          {organizations.items.map((org, idx) => (
            <article
              key={org.id}
              className="relative md:pl-14"
            >
              {/* Timeline Number Dot */}
              <div
                aria-hidden="true"
                className="absolute top-6 left-0 hidden h-10 w-10 items-center justify-center rounded-full border-2 border-[#7A1118] bg-[#FBF7F4] font-display text-sm font-bold text-[#7A1118] md:flex"
              >
                0{idx + 1}
              </div>

              <div className="rounded-2xl border border-[#E5D8D0] bg-[#FBF7F4] p-6 transition hover:border-[#7A1118]/45 hover:bg-white hover:shadow-sm sm:p-8">
                <div className="flex flex-col justify-between gap-3 border-b border-[#E5D8D0] pb-4 sm:flex-row sm:items-start">
                  <div>
                    <span className="inline-block rounded-md bg-[#7A1118]/10 px-2.5 py-1 text-[11px] font-bold tracking-wider text-[#7A1118] uppercase">
                      {t(org.category)}
                    </span>
                    <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-[#181414] uppercase">
                      {t(org.role)}
                    </h3>
                    <p className="mt-1 text-sm font-bold text-[#7A1118]">
                      {t(org.organization)}
                    </p>
                  </div>

                  <div className="inline-flex w-fit shrink-0 items-center gap-1.5 rounded-full border border-[#E5D8D0] bg-white px-3.5 py-1.5 text-xs font-bold text-[#181414]">
                    <Calendar className="h-3.5 w-3.5 text-[#7A1118]" />
                    <span>{t(org.period)}</span>
                  </div>
                </div>

                <ul className="mt-4 space-y-2.5">
                  {org.highlights[locale].map((point, pointIdx) => (
                    <li
                      key={pointIdx}
                      className="flex items-start gap-2.5 text-sm text-[#181414]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1118]" />
                      <span className="leading-relaxed">{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
