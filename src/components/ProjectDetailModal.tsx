"use client";

import React, { useEffect } from "react";
import {
  Briefcase,
  Calendar,
  CheckCircle2,
  ExternalLink,
  Layers,
  PackageCheck,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { SafeImage } from "@/components/SafeImage";
import { portfolioData, type ProjectItem } from "@/data/portfolio";

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectDetailModal({ project, onClose }: ProjectDetailModalProps) {
  const { locale, t } = useLanguage();
  const labels = portfolioData.ui.projects;

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  if (!project) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-[#E5D8D0] bg-[#FBF7F4] text-[#181414] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Header */}
        <div className="editorial-crimson-surface sticky top-0 z-10 flex items-start justify-between gap-4 border-b border-white/20 px-6 py-5 text-white">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-white/80 uppercase">
              PROJECT {project.number} • {t(project.context)}
            </p>
            <h3
              id="project-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-wide uppercase sm:text-3xl"
            >
              {t(project.title)}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(labels.closeModal)}
            className="shrink-0 rounded-lg border border-white/25 bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="space-y-7 p-6 sm:p-8">
          {/* Visual Preview */}
          <div className="overflow-hidden rounded-xl border border-[#E5D8D0] bg-white shadow-xs">
            <div className="relative aspect-[1024/723] w-full bg-[#F3ECE6]">
              <SafeImage
                src={project.previewImage}
                alt={t(project.previewAlt)}
                sizes="(max-width: 1024px) 100vw, 800px"
                className="object-contain"
                fallbackVariant="paper"
                fallbackTitle={project.shortTitle}
                fallbackSubtitle={project.previewImage}
              />
            </div>
          </div>

          {/* Role & Timeline Meta */}
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-[#E5D8D0] bg-white p-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#7A1118] uppercase">
                <Briefcase className="h-3.5 w-3.5" />
                {t(labels.roleLabel)}
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#181414]">
                {t(project.role)}
              </p>
              <p className="mt-0.5 text-xs text-[#4A4242]">{t(project.context)}</p>
            </div>

            <div className="rounded-xl border border-[#E5D8D0] bg-white p-4">
              <p className="inline-flex items-center gap-1.5 text-xs font-bold tracking-[0.14em] text-[#7A1118] uppercase">
                <Calendar className="h-3.5 w-3.5" />
                {t(labels.periodLabel)}
              </p>
              <p className="mt-1.5 text-sm font-bold text-[#181414]">
                {t(project.period)}
              </p>
              <p className="mt-0.5 text-xs text-[#4A4242]">{t(project.subtitle)}</p>
            </div>
          </div>

          {/* Summary */}
          <p className="text-sm leading-relaxed text-[#4A4242] sm:text-base">
            {t(project.summary)}
          </p>

          {/* Key Highlights */}
          <div className="rounded-xl border border-[#E5D8D0] bg-white p-5">
            <h4 className="text-xs font-extrabold tracking-[0.16em] text-[#7A1118] uppercase">
              {t(labels.keyHighlightsLabel)}
            </h4>
            <ul className="mt-3 space-y-2.5">
              {project.highlights[locale].map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-[#181414]">
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#7A1118]" />
                  <span className="leading-relaxed">{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Responsibilities & Deliverables */}
          <div className="grid gap-5 md:grid-cols-2">
            <div className="rounded-xl border border-[#E5D8D0] bg-white p-5">
              <h4 className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.15em] text-[#7A1118] uppercase">
                <Layers className="h-4 w-4" />
                {t(labels.responsibilitiesLabel)}
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#4A4242]">
                {project.responsibilities[locale].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7A1118]" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-[#E5D8D0] bg-white p-5">
              <h4 className="inline-flex items-center gap-2 text-xs font-extrabold tracking-[0.15em] text-[#7A1118] uppercase">
                <PackageCheck className="h-4 w-4" />
                {t(labels.deliverablesLabel)}
              </h4>
              <ul className="mt-3 space-y-2 text-sm text-[#4A4242]">
                {project.deliverables[locale].map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#7A1118]" />
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* Tech Stack */}
          <div>
            <p className="mb-2.5 text-xs font-extrabold tracking-[0.16em] text-[#7A1118] uppercase">
              {t(labels.techStackLabel)}
            </p>
            <div className="flex flex-wrap gap-2">
              {project.techStack.map((tech) => (
                <span
                  key={tech}
                  className="rounded-lg border border-[#E5D8D0] bg-white px-3 py-1.5 text-xs font-bold text-[#181414]"
                >
                  {tech}
                </span>
              ))}
            </div>
          </div>

          {/* Footer Actions */}
          <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#E5D8D0] pt-5">
            {project.liveUrl ? (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-lg bg-[#7A1118] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#5C0B10]"
              >
                <ExternalLink className="h-4 w-4" />
                <span>{t(labels.visitLive)}</span>
              </a>
            ) : (
              <span className="text-xs font-medium text-[#4A4242]">
                {t(project.context)} • {t(project.period)}
              </span>
            )}

            <button
              type="button"
              onClick={onClose}
              className="rounded-lg border border-[#E5D8D0] bg-white px-5 py-2.5 text-sm font-bold text-[#181414] transition hover:border-[#7A1118] hover:text-[#7A1118]"
            >
              {t(labels.closeModal)}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
