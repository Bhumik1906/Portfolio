import {
  getHomepageFeatured,
  getHomepageIndex,
  ProjectEntry,
} from "@/data/projects";
import TransitionLink from "@/components/transitions/TransitionLink";
import PrintersFlower from "@/components/brand/PrintersFlower";
import {
  HandArrow,
  TornEdgeDivider,
} from "@/components/sketchbook/Illustrations";

function FeaturedPlate({ project }: { project: ProjectEntry }) {
  const firstMedia = project.media?.[0];

  if (firstMedia) {
    return (
      <figure className="relative">
        {/* Washi tape detail anchoring the printed screenshot */}
        <span
          aria-hidden="true"
          className="washi-tape absolute -top-2.5 left-6 w-16 h-5 -rotate-[5deg] z-10 pointer-events-none"
        />
        <div className="relative bg-[#F6F5F0] p-2 sm:p-2.5 border border-[var(--work-line)] shadow-[0_18px_40px_rgba(17,17,22,0.12)]">
          <div className="overflow-hidden bg-[#CFCFE0]">
            <img
              src={firstMedia.src}
              alt={firstMedia.alt}
              width={firstMedia.width}
              height={firstMedia.height}
              loading="lazy"
              className="w-full aspect-[16/10] object-cover object-top block transition-transform duration-500 group-hover:scale-[1.03]"
            />
          </div>
        </div>
        {firstMedia.caption && (
          <figcaption className="mt-3 text-xs font-mono-tech text-[var(--work-muted)]">
            {firstMedia.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  // Deliberate typographic plate when no authentic screenshot is supplied
  // Stacks vertically below sm (640px) to eliminate any narrow-screen overflow.
  if (project.slug === "nomi") {
    return (
      <figure className="relative">
        <span
          aria-hidden="true"
          className="washi-tape absolute -top-2.5 right-8 w-16 h-5 rotate-[4deg] z-10 pointer-events-none"
        />
        <div className="relative bg-[#111116] text-[#F6F5F0] p-6 sm:p-9 lg:p-10 min-h-[250px] sm:aspect-[16/10] flex flex-col justify-between gap-6 border border-[#111116]/20 shadow-[0_20px_42px_rgba(17,17,22,0.18)]">
          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.68rem] font-mono-tech uppercase tracking-[0.14em] text-[#BEBDB6]">
            <span>Rounding vs. Whole Paise</span>
            <span className="text-[#A49AFF]">₹100 ÷ 3</span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-8 items-end">
            <div className="min-w-0">
              <div className="font-display font-light text-[clamp(2rem,3.8vw,3.4rem)] leading-none tabular-nums text-[#BEBDB6]">
                ₹99.99
              </div>
              <p className="mt-2 text-xs font-mono-tech tabular-nums text-[#BEBDB6] break-words">
                33.33 + 33.33 + 33.33
              </p>
            </div>
            <div className="border-t sm:border-t-0 sm:border-l border-[#6F63E9] pt-4 sm:pt-0 sm:pl-6 min-w-0">
              <div className="font-display font-medium text-[clamp(2rem,3.8vw,3.4rem)] leading-none tabular-nums text-[#F6F5F0]">
                ₹100.00
              </div>
              <p className="mt-2 text-xs font-mono-tech tabular-nums text-[#A49AFF] break-words">
                33.34 + 33.33 + 33.33
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 text-[0.68rem] font-mono-tech text-[#BEBDB6]">
            <span>Remainder distributed explicitly so shared totals always match.</span>
            <span className="font-hand text-base text-[#A49AFF] -rotate-2">
              +1 paisa
            </span>
          </div>
        </div>
        <figcaption className="mt-3 text-xs font-mono-tech text-[var(--work-muted)]">
          Nomi — exact minor-unit bill splitting (interactive calculator inside case study).
        </figcaption>
      </figure>
    );
  }

  return (
    <div className="relative bg-[#F6F5F0] p-2.5 border border-[var(--work-line)] shadow-[0_18px_40px_rgba(17,17,22,0.10)]">
      <div className="aspect-[16/10] bg-[var(--work-surface)] p-6 sm:p-10 flex flex-col justify-between">
        <div className="flex items-center justify-between text-[0.68rem] font-mono-tech uppercase tracking-[0.14em] text-[var(--work-muted)]">
          <span>{project.domain}</span>
          <span>{project.year}</span>
        </div>
        <div className="font-display font-medium text-[clamp(2rem,3.6vw,3rem)] leading-[1.04] text-[var(--work-ink)]">
          {project.title}
        </div>
        <div className="text-xs font-mono-tech text-[var(--work-muted)]">
          {project.technologies.slice(0, 4).join(" · ")}
        </div>
      </div>
    </div>
  );
}

export default function WorkShowcase() {
  const featured = getHomepageFeatured();
  const indexList = getHomepageIndex();
  const hasFeatured = featured.length > 0;
  const hasAny = hasFeatured || indexList.length > 0;
  const totalPublished = featured.length + indexList.length;

  return (
    <section
      id="work"
      className="work-band relative bg-[var(--work-bg)] text-[var(--work-ink)]"
    >
      {/* Organic hand-torn edge separating dark cover from pale-grey exhibition sheet */}
      <TornEdgeDivider fill="#DCDDE5" bg="var(--bg)" id="work-torn-top" />

      <div className="max-w-[1440px] mx-auto gutter py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Stationary sticky heading on desktop (Fudali-inspired) with scroll-rotating fleuron */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <div className="flex items-center gap-3 mb-4">
              <span className="scroll-work-flower inline-flex">
                <PrintersFlower
                  size={24}
                  color="#6F63E9"
                  secondaryColor="#4337BA"
                  centerColor="#111116"
                />
              </span>
              <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--work-violet)]">
                Chapter 01 · Work Index
              </p>
            </div>

            <h2 className="font-display font-normal text-[clamp(3.1rem,5.8vw,4.9rem)] leading-[0.94] tracking-[-0.04em] text-[var(--work-ink)]">
              Selected
              <br />
              work
            </h2>

            <p className="mt-5 text-sm sm:text-[0.98rem] text-[var(--work-muted)] leading-relaxed max-w-[30ch]">
              Software projects with real working logic, honest constraints, and direct case studies.
            </p>

            {totalPublished > 0 && (
              <div className="mt-7 flex items-center gap-3 text-[var(--work-violet)]">
                <span className="font-hand text-xl -rotate-3">
                  {String(totalPublished).padStart(2, "0")}{" "}
                  {totalPublished === 1 ? "entry" : "entries"} live
                </span>
                <HandArrow direction="up-right" className="w-8 h-5 rotate-12" />
              </div>
            )}
          </div>

          {/* Right 8 columns — staggered offset plates with opposing scroll drift */}
          <div className="lg:col-span-8 space-y-16">
            {!hasAny && (
              <div className="py-12 border-t border-[var(--work-line)]">
                <p className="text-base text-[var(--work-ink)]">
                  No projects are published right now.
                </p>
                <p className="mt-2 text-sm text-[var(--work-muted)]">
                  Explore the{" "}
                  <TransitionLink
                    href="/playground"
                    className="text-[var(--work-violet)] underline underline-offset-4"
                  >
                    Playground
                  </TransitionLink>{" "}
                  or visit the separate editing desk while new entries are prepared.
                </p>
              </div>
            )}

            {hasFeatured && (
              <div className="space-y-24">
                {featured.map((project, idx) => (
                  <article
                    key={project.slug}
                    id={`project-${project.slug}`}
                    className={`group ${
                      idx % 2 === 1
                        ? "lg:pl-10 scroll-work-col-b"
                        : "lg:pr-10 scroll-work-col-a"
                    }`}
                  >
                    <TransitionLink
                      href={`/projects/${project.slug}`}
                      data-cursor="View"
                      className="block"
                    >
                      <FeaturedPlate project={project} />
                    </TransitionLink>

                    <div className="mt-6 pt-5 border-t border-[var(--work-line)] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="max-w-[50ch]">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[0.7rem] text-[var(--work-muted)] mb-1.5">
                          <span className="px-1.5 py-0.5 bg-[#6F63E9] text-[#F6F5F0] text-[0.64rem]">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{project.domain}</span>
                          <span>·</span>
                          <span>{project.year}</span>
                          <span>·</span>
                          <span>{project.status}</span>
                        </div>

                        <h3 className="font-display text-3xl sm:text-[2.3rem] font-medium tracking-[-0.03em] leading-[1.06] text-[var(--work-ink)]">
                          <TransitionLink
                            href={`/projects/${project.slug}`}
                            data-cursor="View"
                            className="hover:text-[var(--work-violet)] transition-colors"
                          >
                            {project.title}
                          </TransitionLink>
                        </h3>

                        <p className="mt-2.5 text-sm sm:text-[0.96rem] text-[var(--work-muted)] leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-start sm:items-end gap-x-5 gap-y-1 shrink-0 pt-1">
                        <TransitionLink
                          href={`/projects/${project.slug}`}
                          data-cursor="View"
                          className="min-h-[40px] inline-flex items-center gap-1 text-sm font-medium text-[var(--work-ink)] hover:text-[var(--work-violet)] quiet-link"
                        >
                          <span>Case study</span>
                          <span aria-hidden="true">→</span>
                        </TransitionLink>

                        {project.links.live && (
                          <a
                            href={project.links.live}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="Open"
                            className="min-h-[40px] inline-flex items-center gap-1 text-xs font-mono-tech text-[var(--work-violet)] hover:text-[var(--work-ink)] quiet-link"
                          >
                            <span>{project.links.liveLabel || "Live site"}</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}

                        {project.links.source && (
                          <a
                            href={project.links.source}
                            target="_blank"
                            rel="noopener noreferrer"
                            data-cursor="Open"
                            className="min-h-[40px] inline-flex items-center gap-1 text-xs font-mono-tech text-[var(--work-muted)] hover:text-[var(--work-ink)] quiet-link"
                          >
                            <span>Source</span>
                            <span aria-hidden="true">↗</span>
                          </a>
                        )}
                      </div>
                    </div>
                  </article>
                ))}
              </div>
            )}

            {/* Compact scalable Work Index for remaining published entries */}
            {indexList.length > 0 && (
              <div
                className={
                  hasFeatured ? "pt-12 border-t border-[var(--work-line)]" : ""
                }
              >
                <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--work-muted)] mb-5">
                  {hasFeatured ? "More published work" : "Published index"}
                </h3>
                <ul className="divide-y divide-[var(--work-line)] border-y border-[var(--work-line)]">
                  {indexList.map((project) => (
                    <li key={project.slug}>
                      <TransitionLink
                        href={`/projects/${project.slug}`}
                        data-cursor="View"
                        className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 group"
                      >
                        <div className="min-w-0">
                          <span className="font-display text-lg font-medium text-[var(--work-ink)] group-hover:text-[var(--work-violet)] transition-colors">
                            {project.title}
                          </span>
                          <span className="block sm:inline sm:ml-3 text-xs font-mono-tech text-[var(--work-muted)]">
                            {project.domain}
                          </span>
                        </div>
                        <span className="text-xs font-mono-tech tabular-nums text-[var(--work-muted)] shrink-0">
                          {project.year} · Read →
                        </span>
                      </TransitionLink>
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
