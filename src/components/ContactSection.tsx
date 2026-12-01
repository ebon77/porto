"use client";

import React, { useState } from "react";
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/components/LanguageContext";
import { portfolioData } from "@/data/portfolio";

type CopyKey = "location" | "phone" | "email" | "github" | "linkedin";

interface ContactFormState {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const INITIAL_FORM: ContactFormState = {
  name: "",
  email: "",
  subject: "",
  message: "",
};

export function ContactSection() {
  const { t } = useLanguage();
  const { profile, contact, ui } = portfolioData;
  const labels = ui.contact;

  const [copiedKey, setCopiedKey] = useState<CopyKey | null>(null);
  const [formState, setFormState] = useState<ContactFormState>(INITIAL_FORM);
  const [formError, setFormError] = useState<string>("");
  const [submittedData, setSubmittedData] = useState<ContactFormState | null>(null);

  const handleCopy = async (key: CopyKey, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    } catch {
      // Fallback for restricted clipboard environments
      const textarea = document.createElement("textarea");
      textarea.value = value;
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand("copy");
      document.body.removeChild(textarea);
      setCopiedKey(key);
      window.setTimeout(() => {
        setCopiedKey((current) => (current === key ? null : current));
      }, 2200);
    }
  };

  const handleSubmit = (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = formState.name.trim();
    const trimmedEmail = formState.email.trim();
    const trimmedSubject = formState.subject.trim();
    const trimmedMessage = formState.message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedSubject || !trimmedMessage) {
      setFormError(t(labels.validationRequired));
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setFormError(t(labels.validationEmail));
      return;
    }

