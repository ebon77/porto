"use client";

import React, { useEffect, useState } from "react";
import { FileDown, Menu, X } from "lucide-react";
import { GithubIcon, LinkedinIcon } from "@/components/SocialIcons";
import { useLanguage } from "@/components/LanguageContext";
import { portfolioData } from "@/data/portfolio";

interface NavbarProps {
  onOpenCvModal: () => void;
}

const SECTION_IDS = ["about", "skills", "projects", "experience", "contact"] as const;

export function Navbar({ onOpenCvModal }: NavbarProps) {
  const { locale, setLocale, t } = useLanguage();
  const [activeSection, setActiveSection] = useState<string>("");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const navItems = [
    { id: "about", label: t(portfolioData.ui.nav.about) },
    { id: "projects", label: t(portfolioData.ui.nav.projects) },
    { id: "experience", label: t(portfolioData.ui.nav.experience) },
    { id: "skills", label: t(portfolioData.ui.nav.skills) },
    { id: "contact", label: t(portfolioData.ui.nav.contact) },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 24);
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const elements = SECTION_IDS.map((id) => document.getElementById(id)).filter(
      (el): el is HTMLElement => el !== null
    );

    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio);

        if (visible.length > 0 && visible[0]?.target.id) {
          setActiveSection(visible[0].target.id);
        }
      },
      {
        rootMargin: "-25% 0px -55% 0px",
        threshold: [0.1, 0.25, 0.5],
      }
    );

    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  return (
    <header
      className={`sticky top-0 z-40 w-full transition-all duration-300 ${
        scrolled
          ? "border-b border-[#E5D8D0] bg-[#FBF7F4]/95 shadow-sm backdrop-blur-md"
          : "border-b border-[#E5D8D0]/80 bg-[#FBF7F4]/90 backdrop-blur-sm"
      }`}
    >
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Left Brand Identity */}
        <a
          href="#top"
          onClick={handleNavClick}
          className="group flex shrink-0 flex-col leading-none"
        >
          <span className="font-display text-lg font-bold tracking-[0.12em] text-[#181414] transition-colors group-hover:text-[#7A1118] sm:text-xl">
            {portfolioData.profile.shortBrand}
          </span>
          <span className="mt-0.5 text-[10px] font-bold tracking-[0.22em] text-[#7A1118] uppercase">
            {portfolioData.profile.brandSublabel}
          </span>
        </a>

        {/* Center Desktop Navigation */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-1 lg:flex">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                className={`relative rounded-lg px-3 py-2 text-sm font-semibold transition-colors ${
                  isActive
                    ? "bg-[#7A1118]/8 text-[#7A1118]"
                    : "text-[#4A4242] hover:bg-[#F3ECE6] hover:text-[#181414]"
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute right-3 bottom-1 left-3 h-0.5 rounded-full bg-[#7A1118]" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2 sm:gap-2.5">
          {/* Language Switcher ID | EN */}
          <div
            role="group"
            aria-label="Language switcher"
            className="inline-flex items-center rounded-lg border border-[#E5D8D0] bg-white p-0.5 shadow-2xs"
          >
            <button
              type="button"
              onClick={() => setLocale("id")}
              aria-pressed={locale === "id"}
              className={`rounded-md px-2.5 py-1 text-xs font-bold tracking-wider transition ${
                locale === "id"
                  ? "bg-[#7A1118] text-white"
                  : "text-[#4A4242] hover:text-[#181414]"
              }`}
            >
              ID
            </button>
            <button
              type="button"
              onClick={() => setLocale("en")}
              aria-pressed={locale === "en"}
              className={`rounded-md px-2.5 py-1 text-xs font-bold tracking-wider transition ${
                locale === "en"
                  ? "bg-[#7A1118] text-white"
                  : "text-[#4A4242] hover:text-[#181414]"
              }`}
            >
              EN
            </button>
          </div>

          {/* Quick Social Links (Desktop/Tablet) */}
          <a
            href={portfolioData.profile.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#E5D8D0] bg-white text-[#181414] transition hover:border-[#7A1118] hover:text-[#7A1118] sm:inline-flex"
          >
            <GithubIcon className="h-4 w-4" />
          </a>
          <a
            href={portfolioData.profile.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="hidden h-9 w-9 items-center justify-center rounded-lg border border-[#E5D8D0] bg-white text-[#181414] transition hover:border-[#7A1118] hover:text-[#7A1118] sm:inline-flex"
          >
            <LinkedinIcon className="h-4 w-4" />
          </a>

          {/* Primary CV Button */}
          <button
            type="button"
            onClick={onOpenCvModal}
            className="hidden items-center gap-2 rounded-lg bg-[#7A1118] px-3.5 py-2 text-xs font-bold tracking-wide text-white shadow-xs transition hover:bg-[#5C0B10] sm:inline-flex"
          >
            <FileDown className="h-4 w-4" />
            <span>{t(portfolioData.ui.nav.cvButton)}</span>
          </button>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={
              mobileMenuOpen
                ? t(portfolioData.ui.nav.menuClose)
                : t(portfolioData.ui.nav.menuOpen)
            }
            className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#E5D8D0] bg-white text-[#181414] transition hover:border-[#7A1118] hover:text-[#7A1118] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5D8D0] bg-[#FBF7F4] px-4 pt-3 pb-5 shadow-md lg:hidden">
          <nav aria-label="Mobile Navigation" className="flex flex-col space-y-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={handleNavClick}
                  className={`rounded-lg px-3.5 py-2.5 text-sm font-semibold transition ${
                    isActive
                      ? "bg-[#7A1118] text-white"
                      : "text-[#181414] hover:bg-[#F3ECE6]"
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          <div className="mt-4 flex flex-wrap items-center gap-2.5 border-t border-[#E5D8D0] pt-4">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenCvModal();
              }}
              className="inline-flex flex-1 items-center justify-center gap-2 rounded-lg bg-[#7A1118] px-4 py-2.5 text-sm font-bold text-white transition hover:bg-[#5C0B10]"
            >
              <FileDown className="h-4 w-4" />
              {t(portfolioData.ui.nav.cvButton)}
            </button>
            <a
              href={portfolioData.profile.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="GitHub"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5D8D0] bg-white text-[#181414]"
            >
              <GithubIcon className="h-4 w-4" />
            </a>
            <a
              href={portfolioData.profile.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="LinkedIn"
              className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-[#E5D8D0] bg-white text-[#181414]"
            >
              <LinkedinIcon className="h-4 w-4" />
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
