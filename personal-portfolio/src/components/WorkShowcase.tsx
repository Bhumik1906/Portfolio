import {
  getHomepageFeatured,
  getHomepageIndex,
  ProjectEntry,
} from "@/data/projects";
import TransitionLink from "@/components/transitions/TransitionLink";

function FeaturedPlate({ project }: { project: ProjectEntry }) {
  const firstMedia = project.media?.[0];

  if (firstMedia) {
    return (
      <figure>
        <div className="overflow-hidden bg-[#CFCFE0] border border-[var(--work-line)]">
          <img
            src={firstMedia.src}
            alt={firstMedia.alt}
            width={firstMedia.width}
            height={firstMedia.height}
            loading="lazy"
            className="w-full aspect-[16/10] object-cover object-top block transition-transform duration-500 group-hover:scale-[1.02]"
          />
        </div>
        {firstMedia.caption && (
          <figcaption className="mt-2.5 text-xs font-mono-tech text-[var(--work-muted)]">
            {firstMedia.caption}
          </figcaption>
        )}
      </figure>
    );
  }

  // Deliberate typographic plate when no authentic screenshot is supplied
  if (project.slug === "nomi") {
    return (
      <figure>
        <div className="aspect-[16/10] bg-[#121216] text-[#F6F5F0] p-7 sm:p-10 flex flex-col justify-between border border-[#121216]/15">
          <div className="flex items-center justify-between text-[0.68rem] font-mono-tech uppercase tracking-[0.14em] text-[#B8B7B0]">
            <span>Rounding vs. Whole Paise</span>
            <span className="text-[#A49AFF]">₹100 ÷ 3</span>
          </div>

          <div className="grid grid-cols-2 gap-6 sm:gap-8 items-end">
            <div>
              <div className="font-display font-light text-[clamp(2.2rem,4vw,3.4rem)] leading-none tabular-nums text-[#B8B7B0]">
                ₹99.99
              </div>
              <p className="mt-2 text-xs font-mono-tech tabular-nums text-[#B8B7B0]">
                33.33 + 33.33 + 33.33
              </p>
            </div>
            <div className="border-l border-[#6F63E9] pl-6">
              <div className="font-display font-light text-[clamp(2.2rem,4vw,3.4rem)] leading-none tabular-nums text-[#F6F5F0]">
                ₹100.00
              </div>
              <p className="mt-2 text-xs font-mono-tech tabular-nums text-[#A49AFF]">
                33.34 + 33.33 + 33.33
              </p>
            </div>
          </div>

          <div className="text-[0.68rem] font-mono-tech text-[#B8B7B0]">
            Remainder distributed explicitly so shared totals always match.
          </div>
        </div>
        <figcaption className="mt-2.5 text-xs font-mono-tech text-[var(--work-muted)]">
          Nomi — exact minor-unit bill splitting (interactive calculator inside case study).
        </figcaption>
      </figure>
    );
  }

  return (
    <div className="aspect-[16/10] bg-[var(--work-surface)] border border-[var(--work-line)] p-7 sm:p-10 flex flex-col justify-between">
      <div className="flex items-center justify-between text-[0.68rem] font-mono-tech uppercase tracking-[0.14em] text-[var(--work-muted)]">
        <span>{project.domain}</span>
        <span>{project.year}</span>
      </div>
      <div className="font-display font-light text-[clamp(2rem,3.6vw,3rem)] leading-[1.05] text-[var(--work-ink)]">
        {project.title}
      </div>
      <div className="text-xs font-mono-tech text-[var(--work-muted)]">
        {project.technologies.slice(0, 4).join(" · ")}
      </div>
    </div>
  );
}