    setFormError("");
    setSubmittedData({
      name: trimmedName,
      email: trimmedEmail,
      subject: trimmedSubject,
      message: trimmedMessage,
    });
  };

  const buildMailtoHref = () => {
    const source = submittedData ?? formState;
    const subject = encodeURIComponent(source.subject || "Internship / Collaboration Inquiry");
    const body = encodeURIComponent(
      `Halo Muhammad Shabran,\n\nNama: ${source.name}\nEmail: ${source.email}\n\n${source.message}`
    );
    return `mailto:${profile.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section
      id="contact"
      className="editorial-crimson-surface editorial-grid-dark relative overflow-hidden border-b border-white/15 py-16 text-white sm:py-20 lg:py-24"
    >
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section Header */}
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-white/20 pb-6 lg:flex-row lg:items-end">
          <div>
            <p className="text-xs font-bold tracking-[0.2em] text-white/75 uppercase">
              {t(contact.kicker)}
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-3">
              <span className="font-serif text-2xl italic text-white/90 sm:text-3xl">
                {t(contact.accentWord)}
              </span>
              <h2 className="font-display text-4xl font-bold tracking-tight text-white uppercase sm:text-5xl">
                {t(contact.heading)}
              </h2>
            </div>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-white/85">
            {t(contact.intro)}
          </p>
        </div>

        {/* Contact Grid */}
        <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
          {/* Left: Direct Channels & Copy-to-Clipboard */}
          <div className="space-y-4 lg:col-span-5">
            <h3 className="text-xs font-bold tracking-[0.2em] text-white/80 uppercase">
              {t(labels.directChannels)}
            </h3>

            {/* Location Card */}
            <div className="flex items-center justify-between gap-3 rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-xs">
              <div className="flex items-start gap-3">
                <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                  <MapPin className="h-5 w-5" />
                </span>
                <div>
                  <p className="text-[11px] font-bold tracking-wider text-white/75 uppercase">
                    {t(labels.locationLabel)}
                  </p>
                  <p className="mt-0.5 text-sm font-bold text-white">
                    {t(profile.location)}
                  </p>
                </div>
              </div>
              <button
                type="button"
                onClick={() => handleCopy("location", t(profile.location))}
                className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
              >
                {copiedKey === "location" ? (
                  <>
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                    <span>{t(labels.copied)}</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-3.5 w-3.5" />
                    <span>{t(labels.copy)}</span>
                  </>
                )}
              </button>
            </div>

            {/* Phone / WhatsApp Card */}
            <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-xs">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                    <Phone className="h-5 w-5" />
                  </span>
                  <div>
                    <p className="text-[11px] font-bold tracking-wider text-white/75 uppercase">
                      {t(labels.phoneLabel)}
                    </p>
                    <p className="mt-0.5 font-mono text-sm font-bold text-white">
                      {profile.phoneDisplay}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("phone", profile.phoneDisplay)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  {copiedKey === "phone" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      <span>{t(labels.copied)}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t(labels.copy)}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 pl-13">
                <a
                  href={profile.whatsappHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-bold text-[#7A1118] transition hover:bg-[#FBF7F4]"
                >
                  <MessageCircle className="h-3.5 w-3.5" />
                  <span>{t(labels.chatWhatsapp)}</span>
                </a>
              </div>
            </div>

            {/* Email Card */}
            <div className="rounded-xl border border-white/20 bg-white/10 p-4 backdrop-blur-xs">
              <div className="flex items-center justify-between gap-3">
                <div className="flex min-w-0 items-start gap-3">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/15 text-white">
                    <Mail className="h-5 w-5" />
                  </span>
                  <div className="min-w-0">
                    <p className="text-[11px] font-bold tracking-wider text-white/75 uppercase">
                      {t(labels.emailLabel)}
                    </p>
                    <p className="mt-0.5 truncate text-sm font-bold text-white">
                      {profile.email}
                    </p>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy("email", profile.email)}
                  className="inline-flex shrink-0 items-center gap-1.5 rounded-lg border border-white/25 bg-white/10 px-3 py-1.5 text-xs font-bold text-white transition hover:bg-white/20"
                >
                  {copiedKey === "email" ? (
                    <>
                      <Check className="h-3.5 w-3.5 text-emerald-300" />
                      <span>{t(labels.copied)}</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>{t(labels.copy)}</span>
                    </>
                  )}
                </button>
              </div>
              <div className="mt-3 flex flex-wrap gap-2 pl-13">
                <a
                  href={`mailto:${profile.email}`}
                  className="inline-flex items-center gap-1.5 rounded-md bg-white px-3 py-1.5 text-xs font-bold text-[#7A1118] transition hover:bg-[#FBF7F4]"
                >
                  <Mail className="h-3.5 w-3.5" />
                  <span>{t(labels.sendEmail)}</span>
                </a>
              </div>
            </div>

            {/* GitHub & LinkedIn Cards */}
            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 p-3.5">
                <a
                  href={profile.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-2.5 text-white hover:underline"
                >
                  <GithubIcon className="h-4 w-4 shrink-0" />
                  <span className="truncate text-xs font-bold">GitHub • ebon77</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-75" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("github", profile.githubUrl)}
                  aria-label="Copy GitHub URL"
                  className="rounded-md border border-white/25 bg-white/10 p-1.5 text-white transition hover:bg-white/20"
                >
                  {copiedKey === "github" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-2 rounded-xl border border-white/20 bg-white/10 p-3.5">
                <a
                  href={profile.linkedinUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex min-w-0 items-center gap-2.5 text-white hover:underline"
                >
                  <LinkedinIcon className="h-4 w-4 shrink-0" />
                  <span className="truncate text-xs font-bold">LinkedIn</span>
                  <ExternalLink className="h-3 w-3 shrink-0 opacity-75" />
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy("linkedin", profile.linkedinUrl)}
                  aria-label="Copy LinkedIn URL"
                  className="rounded-md border border-white/25 bg-white/10 p-1.5 text-white transition hover:bg-white/20"
                >
                  {copiedKey === "linkedin" ? (
                    <Check className="h-3.5 w-3.5 text-emerald-300" />
                  ) : (
                    <Copy className="h-3.5 w-3.5" />
                  )}
                </button>
              </div>
            </div>

            <p className="pt-1 text-xs leading-relaxed text-white/80">
              {t(contact.availabilityNote)}
            </p>
          </div>

          {/* Right: Interactive Inquiry Form */}
          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-[#E5D8D0] bg-[#FBF7F4] p-6 text-[#181414] shadow-2xl sm:p-8">
              <h3 className="font-display text-2xl font-bold tracking-wide text-[#181414] uppercase">
                {t(labels.formTitle)}
              </h3>
              <p className="mt-1 text-sm text-[#4A4242]">{t(labels.formSubtitle)}</p>

              {submittedData ? (
                <div className="mt-6 space-y-4 rounded-xl border border-emerald-200 bg-emerald-50 p-6 text-emerald-950">
                  <div className="flex items-start gap-3">
                    <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-emerald-700" />
                    <div>
                      <h4 className="text-base font-extrabold">{t(labels.successTitle)}</h4>
                      <p className="mt-1 text-sm leading-relaxed text-emerald-900">
                        {t(labels.successBody)}
                      </p>
                    </div>
                  </div>

                  <div className="rounded-lg border border-emerald-200 bg-white p-4 text-xs text-[#4A4242]">
                    <p>
                      <strong className="text-[#181414]">{t(labels.nameLabel)}:</strong>{" "}
                      {submittedData.name}
                    </p>
                    <p className="mt-1">
                      <strong className="text-[#181414]">{t(labels.emailInputLabel)}:</strong>{" "}
                      {submittedData.email}
                    </p>
                    <p className="mt-1">
                      <strong className="text-[#181414]">{t(labels.subjectLabel)}:</strong>{" "}
                      {submittedData.subject}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-lg bg-[#7A1118] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#5C0B10]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>{t(labels.openMailClient)}</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmittedData(null);
                        setFormState(INITIAL_FORM);
                      }}
                      className="rounded-lg border border-[#E5D8D0] bg-white px-4 py-2.5 text-sm font-bold text-[#181414] transition hover:border-[#7A1118]"
                    >
                      {t(labels.sendAnother)}
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="mt-6 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-1.5 block text-xs font-bold tracking-wider text-[#181414] uppercase"
                      >
                        {t(labels.nameLabel)} *
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, name: e.target.value }))
                        }
                        placeholder={t(labels.namePlaceholder)}
                        className="w-full rounded-lg border border-[#E5D8D0] bg-white px-3.5 py-2.5 text-sm text-[#181414] placeholder-[#4A4242]/60 transition focus:border-[#7A1118] focus:outline-none focus:ring-2 focus:ring-[#7A1118]/15"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-1.5 block text-xs font-bold tracking-wider text-[#181414] uppercase"
                      >
                        {t(labels.emailInputLabel)} *
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((prev) => ({ ...prev, email: e.target.value }))
                        }
                        placeholder={t(labels.emailPlaceholder)}
                        className="w-full rounded-lg border border-[#E5D8D0] bg-white px-3.5 py-2.5 text-sm text-[#181414] placeholder-[#4A4242]/60 transition focus:border-[#7A1118] focus:outline-none focus:ring-2 focus:ring-[#7A1118]/15"
                      />
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-subject"
                      className="mb-1.5 block text-xs font-bold tracking-wider text-[#181414] uppercase"
                    >
                      {t(labels.subjectLabel)} *
                    </label>
                    <input
                      id="contact-subject"
                      type="text"
                      required
                      value={formState.subject}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, subject: e.target.value }))
                      }
                      placeholder={t(labels.subjectPlaceholder)}
                      className="w-full rounded-lg border border-[#E5D8D0] bg-white px-3.5 py-2.5 text-sm text-[#181414] placeholder-[#4A4242]/60 transition focus:border-[#7A1118] focus:outline-none focus:ring-2 focus:ring-[#7A1118]/15"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-1.5 block text-xs font-bold tracking-wider text-[#181414] uppercase"
                    >
                      {t(labels.messageLabel)} *
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((prev) => ({ ...prev, message: e.target.value }))
                      }
                      placeholder={t(labels.messagePlaceholder)}
                      className="w-full resize-y rounded-lg border border-[#E5D8D0] bg-white px-3.5 py-2.5 text-sm text-[#181414] placeholder-[#4A4242]/60 transition focus:border-[#7A1118] focus:outline-none focus:ring-2 focus:ring-[#7A1118]/15"
                    />
                  </div>

                  {formError && (
                    <p
                      role="alert"
                      className="rounded-lg border border-[#7A1118]/30 bg-[#7A1118]/10 px-3.5 py-2.5 text-xs font-semibold text-[#7A1118]"
                    >
                      {formError}
                    </p>
                  )}

                  <div className="pt-1">
                    <button
                      type="submit"
                      className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-[#7A1118] px-6 py-3 text-sm font-bold text-white shadow-sm transition hover:bg-[#5C0B10] sm:w-auto"
                    >
                      <Send className="h-4 w-4" />
                      <span>{t(labels.submitButton)}</span>
                    </button>
                  </div>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
