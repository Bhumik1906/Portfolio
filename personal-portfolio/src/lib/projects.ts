import type { ProjectEntry } from "../data/projects";

export interface ProjectQueryOptions {
  includeDrafts?: boolean;
}

const MAX_FEATURED = 3;

function compareByDateThenSlug(a: ProjectEntry, b: ProjectEntry): number {
  const dateDiff = b.date.localeCompare(a.date);
  if (dateDiff !== 0) return dateDiff;
  return a.slug.localeCompare(b.slug);
}

/**
 * Returns visible projects sorted deterministically (newest date first, then slug).
 * Drafts are excluded unless `includeDrafts: true` (local preview only).
 * Archived entries are never returned publicly.
 */
export function getVisibleProjects(
  entries: ProjectEntry[],
  options: ProjectQueryOptions = {}
): ProjectEntry[] {
  const includeDrafts = Boolean(options.includeDrafts);
  return entries
    .filter((entry) => {
      if (entry.publicationState === "published") return true;
      if (includeDrafts && entry.publicationState === "draft") return true;
      return false;
    })
    .sort(compareByDateThenSlug);
}

/**
 * Returns up to 3 explicitly featured projects ordered by `featuredOrder`.
 */
export function getFeaturedProjects(
  entries: ProjectEntry[],
  options: ProjectQueryOptions = {}
): ProjectEntry[] {
  return getVisibleProjects(entries, options)
    .filter((entry) => typeof entry.featuredOrder === "number")
    .sort((a, b) => {
      const orderDiff = (a.featuredOrder ?? 99) - (b.featuredOrder ?? 99);
      if (orderDiff !== 0) return orderDiff;
      return compareByDateThenSlug(a, b);
    })
    .slice(0, MAX_FEATURED);
}

/**
 * Returns all visible projects NOT currently shown in the featured slots.
 * If no projects are featured, returns the full visible collection.
 */
export function getIndexProjects(
  entries: ProjectEntry[],
  options: ProjectQueryOptions = {}
): ProjectEntry[] {
  const featuredSlugs = new Set(
    getFeaturedProjects(entries, options).map((entry) => entry.slug)
  );
  return getVisibleProjects(entries, options).filter(
    (entry) => !featuredSlugs.has(entry.slug)
  );
}

export function getProjectBySlugFrom(
  entries: ProjectEntry[],
  slug: string,
  options: ProjectQueryOptions = {}
): ProjectEntry | undefined {
  return getVisibleProjects(entries, options).find(
    (entry) => entry.slug === slug
  );
}

/**
 * Production sitemap strictly includes published projects only — never drafts or archived.
 */
export function getSitemapProjectSlugs(entries: ProjectEntry[]): string[] {
  return getVisibleProjects(entries, { includeDrafts: false }).map(
    (entry) => entry.slug
  );
}

/**
 * Command-palette / search helper over published entries only (drafts never leak in production).
 */
export function searchProjects(
  entries: ProjectEntry[],
  query: string,
  options: ProjectQueryOptions = {}
): ProjectEntry[] {
  const q = query.trim().toLowerCase();
  const visible = getVisibleProjects(entries, options);
  if (!q) return visible;
  return visible.filter(
    (entry) =>
      entry.title.toLowerCase().includes(q) ||
      entry.domain.toLowerCase().includes(q) ||
      entry.summary.toLowerCase().includes(q) ||
      entry.technologies.some((t) => t.toLowerCase().includes(q))
  );
}
