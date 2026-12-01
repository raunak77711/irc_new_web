import type { EventItem, MagazineIssue, Opportunity, ResearchItem } from "@/types/content";

/*
 * Placeholder entries for checking templates with `pnpm dev:samples`.
 * They describe nothing real and are never part of a production build.
 */

const line =
  "Placeholder text that stands in for a paragraph of this length, so that line breaks, measure, and spacing can be checked before real material arrives.";

export const samples: {
  research: ResearchItem[];
  events: EventItem[];
  issues: MagazineIssue[];
  opportunities: Opportunity[];
} = {
  research: [
    {
      slug: "sample-journal-article",
      title: "Sample title of a journal article, long enough to run across two or three lines",
      authors: [{ name: "Author One", affiliation: "Affiliation" }, { name: "Author Two" }],
      abstract: `${line} ${line}`,
      date: "2026-09-14",
      type: "Journal article",
      discipline: "Information Technology",
      status: "Published",
      keywords: ["Keyword one", "Keyword two", "Keyword three"],
      body: [line, line, line],
      citation: "Author One and Author Two (2026). Sample title of a journal article. Sample Journal, 0(0), 00–00.",
      links: [{ label: "Publisher page", href: "https://example.com" }],
    },
    {
      slug: "sample-case-study",
      title: "Sample title of a case study",
      authors: [{ name: "Author Three" }],
      abstract: line,
      date: "2026-04-02",
      type: "Case study",
      discipline: "Business",
      status: "Completed",
      keywords: ["Keyword four"],
      body: [line],
    },
    {
      slug: "sample-project",
      title: "Sample title of an ongoing project",
      authors: [{ name: "Author One" }, { name: "Author Four" }, { name: "Author Five" }],
      abstract: line,
      date: "2025-11-20",
      type: "Project",
      discipline: "Information Technology",
      status: "Ongoing",
      keywords: ["Keyword one"],
    },
  ],
  events: [
    {
      slug: "sample-workshop",
      title: "Sample workshop title",
      format: "Workshop",
      group: "Workshops",
      unit: "events",
      start: "2027-02-18",
      time: "Time to be set",
      venue: "Sample venue",
      summary: line,
      description: [line, line],
      schedule: [
        { time: "00:00", item: "First session" },
        { time: "00:00", item: "Second session" },
      ],
      speakers: [{ name: "Speaker One", role: "Role", bio: line }],
    },
    {
      slug: "sample-debate",
      title: "Sample debate title, set a little longer",
      format: "Debate",
      group: "Competitions",
      unit: "outreach",
      start: "2027-03-06",
      venue: "Sample venue",
      summary: line,
    },
    {
      slug: "sample-seminar",
      title: "Sample past seminar title",
      format: "Seminar",
      group: "Seminars",
      unit: "events",
      start: "2026-08-21",
      venue: "Sample venue",
      summary: line,
      outcomes: [line],
    },
  ],
  issues: [
    {
      slug: "sample-issue-two",
      number: "2",
      title: "Sample issue two",
      date: "2026-10-01",
      description: line,
      editorial: [line, line],
      articles: [
        { title: "Sample feature title", author: "Author One", summary: line, page: 4 },
        { title: "Another sample feature", author: "Author Two", page: 12 },
      ],
    },
    {
      slug: "sample-issue-one",
      number: "1",
      title: "Sample issue one",
      date: "2026-08-01",
      description: line,
      articles: [{ title: "Sample feature title", author: "Author Three" }],
    },
  ],
  opportunities: [
    {
      id: "sample-call",
      title: "Sample call for papers",
      kind: "Call for papers",
      summary: line,
      posted: "2026-11-01",
      deadline: "2027-01-15",
      href: "https://example.com",
    },
    {
      id: "sample-project-place",
      title: "Sample project participation notice",
      kind: "Project participation",
      summary: line,
      posted: "2026-10-12",
    },
  ],
};
