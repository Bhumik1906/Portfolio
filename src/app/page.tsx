"use client";

import { useState } from "react";
import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import About from "@/components/About";
import WorkShowcase from "@/components/WorkShowcase";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsExplorer from "@/components/SkillsExplorer";
import EducationSection from "@/components/EducationSection";
import AchievementsSection from "@/components/AchievementsSection";
import CertificationsSection from "@/components/CertificationsSection";
import CurrentlyExploringAndGitHub from "@/components/CurrentlyExploring";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  const [requestedCaseStudy, setRequestedCaseStudy] = useState<string | null>(
    null
  );

  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#050505] text-[#f5f5f5] selection:bg-[#6c63ff]/30">
        <CustomCursor />
        <Navigation />

        <main className="relative z-10">
          <Hero />
          <About />
          <WorkShowcase
            externalCaseStudySlug={requestedCaseStudy}
            onClearExternalCaseStudy={() => setRequestedCaseStudy(null)}
          />
          <ExperienceSection />
          <SkillsExplorer />
          <EducationSection />
          <AchievementsSection
            onOpenCaseStudy={(slug) => setRequestedCaseStudy(slug)}
          />
          <CertificationsSection />
          <CurrentlyExploringAndGitHub />
          <Contact />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
