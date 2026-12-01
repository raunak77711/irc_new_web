/**
 * Every content structure on the site. Presentation components depend on these
 * types only, so a future backend can replace the files in /content by
 * returning the same shapes.
 */

export type ISODate = `${number}-${number}-${number}`;

export interface ExternalLink {
  label: string;
  href: string;
}

export interface ImageAsset {
  src: string;
  width: number;
  height: number;
  alt: string;
  credit?: string;
}

/* Research ---------------------------------------------------------------- */

export const RESEARCH_TYPES = [
  "Journal article",
  "Conference paper",
  "Case study",
  "Policy brief",
  "Patent",
  "Project",
] as const;
export type ResearchType = (typeof RESEARCH_TYPES)[number];

export const DISCIPLINES = ["Information Technology", "Business"] as const;
export type Discipline = (typeof DISCIPLINES)[number];

export const RESEARCH_STATUSES = ["Ongoing", "Completed", "Published"] as const;
export type ResearchStatus = (typeof RESEARCH_STATUSES)[number];

export interface Author {
  name: string;
  affiliation?: string;
}

export interface ResearchItem {
  slug: string;
  title: string;
  authors: Author[];
  abstract: string;
  date: ISODate;
  type: ResearchType;
  discipline: Discipline;
  status: ResearchStatus;
  keywords: string[];
  /** Longer description, one string per paragraph. */
  body?: string[];
  /** Full citation as it should be copied. */
  citation?: string;
  /** Verified links only: publisher page, DOI, dataset, repository. */
  links?: ExternalLink[];
  /** Path to a file in /public/documents. */
  pdf?: string;
}

/* Events ------------------------------------------------------------------ */

export const EVENT_GROUPS = [
  "Workshops",
  "Seminars",
  "Conferences",
  "Hackathons",
  "Competitions",
] as const;
export type EventGroup = (typeof EVENT_GROUPS)[number];

export type UnitId = "events" | "outreach";

export interface EventItem {
  slug: string;
  title: string;
  /** The specific format, for example "Guest lecture" or "Case competition". */
  format: string;
  /** Which filter the event appears under. */
  group: EventGroup;
  unit: UnitId;
  start: ISODate;
  end?: ISODate;
  time?: string;
  venue: string;
  summary: string;
  description?: string[];
  schedule?: { time: string; item: string }[];
  speakers?: { name: string; role?: string; bio?: string }[];
  image?: ImageAsset;
  /** Only when a genuine external registration page exists. */
  registrationUrl?: string;
  outcomes?: string[];
}

/* Magazine ---------------------------------------------------------------- */

export interface MagazineIssue {
  slug: string;
  number: string;
  title: string;
  date: ISODate;
  description: string;
  editorial?: string[];
  cover?: ImageAsset;
  articles: { title: string; author: string; summary?: string; page?: number }[];
  pdf?: string;
}

/* People ------------------------------------------------------------------ */

export type WingId = "research-innovation" | "research-engagement";

export interface Person {
  name: string;
  photo?: ImageAsset;
  bio?: string;
}

export interface Post {
  role: string;
  duty?: string;
  /** Null until the appointment has been confirmed for publication. */
  person: Person | null;
}

export interface Leadership {
  supervisor: Post;
  boards: Record<WingId, Post[]>;
  units: Record<UnitId, Post>;
}

/* Opportunities ----------------------------------------------------------- */

export const OPPORTUNITY_KINDS = [
  "Research collaboration",
  "Project participation",
  "Call for papers",
  "Grant",
  "Magazine submission",
  "Competition",
  "Workshop",
  "Community recruitment",
] as const;
export type OpportunityKind = (typeof OPPORTUNITY_KINDS)[number];

export interface Opportunity {
  id: string;
  title: string;
  kind: OpportunityKind;
  summary: string;
  posted: ISODate;
  deadline?: ISODate;
  href?: string;
}

/* Organisation ------------------------------------------------------------ */

export interface Task {
  name: string;
  text: string;
}

export interface Unit {
  id: UnitId;
  name: string;
  shortName: string;
  summary: string;
  formats: string[];
  strands: { name?: string; tasks: Task[] }[];
}

export interface Wing {
  id: WingId;
  href: string;
  name: string;
  shortName: string;
  statement: string;
  purpose: string;
  activities: string[];
  article: string;
}

export interface GoverningDocument {
  title: string;
  version: string;
  effective: string;
  /** Whether the certification page has been dated and signed. */
  certified: boolean;
  /** Whether the document may be downloaded by the public. */
  approvedForDistribution: boolean;
  file: string | null;
}

export interface SiteConfig {
  name: string;
  shortName: string;
  institution: string;
  department: string;
  description: string;
  /** Production origin, for example "https://example.edu.np". Null until known. */
  url: string | null;
  address: { lines: string[]; locality: string; city: string; country: string };
  email: string | null;
  phone: string | null;
  socials: ExternalLink[];
  /** Official external application form. Null until it is announced. */
  applicationUrl: string | null;
}
