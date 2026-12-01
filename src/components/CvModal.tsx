"use client";

import React, { useEffect, useState } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Download,
  ExternalLink,
  FileText,
  Printer,
  X,
} from "lucide-react";
import { useLanguage } from "@/components/LanguageContext";
import { portfolioData, type Locale } from "@/data/portfolio";

interface CvModalProps {
  isOpen: boolean;
  onClose: () => void;
}

type FileCheckState = "checking" | "available" | "missing";

export function CvModal({ isOpen, onClose }: CvModalProps) {
  if (!isOpen) return null;
  return <CvModalDialog onClose={onClose} />;
}

function CvModalDialog({ onClose }: { onClose: () => void }) {
  const { locale, t } = useLanguage();
  const [selectedCvLang, setSelectedCvLang] = useState<Locale>(locale);
  const [fileStatus, setFileStatus] = useState<Record<Locale, FileCheckState>>({
    id: "checking",
    en: "checking",
  });
  const [showAtsPreview, setShowAtsPreview] = useState(false);

  useEffect(() => {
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
  }, [onClose]);

  useEffect(() => {
    let active = true;

    const checkOne = async (lang: Locale): Promise<FileCheckState> => {
      try {
        const response = await fetch(portfolioData.profile.cvFiles[lang].path, {
          method: "HEAD",
          cache: "no-store",
        });
        if (!response.ok) return "missing";
        const contentType = response.headers.get("content-type") ?? "";
        if (contentType.includes("text/html")) return "missing";
        return "available";
      } catch {
        return "missing";
      }
    };

    Promise.all([checkOne("id"), checkOne("en")]).then(([idStatus, enStatus]) => {
      if (active) {
        setFileStatus({ id: idStatus, en: enStatus });
      }
    });

    return () => {
      active = false;
    };
  }, []);

  const currentCv = portfolioData.profile.cvFiles[selectedCvLang];
  const currentStatus = fileStatus[selectedCvLang];
  const isAvailable = currentStatus === "available";

  const handlePreviewPdf = () => {
    if (isAvailable) {
      window.open(currentCv.path, "_blank", "noopener,noreferrer");
    } else {
      setShowAtsPreview(true);
    }
  };

  const handleDownloadPdf = () => {
    if (isAvailable) {
      const anchor = document.createElement("a");
      anchor.href = currentCv.path;
      anchor.download = currentCv.filename;
      document.body.appendChild(anchor);
      anchor.click();
      document.body.removeChild(anchor);
    } else {
      setShowAtsPreview(true);
    }
  };

  const handlePrint = () => {
    window.print();
  };

  const cvText = portfolioData.ui.cvModal;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="cv-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5D8D0] bg-[#FBF7F4] text-[#181414] shadow-2xl"
        onClick={(event) => event.stopPropagation()}
      >
        {/* Top Crimson Header */}
        <div className="editorial-crimson-surface flex items-start justify-between gap-4 border-b border-white/20 px-6 py-5 text-white">
          <div>
            <p className="text-xs font-semibold tracking-[0.2em] text-white/80 uppercase">
              {portfolioData.profile.shortBrand} • {portfolioData.profile.brandSublabel}
            </p>
            <h2
              id="cv-modal-title"
              className="mt-1 font-display text-2xl font-bold tracking-wide uppercase sm:text-3xl"
            >
              {t(cvText.title)}
            </h2>
            <p className="mt-1 text-sm text-white/85">{t(cvText.subtitle)}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={t(cvText.close)}
            className="rounded-lg border border-white/25 bg-white/10 p-2 text-white transition hover:bg-white/20"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        {/* Body */}
        <div className="space-y-6 p-6">
          {/* Language selector tabs */}
          <div>
            <p className="mb-2.5 text-xs font-bold tracking-[0.15em] text-[#7A1118] uppercase">
              {t(cvText.chooseVersion)}
            </p>
            <div className="grid gap-3 sm:grid-cols-2">
              {(["id", "en"] as const).map((langKey) => {
                const fileMeta = portfolioData.profile.cvFiles[langKey];
                const status = fileStatus[langKey];
                const active = selectedCvLang === langKey;

                return (
                  <button
                    key={langKey}
                    type="button"
                    onClick={() => setSelectedCvLang(langKey)}
                    className={`flex items-start justify-between gap-3 rounded-xl border p-4 text-left transition ${
                      active
                        ? "border-[#7A1118] bg-white shadow-sm ring-2 ring-[#7A1118]/15"
                        : "border-[#E5D8D0] bg-[#F3ECE6]/60 hover:border-[#7A1118]/50 hover:bg-white"
                    }`}
                  >
                    <div className="flex items-start gap-3">
                      <span
                        className={`mt-0.5 flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                          active
                            ? "bg-[#7A1118] text-white"
                            : "bg-[#E5D8D0] text-[#181414]"
                        }`}
                      >
                        <FileText className="h-4 w-4" />
                      </span>
                      <div>
                        <p className="text-sm font-bold text-[#181414]">
                          {fileMeta.label}
                        </p>
                        <p className="mt-0.5 font-mono text-xs text-[#4A4242]">
                          {fileMeta.filename}
                        </p>
                      </div>
                    </div>
                    <span
                      className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-semibold ${
                        status === "available"
                          ? "bg-emerald-100 text-emerald-800"
                          : status === "checking"
                            ? "bg-amber-100 text-amber-800"
                            : "bg-[#F3ECE6] text-[#7A1118]"
                      }`}
                    >
                      {status === "available"
                        ? "PDF Ready"
                        : status === "checking"
                          ? "..."
                          : "ATS Fallback"}
                    </span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={handlePreviewPdf}
              disabled={currentStatus === "checking"}
              className="inline-flex items-center gap-2 rounded-lg bg-[#7A1118] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#5C0B10] disabled:opacity-60"
            >
              <ExternalLink className="h-4 w-4" />
              {isAvailable ? t(cvText.previewPdf) : t(cvText.openAtsPreview)}
            </button>

            <button
              type="button"
              onClick={handleDownloadPdf}
              disabled={currentStatus === "checking"}
              className="inline-flex items-center gap-2 rounded-lg border border-[#7A1118] bg-white px-5 py-2.5 text-sm font-semibold text-[#7A1118] transition hover:bg-[#7A1118]/5 disabled:opacity-60"
            >
              <Download className="h-4 w-4" />
              {t(cvText.downloadPdf)}
            </button>

            <button
              type="button"
              onClick={() => setShowAtsPreview((prev) => !prev)}
              className="inline-flex items-center gap-2 rounded-lg border border-[#E5D8D0] bg-[#F3ECE6] px-4 py-2.5 text-sm font-semibold text-[#181414] transition hover:border-[#7A1118]/40"
            >
              <FileText className="h-4 w-4 text-[#7A1118]" />
              {t(cvText.openAtsPreview)}
            </button>
          </div>

          {/* Status Feedback Banner */}
          {currentStatus === "available" ? (
            <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-900">
              <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0 text-emerald-700" />
              <div>
                <p className="font-semibold">{currentCv.filename}</p>
                <p className="mt-0.5 text-emerald-800">
                  {selectedCvLang === "id"
                    ? "File PDF resmi tersedia dan siap dibuka atau diunduh."
                    : "Official PDF file is ready to preview or download."}
                </p>
              </div>
            </div>
          ) : currentStatus === "missing" ? (
            <div className="flex items-start gap-3 rounded-xl border border-[#E5D8D0] bg-white p-4 text-sm text-[#4A4242]">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#7A1118]" />
              <div className="space-y-1.5">
                <p className="font-bold text-[#181414]">{t(cvText.missingTitle)}</p>
                <p>{t(cvText.missingDesc)}</p>
                <p className="text-xs font-semibold text-[#4A4242]">
                  {t(cvText.uploadPathLabel)}{" "}
                  <code className="rounded bg-[#F3ECE6] px-2 py-0.5 font-mono text-[#7A1118]">
                    public{currentCv.path}
                  </code>
                </p>
              </div>
            </div>
          ) : null}

          {/* Embedded Printable ATS CV Preview */}
          {(showAtsPreview || currentStatus === "missing") && (
            <div className="rounded-xl border border-[#E5D8D0] bg-white shadow-sm">
              <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E5D8D0] bg-[#F3ECE6]/70 px-5 py-3">
                <span className="inline-flex items-center gap-2 text-xs font-bold tracking-[0.14em] text-[#7A1118] uppercase">
                  <FileText className="h-4 w-4" />
                  {t(cvText.atsBadge)} ({selectedCvLang.toUpperCase()})
                </span>
                <button
                  type="button"
                  onClick={handlePrint}
                  className="inline-flex items-center gap-1.5 rounded-md bg-[#181414] px-3 py-1.5 text-xs font-semibold text-white transition hover:bg-[#7A1118]"
                >
                  <Printer className="h-3.5 w-3.5" />
                  {t(cvText.printAtsCv)}
                </button>
              </div>

              <div id="ats-cv-print-area" className="space-y-5 p-6 text-sm leading-relaxed text-[#181414]">
                <div className="border-b border-[#E5D8D0] pb-4">
                  <h3 className="text-xl font-extrabold tracking-tight text-[#181414]">
                    {portfolioData.profile.name}
                  </h3>
                  <p className="mt-1 text-xs font-medium text-[#4A4242]">
                    {portfolioData.profile.location[selectedCvLang]} •{" "}
                    {portfolioData.profile.phoneDisplay} • {portfolioData.profile.email} •{" "}
                    {portfolioData.profile.githubHandle}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-[0.14em] text-[#7A1118] uppercase">
                    {selectedCvLang === "id" ? "Ringkasan Profesional" : "Professional Summary"}
                  </h4>
                  <p className="mt-1 text-xs text-[#4A4242]">
                    {portfolioData.about.biography[selectedCvLang]}
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-[0.14em] text-[#7A1118] uppercase">
                    {selectedCvLang === "id" ? "Pendidikan" : "Education"}
                  </h4>
                  <p className="mt-1 text-xs font-semibold text-[#181414]">
                    {portfolioData.education.institution} —{" "}
                    {portfolioData.education.degree[selectedCvLang]} (
                    {portfolioData.education.period[selectedCvLang]})
                  </p>
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-[0.14em] text-[#7A1118] uppercase">
                    {selectedCvLang === "id" ? "Pengalaman Proyek" : "Project Experience"}
                  </h4>
                  <div className="mt-2 space-y-2.5">
                    {portfolioData.projects.items.map((project) => (
                      <div key={project.id} className="text-xs">
                        <p className="font-bold text-[#181414]">
                          {project.role[selectedCvLang]} — {project.shortTitle} (
                          {project.period[selectedCvLang]})
                        </p>
                        <ul className="mt-1 list-disc space-y-0.5 pl-4 text-[#4A4242]">
                          {project.highlights[selectedCvLang].map((bullet, idx) => (
                            <li key={idx}>{bullet}</li>
                          ))}
                        </ul>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-[0.14em] text-[#7A1118] uppercase">
                    {selectedCvLang === "id"
                      ? "Pengalaman Organisasi & Kepemimpinan"
                      : "Organization & Leadership"}
                  </h4>
                  <div className="mt-2 space-y-2">
                    {portfolioData.organizations.items.map((org) => (
                      <div key={org.id} className="text-xs">
                        <p className="font-bold text-[#181414]">
                          {org.role[selectedCvLang]} — {org.organization[selectedCvLang]} (
                          {org.period[selectedCvLang]})
                        </p>
                      </div>
                    ))}
                  </div>
                </div>

                <div>
                  <h4 className="text-xs font-bold tracking-[0.14em] text-[#7A1118] uppercase">
                    {selectedCvLang === "id" ? "Keahlian Teknis" : "Technical Skills"}
                  </h4>
                  <p className="mt-1 text-xs text-[#4A4242]">
                    {portfolioData.skills.technicalGroups
                      .map(
                        (group) =>
                          `${group.title[selectedCvLang]}: ${group.items[selectedCvLang].join(", ")}`
                      )
                      .join(" | ")}
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
