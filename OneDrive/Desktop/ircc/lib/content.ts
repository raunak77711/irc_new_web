import { events } from "@/content/events";
import { issues } from "@/content/magazine";
import { opportunities } from "@/content/opportunities";
import { research } from "@/content/research";
import { samples } from "@/content/samples";
import type { EventItem, MagazineIssue, Opportunity, ResearchItem } from "@/types/content";

/*
 * The only place pages read collections from. To move to a backend later, make
 * these functions fetch instead: no page or component needs to change.
 *
 * `pnpm dev:samples` fills the templates with clearly labelled placeholder
 * entries. A production build never includes them.
 */
export const showingSamples =
  process.env.NODE_ENV !== "production" && process.env.IRC_SAMPLES === "1";

const newestFirst = <T>(key: (item: T) => string) => (a: T, b: T) => key(b).localeCompare(key(a));

export function getResearch(): ResearchItem[] {
  return [...research, ...(showingSamples ? samples.research : [])].sort(newestFirst((i) => i.date));
}

export function getEvents(): EventItem[] {
  return [...events, ...(showingSamples ? samples.events : [])].sort(newestFirst((i) => i.start));
}

export function getIssues(): MagazineIssue[] {
  return [...issues, ...(showingSamples ? samples.issues : [])].sort(newestFirst((i) => i.date));
}

export function getOpportunities(): Opportunity[] {
  return [...opportunities, ...(showingSamples ? samples.opportunities : [])].sort(
    newestFirst((i) => i.posted),
  );
}