export default function WorkShowcase() {
  const featured = getHomepageFeatured();
  const indexList = getHomepageIndex();
  const hasFeatured = featured.length > 0;
  const hasAny = hasFeatured || indexList.length > 0;

  return (
    <section
      id="work"
      className="work-band relative bg-[var(--work-bg)] text-[var(--work-ink)]"
    >
      {/* Clean perforated top edge transitioning from black cover to pale grey */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 16"
        preserveAspectRatio="none"
        className="w-full h-4 block bg-[var(--bg)]"
      >
        <defs>
          <pattern
            id="workPerfTop"
            width="28"
            height="16"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0 16 L0 7 A7 7 0 0 1 14 7 A7 7 0 0 1 28 7 L28 16 Z"
              fill="#DCDDE5"
            />
          </pattern>
        </defs>
        <rect width="1440" height="16" fill="url(#workPerfTop)" />
      </svg>

      <div className="max-w-[1440px] mx-auto gutter py-20 md:py-28">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
          {/* Sticky heading on desktop only; releases naturally at section boundary */}
          <div className="lg:col-span-4 lg:sticky lg:top-24">
            <p className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--work-violet)] mb-3">
              Work Index
            </p>
            <h2 className="font-display font-light text-[clamp(2.8rem,5.2vw,4.4rem)] leading-[0.98] tracking-[-0.035em] text-[var(--work-ink)]">
              Selected
              <br />
              work
            </h2>
            <p className="mt-5 text-sm sm:text-[0.95rem] text-[var(--work-muted)] leading-relaxed max-w-[30ch]">
              Software projects with real working logic, honest constraints, and direct case studies.
            </p>
          </div>

          {/* Right 8 columns — featured spreads + scalable published index */}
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

            {/* Up to 3 explicitly featured projects with staggered editorial offset */}
            {hasFeatured && (
              <div className="space-y-20">
                {featured.map((project, idx) => (
                  <article
                    key={project.slug}
                    id={`project-${project.slug}`}
                    className={`group ${idx % 2 === 1 ? "lg:pl-8" : "lg:pr-8"}`}
                  >
                    <TransitionLink
                      href={`/projects/${project.slug}`}
                      className="block"
                    >
                      <FeaturedPlate project={project} />
                    </TransitionLink>

                    <div className="mt-6 pt-5 border-t border-[var(--work-line)] flex flex-col sm:flex-row sm:items-start justify-between gap-4">
                      <div className="max-w-[50ch]">
                        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 font-mono-tech text-[0.7rem] text-[var(--work-muted)] mb-1.5">
                          <span className="text-[var(--work-violet)] font-medium">
                            {String(idx + 1).padStart(2, "0")}
                          </span>
                          <span>{project.domain}</span>
                          <span>·</span>
                          <span>{project.year}</span>
                          <span>·</span>
                          <span>{project.status}</span>
                        </div>

                        <h3 className="font-display text-3xl sm:text-[2.2rem] font-normal tracking-[-0.025em] leading-[1.08] text-[var(--work-ink)]">
                          <TransitionLink
                            href={`/projects/${project.slug}`}
                            className="hover:text-[var(--work-violet)] transition-colors"
                          >
                            {project.title}
                          </TransitionLink>
                        </h3>

                        <p className="mt-2.5 text-sm sm:text-[0.95rem] text-[var(--work-muted)] leading-relaxed">
                          {project.summary}
                        </p>
                      </div>

                      <div className="flex sm:flex-col items-start sm:items-end gap-x-5 gap-y-1 shrink-0 pt-1">
                        <TransitionLink
                          href={`/projects/${project.slug}`}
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

            {/* Compact accessible Work Index for remaining published entries (or all if none featured) */}
            {indexList.length > 0 && (
              <div className={hasFeatured ? "pt-12 border-t border-[var(--work-line)]" : ""}>
                <h3 className="font-mono-tech text-[0.7rem] uppercase tracking-[0.16em] text-[var(--work-muted)] mb-5">
                  {hasFeatured ? "More published work" : "Published index"}
                </h3>
                <ul className="divide-y divide-[var(--work-line)] border-y border-[var(--work-line)]">
                  {indexList.map((project) => (
                    <li key={project.slug}>
                      <TransitionLink
                        href={`/projects/${project.slug}`}
                        className="py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-2 group"
                      >
                        <div className="min-w-0">
                          <span className="font-display text-lg text-[var(--work-ink)] group-hover:text-[var(--work-violet)] transition-colors">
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
