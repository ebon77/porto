"use client";

import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Eye, ExternalLink } from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { ProjectDetailModal } from "@/components/ProjectDetailModal";
import { SafeImage } from "@/components/SafeImage";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

export function ProjectsShowcaseSection() {
  const { locale, t } = useLanguage();
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const { projects, ui } = portfolioData;

  return (
    <section
      id="projects"
      className="editorial-grid-light border-b border-[#E5D8D0] bg-[#FBF7F4] py-16 sm:py-20 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#E5D8D0] pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-[#7A1118] uppercase">
              {t(projects.kicker)}
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-2xl italic text-[#7A1118] sm:text-3xl">
                {t(projects.accentWord)}
              </span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-[#181414] uppercase sm:text-5xl">
                {t(projects.heading)}
              </h2>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-[#4A4242]">
            {t(projects.intro)}
          </p>
        </div>

        {/* Asymmetric Editorial Project Cards */}
        <div className="space-y-10">
          {projects.items.map((project, index) => {
            const isReversed = index % 2 === 1;

            return (
              <article
                key={project.id}
                className="overflow-hidden rounded-2xl border border-[#E5D8D0] bg-white shadow-xs transition hover:border-[#7A1118]/40 hover:shadow-md"
              >
                <div className="grid items-stretch lg:grid-cols-12">
                  {/* Visual Preview Panel */}
                  <div
                    className={`flex flex-col justify-between border-b border-[#E5D8D0] bg-[#F3ECE6]/60 p-4 sm:p-6 lg:col-span-6 lg:border-b-0 ${
                      isReversed
                        ? "lg:order-2 lg:border-l lg:border-[#E5D8D0]"
                        : "lg:border-r lg:border-[#E5D8D0]"
                    }`}
                  >
                    <div className="mb-3 flex items-center justify-between gap-2">
                      <span className="font-display text-2xl font-bold tracking-wider text-[#7A1118]">
                        {project.number}
                      </span>
                      <span className="rounded-full border border-[#E5D8D0] bg-white px-3 py-1 text-xs font-bold text-[#4A4242]">
                        {t(project.period)}
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={() => setSelectedProject(project)}
                      aria-label={`${t(ui.projects.viewDetails)} — ${project.shortTitle}`}
                      className="group relative aspect-[1024/723] w-full overflow-hidden rounded-xl border border-[#E5D8D0] bg-[#F3ECE6] text-left transition focus:outline-none focus:ring-2 focus:ring-[#7A1118]"
                    >
                      <SafeImage
                        src={project.previewImage}
                        alt={t(project.previewAlt)}
                        sizes="(max-width: 1024px) 100vw, 560px"
                        className="object-cover object-center transition duration-300 group-hover:scale-[1.02]"
                        fallbackVariant="paper"
                        fallbackTitle={project.shortTitle}
                        fallbackSubtitle={project.previewImage}
                      />
                    </button>
                  </div>

                  {/* Editorial Narrative & Details Panel */}
                  <div
                    className={`flex flex-col justify-between p-6 sm:p-8 lg:col-span-6 ${
                      isReversed ? "lg:order-1" : ""
                    }`}
                  >
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-md bg-[#7A1118] px-2.5 py-1 text-[11px] font-bold tracking-wider text-white uppercase">
                          {t(project.role)}
                        </span>
                        <span className="text-xs font-semibold text-[#4A4242]">
                          {t(project.context)}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-2xl leading-tight font-bold tracking-tight text-[#181414] uppercase sm:text-3xl">
                        {t(project.title)}
                      </h3>

                      <p className="mt-3 text-sm leading-relaxed text-[#4A4242]">
                        {t(project.summary)}
                      </p>

                      {/* Bullet Highlights */}
                      <ul className="mt-5 space-y-2.5 border-t border-[#E5D8D0] pt-5">
                        {project.highlights[locale].map((point, pointIdx) => (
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

                    {/* Tech Tags & Actions */}
                    <div className="mt-6 border-t border-[#E5D8D0] pt-5">
                      <div className="mb-5 flex flex-wrap gap-1.5">
                        {project.techStack.map((tech) => (
                          <span
                            key={tech}
                            className="rounded-md border border-[#E5D8D0] bg-[#FBF7F4] px-2.5 py-1 text-xs font-bold text-[#181414]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          onClick={() => setSelectedProject(project)}
                          className="inline-flex items-center gap-2 rounded-lg bg-[#7A1118] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#5C0B10]"
                        >
                          <Eye className="h-4 w-4" />
                          <span>{t(ui.projects.viewDetails)}</span>
                          <ArrowUpRight className="h-4 w-4" />
                        </button>

                        {project.liveUrl && (
                          <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 rounded-lg border border-[#7A1118] bg-white px-4 py-2.5 text-sm font-bold text-[#7A1118] transition hover:bg-[#7A1118]/5"
                          >
                            <ExternalLink className="h-4 w-4" />
                            <span>{t(ui.projects.visitLive)}</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>

      {/* Interactive Project Detail Modal */}
      <ProjectDetailModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </section>
  );
}
