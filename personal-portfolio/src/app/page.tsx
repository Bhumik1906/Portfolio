import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import PageTurnStage from "@/components/home/PageTurnStage";
import WorkShowcase from "@/components/WorkShowcase";
import ExperienceSection from "@/components/ExperienceSection";
import SkillsNotebook from "@/components/SkillsNotebook";
import About from "@/components/About";
import Contact from "@/components/Contact";
import ScrollDirector from "@/components/home/ScrollDirector";
import SketchPad from "@/components/sketchbook/SketchPad";

export default function Home() {
  return (
    <div className="min-h-screen bg-[var(--bg)] text-[var(--ink)]">
      <ScrollDirector />
      <Navigation />
      <main>
        <PageTurnStage hero={<Hero />} />
        <WorkShowcase />
        <ExperienceSection />
        <SkillsNotebook />
        <About />
      </main>
      <Contact />
      <SketchPad />
    </div>
  );
}
