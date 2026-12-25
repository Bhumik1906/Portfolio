import assert from "node:assert/strict";
import test from "node:test";
import type { ProjectEntry } from "../data/projects.ts";
import {
  getFeaturedProjects,
  getIndexProjects,
  getProjectBySlugFrom,
  getSitemapProjectSlugs,
  getVisibleProjects,
  searchProjects,
} from "./projects.ts";

function makeFixture(
  overrides: Partial<ProjectEntry> & { slug: string; title: string; date: string }
): ProjectEntry {
  return {
    year: overrides.date.slice(0, 4),
    domain: "Software",
    status: "Shipped",
    summary: "Short summary.",
    problem: "Problem statement.",
    contribution: "Contribution.",
    decision: { title: "Decision", body: "Body." },
    tradeOff: { title: "Trade-off", body: "Body." },
    evidence: "Evidence.",
    technologies: ["TypeScript"],
    links: {},
    publicationState: "published",
    ...overrides,
  };
}

test("0 projects fixture yields empty featured, index, and sitemap safely", () => {
  const empty: ProjectEntry[] = [];
  assert.deepEqual(getVisibleProjects(empty), []);
  assert.deepEqual(getFeaturedProjects(empty), []);
  assert.deepEqual(getIndexProjects(empty), []);
  assert.deepEqual(getSitemapProjectSlugs(empty), []);
});

test("1 project fixture without media or demo works cleanly", () => {
  const single = [
    makeFixture({
      slug: "only-one",
      title: "Only One",
      date: "2026-01",
      featuredOrder: 1,
    }),
  ];
  assert.equal(getFeaturedProjects(single).length, 1);
  assert.equal(getIndexProjects(single).length, 0);
  assert.equal(getFeaturedProjects(single)[0].media, undefined);
  assert.equal(getFeaturedProjects(single)[0].demoKey, undefined);
  assert.deepEqual(getSitemapProjectSlugs(single), ["only-one"]);
});

test("2 projects fixture with one draft keeps draft out of production & sitemap", () => {
  const two = [
    makeFixture({ slug: "live-one", title: "Live One", date: "2026-05" }),
    makeFixture({
      slug: "secret-draft",
      title: "Secret Draft",
      date: "2026-12",
      publicationState: "draft",
      featuredOrder: 1,
    }),
  ];
  // Production mode excludes draft everywhere
  assert.deepEqual(
    getVisibleProjects(two, { includeDrafts: false }).map((p) => p.slug),
    ["live-one"]
  );
  assert.deepEqual(getFeaturedProjects(two, { includeDrafts: false }), []);
  assert.deepEqual(
    getIndexProjects(two, { includeDrafts: false }).map((p) => p.slug),
    ["live-one"]
  );
  assert.deepEqual(getSitemapProjectSlugs(two), ["live-one"]);
  assert.deepEqual(
    searchProjects(two, "secret", { includeDrafts: false }),
    []
  );
  assert.equal(
    getProjectBySlugFrom(two, "secret-draft", { includeDrafts: false }),
    undefined
  );

  // Local preview mode can view drafts
  assert.deepEqual(
    getVisibleProjects(two, { includeDrafts: true }).map((p) => p.slug),
    ["secret-draft", "live-one"]
  );
});

test("6 projects fixture caps featured at 3 and moves extras to index deterministically", () => {
  const six: ProjectEntry[] = [
    makeFixture({ slug: "p1", title: "One", date: "2026-01", featuredOrder: 2 }),
    makeFixture({ slug: "p2", title: "Two", date: "2026-02", featuredOrder: 1 }),
    makeFixture({ slug: "p3", title: "Three", date: "2026-03", featuredOrder: 3 }),
    makeFixture({
      slug: "p4",
      title: "Four — An Intentionally Very Long Project Title For Layout Wrapping",
      date: "2026-06",
    }),
    makeFixture({ slug: "p5", title: "Five", date: "2026-04" }),
    makeFixture({
      slug: "p6",
      title: "Six Archived",
      date: "2025-12",
      publicationState: "archived",
    }),
  ];

  assert.deepEqual(
    getFeaturedProjects(six).map((p) => p.slug),
    ["p2", "p1", "p3"]
  );
  assert.deepEqual(
    getIndexProjects(six).map((p) => p.slug),
    ["p4", "p5"]
  );
  assert.equal(getSitemapProjectSlugs(six).includes("p6"), false);
});

test("12 projects fixture maintains deterministic ordering and full reachability", () => {
  const twelve: ProjectEntry[] = Array.from({ length: 12 }, (_, idx) =>
    makeFixture({
      slug: `proj-${String(idx + 1).padStart(2, "0")}`,
      title: `Project ${idx + 1}`,
      date: `2026-${String((idx % 12) + 1).padStart(2, "0")}`,
      featuredOrder: idx < 3 ? ((idx + 1) as 1 | 2 | 3) : undefined,
      publicationState: idx === 11 ? "draft" : "published",
    })
  );

  const featured = getFeaturedProjects(twelve);
  const index = getIndexProjects(twelve);
  assert.equal(featured.length, 3);
  assert.equal(index.length, 8);
  assert.equal(getSitemapProjectSlugs(twelve).length, 11);

  const union = new Set([...featured, ...index].map((p) => p.slug));
  assert.equal(union.size, 11);
  assert.equal(union.has("proj-12"), false);

  // Verify index is strictly sorted newest date first
  for (let i = 1; i < index.length; i++) {
    assert.ok(index[i - 1].date >= index[i].date);
  }
});
