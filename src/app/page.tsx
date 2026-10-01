import Navigation from "@/components/Navigation";
import CustomCursor from "@/components/CustomCursor";
import Hero from "@/components/Hero";
import About from "@/components/About";
import VideoSection from "@/components/VideoSection";
import WebShowcase from "@/components/WebShowcase";
import Skills from "@/components/Skills";
import Process from "@/components/Process";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import SmoothScroll from "@/components/SmoothScroll";

export default function Home() {
  return (
    <SmoothScroll>
      <div className="relative min-h-screen bg-[#050505] text-[#f5f5f5] selection:bg-[#6c63ff]/30">
        <CustomCursor />
        <Navigation />

        <main className="relative z-10">
          <Hero />
          <About />
          <VideoSection />
          {/* <WebShowcase /> - hidden for now */}
          <Skills />
          <Process />
          <Contact />
        </main>

        <Footer />
      </div>
    </SmoothScroll>
  );
}
