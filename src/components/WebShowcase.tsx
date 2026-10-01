"use client";

import { useRef, useState } from "react";
import { WebProject, webProjects } from "@/data/portfolio";
import Container from "@/components/ui/Container";
import SectionHeader from "@/components/ui/SectionHeader";

const webThemes = [
  {
    accent: "#6c63ff",
    glow: "rgba(108, 99, 255, 0.18)",
    badge: "ENTERPRISE SAAS",
    tagline: "REAL-TIME ANALYTICS ENGINE",
    type: "analytics",
  },
  {
    accent: "#00f0ff",
    glow: "rgba(0, 240, 255, 0.18)",
    badge: "INTERACTIVE 3D",
    tagline: "WEBGL CREATIVE EXPERIENCE",
    type: "creative",
  },
  {
    accent: "#10b981",
    glow: "rgba(16, 185, 129, 0.18)",
    badge: "FULL-STACK PLATFORM",
    tagline: "NEXT.JS 16 & ULTRA-LOW LATENCY",
    type: "platform",
  },
];

export default function WebShowcase() {
  return (
    <section id="websites" className="section-padding relative border-t border-white/[0.06] overflow-hidden">
      <Container>
        {/* Standardized Section Header */}
        <SectionHeader
          eyebrow="02 / SHOWCASE"
          title="WEB / DEVELOPMENT"
          description="Interactive web applications and digital platforms engineered with modern TypeScript, high performance, and clean design."
        />

        {/* Alternating Project Rows with Identical Grid & Dividers */}
        <div className="flex flex-col divide-y divide-white/[0.08] border-y border-white/[0.08]">
          {webProjects.map((project, index) => {
            const projectNumber = String(index + 1).padStart(2, "0");
            const theme = webThemes[index % webThemes.length];
            return (
              <WebProjectRow
                key={project.id}
                project={project}
                number={projectNumber}
                total={String(webProjects.length).padStart(2, "0")}
                index={index}
                theme={theme}
              />
            );
          })}
        </div>
      </Container>
    </section>
  );
}

