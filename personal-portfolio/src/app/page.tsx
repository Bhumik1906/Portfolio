"use client";

import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WorkShowcase from "@/components/WorkShowcase";
import ExperienceSection from "@/components/ExperienceSection";
import SkillConstellation from "@/components/SkillConstellation";
import About from "@/components/About";
import Contact from "@/components/Contact";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
        <Navigation />
        <main>
          <Hero />
          <WorkShowcase />
          <ExperienceSection />
          <SkillConstellation />
          <About />
        </main>
        <Contact />
      </div>
    </SmoothScroll>
  );
}
