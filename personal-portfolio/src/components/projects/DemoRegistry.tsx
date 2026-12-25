"use client";

import React from "react";
import type { DemoKey } from "@/data/projects";
import NomiSplitDemo from "@/components/interactions/NomiSplitDemo";
import TrashDashMiniDemo from "@/components/interactions/TrashDashMiniDemo";

/**
 * Registry mapping project `demoKey` strings to their real interactive components.
 * New standard projects need no entry here unless they ship a specialized interactive demo.
 */
const DEMO_REGISTRY: Record<DemoKey, () => React.ReactElement> = {
  "nomi-split": () => <NomiSplitDemo variant="case-study" />,
  "trashdash-sort": () => <TrashDashMiniDemo />,
};

export default function ProjectDemo({ demoKey }: { demoKey?: DemoKey }) {
  if (!demoKey) return null;
  const render = DEMO_REGISTRY[demoKey];
  return render ? render() : null;
}
