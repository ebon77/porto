"use client";

import React, { useState } from "react";
import { LanguageProvider } from "@/components/LanguageContext";
import { Navbar } from "@/components/Navbar";
import { HeroSection } from "@/components/HeroSection";
import { AboutEducationSection } from "@/components/AboutEducationSection";
import { SkillsCompetenciesSection } from "@/components/SkillsCompetenciesSection";
import { ProjectsShowcaseSection } from "@/components/ProjectsShowcaseSection";
import { OrganizationSection } from "@/components/OrganizationSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";
import { CvModal } from "@/components/CvModal";

export function PortfolioClient() {
  const [cvModalOpen, setCvModalOpen] = useState(false);

  return (
    <LanguageProvider>
      <div className="flex min-h-screen flex-col bg-[#FBF7F4] text-[#181414]">
        <Navbar onOpenCvModal={() => setCvModalOpen(true)} />
        <main className="flex-1">
          <HeroSection onOpenCvModal={() => setCvModalOpen(true)} />
          <AboutEducationSection />
          <SkillsCompetenciesSection />
          <ProjectsShowcaseSection />
          <OrganizationSection />
          <ContactSection />
        </main>
        <Footer />
        <CvModal isOpen={cvModalOpen} onClose={() => setCvModalOpen(false)} />
      </div>
    </LanguageProvider>
  );
}
