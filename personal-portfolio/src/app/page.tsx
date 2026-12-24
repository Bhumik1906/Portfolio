"use client";

import Navigation from "@/components/Navigation";
import ReadingProgressBar from "@/components/ReadingProgressBar";
import Hero from "@/components/Hero";
import WorkShowcase from "@/components/WorkShowcase";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsExplorer from "@/components/SkillsExplorer";
import About from "@/components/About";
import EducationSection from "@/components/EducationSection";
import AchievementsSection from "@/components/AchievementsSection";
import CurrentlyExploringAndGitHub from "@/components/CurrentlyExploring";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#F7F5F0] text-[#111318] selection:bg-[#0F5C4D] selection:text-white">
        <ReadingProgressBar />
        <Navigation />

        <main className="relative z-10">
          <Hero />
          <WorkShowcase />
          <ExperienceSection />
          <SkillsExplorer />
          <About />
          <EducationSection />
          <AchievementsSection />
          <CurrentlyExploringAndGitHub />
          <Contact />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