function WebProjectRow({
  project,
  number,
  total,
  index,
  theme,
}: {
  project: WebProject;
  number: string;
  total: string;
  index: number;
  theme: { accent: string; glow: string; badge: string; tagline: string; type: string };
}) {
  const cardRef = useRef<HTMLDivElement>(null);
  const windowRef = useRef<HTMLDivElement>(null);
  const [reflectionPos, setReflectionPos] = useState({ x: 50, y: 50, opacity: 0 });
  const [activeTab, setActiveTab] = useState<"desktop" | "mobile">("desktop");
  const isReversed = index % 2 === 1;

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current || !windowRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;

    // Controlled subtle tilt within 3 degrees
    const rotX = ((y - centerY) / centerY) * -2.5;
    const rotY = ((x - centerX) / centerX) * 3;
    windowRef.current.style.transform = `rotateX(${rotX}deg) rotateY(${rotY}deg) scale3d(1.015, 1.015, 1.015)`;

    // Compute specular glass reflection coordinate
    const percentX = (x / rect.width) * 100;
    const percentY = (y / rect.height) * 100;
    setReflectionPos({ x: percentX, y: percentY, opacity: 0.15 });
  };

  const handleMouseLeave = () => {
    if (windowRef.current) {
      windowRef.current.style.transform = "rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";
    }
    setReflectionPos((prev) => ({ ...prev, opacity: 0 }));
  };

  return (
    <div
      ref={cardRef}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className="group relative py-14 sm:py-20 transition-colors duration-300"
      style={{ perspective: 1200 }}
    >
      {/* Dynamic Ambient Glow behind the row */}
      <div
        className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none rounded-3xl"
        style={{
          background: `radial-gradient(ellipse at ${isReversed ? "30%" : "70%"} 50%, ${theme.glow}, transparent 70%)`,
        }}
      />

      {/* Strict 12-Column Grid with Alternating Left/Right Layout on Desktop */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-14 items-center relative z-10">
        {/* Project Information (5 cols) - Alternates between Left and Right on Desktop */}
        <div
          className={`order-1 ${
            isReversed
              ? "lg:order-2 lg:col-span-5 lg:pl-4"
              : "lg:order-1 lg:col-span-5 lg:pr-4"
          } flex flex-col items-start justify-center`}
        >
          {/* Metadata Row */}
          <div className="flex items-center gap-3 mb-3">
            <span
              className="text-xs font-mono font-bold tracking-widest"
              style={{ color: theme.accent }}
            >
              PROJECT {number} // {total}
            </span>
            <span className="w-6 h-[1px] bg-white/20" />
            <span className="text-xs font-mono tracking-widest uppercase text-[#888899]">
              {theme.badge}
            </span>
          </div>

          {/* Project Title */}
          <h3 className="text-2xl sm:text-3xl lg:text-[2.2rem] font-bold text-white tracking-tight mb-3">
            {project.title}
          </h3>

          {/* Tagline / Subtitle */}
          <div className="text-xs font-mono tracking-wider uppercase mb-3" style={{ color: theme.accent }}>
            // {theme.tagline}
          </div>

          {/* Short Description */}
          <p className="text-sm md:text-base text-[#94a3b8] leading-relaxed mb-6 font-normal max-w-md">
            {project.description}
          </p>

          {/* Technology Badges */}
          <div className="mb-8 flex flex-wrap gap-2">
            {project.technologies.map((tech) => (
              <span
                key={tech}
                className="text-xs px-3 py-1.5 rounded-md bg-white/[0.04] border border-white/10 text-[#cbd5e1] font-mono group-hover:border-white/20 transition-colors"
              >
                {tech}
              </span>
            ))}
          </div>

          {/* Action Trigger */}
          <div>
            <a
              href={project.url}
              target="_blank"
              rel="noopener noreferrer"
              data-cursor="VISIT"
              className="magnetic-btn inline-flex py-3.5 px-7 rounded-full border border-white/20 hover:border-white/50 bg-white/[0.03] hover:bg-white/[0.08] transition-all shadow-lg"
              style={{ "--accent": theme.accent } as React.CSSProperties}
            >
              <span className="w-2 h-2 rounded-full" style={{ backgroundColor: theme.accent }} />
              <span className="text-xs font-semibold tracking-wider text-white">VIEW LIVE PROJECT</span>
              <span className="arrow text-sm text-white">↗</span>
            </a>
          </div>
        </div>

        {/* Realistic Floating Browser Window Mockup (7 cols) - Alternates on Desktop */}
        <div
          className={`order-2 ${
            isReversed ? "lg:order-1 lg:col-span-7" : "lg:order-2 lg:col-span-7"
          }`}
        >
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            data-cursor="VISIT"
            className="block"
          >
            <div
              ref={windowRef}
              className="relative aspect-[16/10] w-full rounded-2xl overflow-hidden bg-[#0a0a10] border border-white/10 shadow-2xl transition-all duration-300 group-hover:border-white/25"
              style={{
                transformStyle: "preserve-3d",
                transition: "transform 0.25s ease-out, border-color 0.3s ease, box-shadow 0.3s ease",
                boxShadow: `0 20px 50px -15px rgba(0,0,0,0.7)`,
              }}
            >
              {/* Dynamic Glass Specular Highlight Sweep */}
              <div
                className="absolute inset-0 pointer-events-none z-30 transition-opacity duration-300"
                style={{
                  background: `radial-gradient(circle 350px at ${reflectionPos.x}% ${reflectionPos.y}%, rgba(255, 255, 255, ${reflectionPos.opacity}), transparent)`,
                }}
              />

              {/* Browser Window Chrome (Fixed 40px height) */}
              <div className="h-[40px] px-4 bg-[#111118] border-b border-white/[0.08] flex items-center justify-between relative z-20">
                {/* Traffic lights */}
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ff5f56]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#ffbd2e]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#27c93f]" />
                </div>

                {/* URL Bar */}
                <div className="flex items-center gap-2 px-3.5 py-1 rounded-md bg-white/[0.04] border border-white/5 text-[0.68rem] font-mono text-[#888899] tracking-wider truncate max-w-[280px]">
                  <span className="text-white/30">🔒</span>
                  <span>https://{project.title.toLowerCase().replace(/\s+/g, "")}.io</span>
                </div>

                {/* Device Viewport Selector Toggle */}
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTab("desktop");
                    }}
                    className={`px-2 py-0.5 rounded text-[0.62rem] font-mono transition-colors ${
                      activeTab === "desktop"
                        ? "bg-white/10 text-white font-semibold"
                        : "text-white/40 hover:text-white/70"
                    }`}
                  >
                    1920px
                  </button>
                  <button
                    type="button"
                    onClick={(e) => {
                      e.preventDefault();
                      setActiveTab("mobile");
                    }}
                    className={`px-2 py-0.5 rounded text-[0.62rem] font-mono transition-colors ${
                      activeTab === "mobile"
                        ? "bg-white/10 text-white font-semibold"
                        : "text-white/40 hover:text-white/70"
                    }`}
                  >
                    390px
                  </button>
                </div>
              </div>

              {/* Viewport Frame Content: Bespoke Miniature Digital Interface */}
              <div className="h-[calc(100%-40px)] bg-[#07070c] overflow-hidden flex flex-col justify-between p-5 sm:p-7 relative select-none">
                {/* Ambient Radial Gradient Accent */}
                <div
                  className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-36 rounded-full blur-3xl pointer-events-none opacity-40 group-hover:opacity-70 transition-opacity duration-500"
                  style={{ backgroundColor: theme.accent }}
                />

                {/* Miniature App Navigation Bar */}
                <div className="flex justify-between items-center relative z-10 pb-3 border-b border-white/[0.06]">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2 h-2 rounded-full animate-ping"
                      style={{ backgroundColor: theme.accent }}
                    />
                    <span className="text-xs font-mono font-bold tracking-wider text-white">
                      {project.title.toUpperCase()}
                    </span>
                  </div>

                  <div className="flex items-center gap-3">
                    <span className="text-[0.65rem] font-mono text-[#888899] hidden sm:inline">
                      {project.technologies.slice(0, 2).join(" · ")}
                    </span>
                    <span
                      className="text-[0.65rem] font-mono px-2 py-0.5 rounded border"
                      style={{
                        color: theme.accent,
                        backgroundColor: `${theme.accent}15`,
                        borderColor: `${theme.accent}30`,
                      }}
                    >
                      LIVE V2.4
                    </span>
                  </div>
                </div>

                {/* Project-Specific Interactive Mockup Display */}
                {index === 0 && (
                  /* Type 1: Analytics / Cloud Platform Dashboard with Sparkline Chart */
                  <div className="relative z-10 my-auto py-2">
                    <div className="flex justify-between items-end mb-3">
                      <div>
                        <span className="text-[0.6rem] font-mono text-[#71717a] uppercase tracking-wider block">
                          SYSTEM PERFORMANCE
                        </span>
                        <div className="text-lg sm:text-2xl font-bold text-white tracking-tight">
                          28.4K <span className="text-xs font-mono text-[#27c93f]">+14.2%</span>
                        </div>
                      </div>
                      <div className="flex gap-1 text-[0.62rem] font-mono text-[#71717a]">
                        <span className="px-1.5 py-0.5 rounded bg-white/5 text-white">7D</span>
                        <span className="px-1.5 py-0.5">30D</span>
                        <span className="px-1.5 py-0.5">1Y</span>
                      </div>
                    </div>

                    {/* SVG Sparkline Graph */}
                    <div className="h-16 w-full relative mb-3">
                      <svg className="w-full h-full overflow-visible" preserveAspectRatio="none" viewBox="0 0 100 40">
                        <defs>
                          <linearGradient id={`grad-${index}`} x1="0%" y1="0%" x2="0%" y2="100%">
                            <stop offset="0%" stopColor={theme.accent} stopOpacity="0.4" />
                            <stop offset="100%" stopColor={theme.accent} stopOpacity="0.0" />
                          </linearGradient>
                        </defs>
                        <path
                          d="M0,35 Q15,30 25,20 T50,15 T75,8 T100,4 L100,40 L0,40 Z"
                          fill={`url(#grad-${index})`}
                        />
                        <path
                          d="M0,35 Q15,30 25,20 T50,15 T75,8 T100,4"
                          fill="none"
                          stroke={theme.accent}
                          strokeWidth="2"
                        />
                        <circle cx="100" cy="4" r="3" fill="#ffffff" />
                      </svg>
                    </div>

                    {/* Miniature Cards */}
                    <div className="grid grid-cols-3 gap-2.5">
                      <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                        <span className="text-[0.58rem] font-mono text-[#71717a]">LATENCY</span>
                        <div className="text-xs font-bold text-white mt-0.5">11ms</div>
                      </div>
                      <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                        <span className="text-[0.58rem] font-mono text-[#71717a]">STACK</span>
                        <div className="text-xs font-bold text-white mt-0.5 truncate">
                          {project.technologies[0]}
                        </div>
                      </div>
                      <div className="p-2 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                        <span className="text-[0.58rem] font-mono text-[#71717a]">UPTIME</span>
                        <div className="text-xs font-bold text-[#27c93f] mt-0.5">99.98%</div>
                      </div>
                    </div>
                  </div>
                )}

                {index === 1 && (
                  /* Type 2: 3D Interactive Creative Studio Showcase */
                  <div className="relative z-10 my-auto py-2">
                    <div className="p-4 rounded-xl bg-white/[0.02] border border-white/10 backdrop-blur-md relative overflow-hidden">
                      <div className="flex justify-between items-center mb-2">
                        <span className="text-[0.6rem] font-mono text-[#00f0ff] tracking-widest uppercase">
                          WEBGL 3D VIEWPORT // ACTIVE
                        </span>
                        <span className="text-[0.6rem] font-mono text-[#71717a]">60.0 FPS</span>
                      </div>
                      <h5 className="text-base sm:text-xl font-bold text-white tracking-tight">
                        Kinetic Motion &amp; Three.js
                      </h5>
                      <p className="text-xs text-[#94a3b8] mt-1 max-w-sm line-clamp-2">
                        {project.description}
                      </p>

                      <div className="mt-4 flex items-center justify-between pt-2 border-t border-white/[0.06]">
                        <div className="flex gap-2">
                          <span className="text-[0.6rem] font-mono px-2 py-0.5 rounded bg-white/5 text-[#cbd5e1]">
                            SHADERS
                          </span>
                          <span className="text-[0.6rem] font-mono px-2 py-0.5 rounded bg-white/5 text-[#cbd5e1]">
                            POST-FX
                          </span>
                        </div>
                        <span className="text-[0.65rem] font-mono text-[#00f0ff]">● RENDER READY</span>
                      </div>
                    </div>
                  </div>
                )}

                {index === 2 && (
                  /* Type 3: Full-Stack Code & High-Performance Platform */
                  <div className="relative z-10 my-auto py-2">
                    <div className="p-4 rounded-xl bg-[#030308] border border-white/10 font-mono text-xs">
                      <div className="flex items-center justify-between text-[0.62rem] text-[#666677] mb-2 pb-1 border-b border-white/[0.06]">
                        <span>app/showcase/page.tsx</span>
                        <span className="text-[#10b981]">✓ TYPESCRIPT CHECKED</span>
                      </div>
                      <div className="space-y-1 text-[0.68rem]">
                        <div className="text-[#888899]">
                          <span className="text-[#818cf8]">import</span> &#123; createEngine &#125; <span className="text-[#818cf8]">from</span> <span className="text-[#10b981]">&quot;@core/motion&quot;</span>;
                        </div>
                        <div className="text-[#888899]">
                          <span className="text-[#f59e0b]">const</span> experience = <span className="text-[#38bdf8]">createEngine</span>&#40;&#123; fps: <span className="text-[#10b981]">120</span> &#125;&#41;;
                        </div>
                        <div className="text-white">
                          <span className="text-[#818cf8]">export default</span> <span className="text-[#f59e0b]">async function</span> <span className="text-[#38bdf8]">Platform</span>&#40;&#41; &#123;
                        </div>
                      </div>
                      <div className="mt-3 flex gap-2">
                        <span className="text-[0.58rem] px-2 py-0.5 rounded bg-[#10b981]/15 text-[#10b981] border border-[#10b981]/30">
                          PERF: 100/100
                        </span>
                        <span className="text-[0.58rem] px-2 py-0.5 rounded bg-white/5 text-[#cbd5e1]">
                          EDGE RUNTIME
                        </span>
                      </div>
                    </div>
                  </div>
                )}

                {/* Miniature App Footer Bar */}
                <div className="flex justify-between items-center text-xs font-mono text-[#71717a] pt-3 border-t border-white/[0.06] relative z-10">
                  <span className="group-hover:text-white transition-colors inline-flex items-center gap-1.5">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#27c93f] animate-pulse" />
                    <span>LAUNCH DEMO</span>
                    <span className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform">
                      ↗
                    </span>
                  </span>
                  <span className="text-[0.68rem] text-[#666677]">100% RESPONSIVE ENGINE</span>
                </div>
              </div>
            </div>
          </a>
        </div>
      </div>
    </div>
  );
}
