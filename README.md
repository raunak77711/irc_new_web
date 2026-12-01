# Islington Research Community

The public website of the Islington Research Community (IRC), Islington College, Kathmandu.

A static site: Next.js (App Router), React, TypeScript, Tailwind CSS, Motion, and Lenis. There is no backend, database, account system, or environment variable.

## Run it

Requires Node 20.9 or newer and pnpm 12.

```bash
pnpm install
pnpm dev            # http://localhost:3000
pnpm dev:samples    # the same, filled with labelled placeholder entries
pnpm lint
pnpm typecheck
pnpm build          # static site in /out
pnpm start          # serves /out locally
```

Upload the contents of `out/` to any static host. The host should serve `about.html` for `/about` and `404.html` for unknown addresses, which most do by default.

`pnpm dev:samples` is for checking templates. Its entries come from `content/samples.ts`, carry a yellow notice on screen, and are never part of a build.

## Before launch

Set in `content/site.ts`. Each stays `null` until confirmed, and the pages adapt.

| Field | What it switches on |
| --- | --- |
| `url` | Canonical links, sitemap, social sharing image, structured data URL |
| `email`, `phone`, `socials` | Contact page and footer |
| `applicationUrl` | **Set.** Every "Join IRC" and "Become a member" goes here. If it is `null`, they go to the membership page, `/join`. |
| `articlesOfAssociation.certified`, `.approvedForDistribution`, `.file` | The document's status, and its download, on `/governance`. All three are needed for the download. |

Points in the Articles of Association (Version 1.0) that need a decision. The site avoids taking a side on any of them.

1. The magazine is called both "bi-monthly" (2.3) and "monthly" (3.2.2). No frequency is stated on the site.
2. Article 8.1 says faculty join as associate members. Article 8.2 lists Faculty Member as a category of its own, which is what the site shows.
3. Articles 5.2 and 8.4 cite Article 13 for disciplinary action. Discipline is Article 12, and 13 is Amendments.
4. Article 3.2.2 refers to the "Events Wing". The site says Research Events Unit.
5. Objectives mention all disciplines (2.3). Research tasks (3.1) and student membership (8.2) mention only IT and Business.
6. Unit leaders appear in the structure diagram but are not defined in the text.
7. The certification page is undated and unsigned, so the document is not presented as adopted.

## Update content

All content lives in `content/`, and its structure is defined in `types/content.ts`. Edit, rebuild, and upload.

| File | Holds |
| --- | --- |
| `site.ts` | Name, domain, contact details, application link, document status |
| `navigation.ts` | Header, menu, and footer links |
| `organisation.ts` | Vision, mission, objectives, wings, units, membership, conduct |
| `leadership.ts` | Supervisor, Wing Boards, unit leaders |
| `research.ts` `events.ts` `magazine.ts` `opportunities.ts` | Collections, currently empty |

Listing pages show their empty state until a collection has an entry. Detail pages (`/research/[slug]` and so on) are only built when there is something to build.

### Add research

```ts
// content/research.ts
export const research: ResearchItem[] = [
  {
    slug: "short-title-in-the-address",
    title: "Full title",
    authors: [{ name: "…", affiliation: "…" }],
    abstract: "…",
    date: "2027-01-15",
    type: "Conference paper",           // see RESEARCH_TYPES
    discipline: "Information Technology",
    status: "Published",                // Ongoing, Completed, or Published
    keywords: ["…"],
    body: ["First paragraph.", "Second paragraph."],
    citation: "…",
    links: [{ label: "Publisher page", href: "https://…" }],
    pdf: "/documents/file.pdf",         // a file in public/documents
  },
];
```

### Add an event

```ts
// content/events.ts
{
  slug: "…", title: "…",
  format: "Guest lecture",              // shown on the page
  group: "Seminars",                    // which filter it appears under
  unit: "events",                       // "events" or "outreach"
  start: "2027-02-18", time: "…", venue: "…", summary: "…",
  schedule: [{ time: "…", item: "…" }],
  speakers: [{ name: "…", role: "…" }],
  registrationUrl: "https://…",         // only if a real page exists
}
```

Upcoming and past are worked out from today's date in Kathmandu, so nothing needs moving after an event. Add `outcomes` once there are some.

### Add a magazine issue

Put the cover (4:5) in `public/images` and the PDF in `public/documents`.

```ts
// content/magazine.ts
{
  slug: "issue-1", number: "1", title: "…", date: "2027-03-01", description: "…",
  cover: { src: "/images/issue-1.webp", width: 1200, height: 1500, alt: "Cover of issue 1: …" },
  articles: [{ title: "…", author: "…", page: 4 }],
  pdf: "/documents/issue-1.pdf",
}
```

Without a `cover`, the issue gets a plain typographic one.

### Add people

Set `person` on a post in `content/leadership.ts`. A name is enough. Photographs (4:5) and biographies are optional.

## Brand

The official logo files are in `logo/`. Web versions, resized but otherwise unaltered, are in `public/brand/`. To replace them, keep the same names and proportions:

| File | Use |
| --- | --- |
| `irc-logo.webp`, `irc-logo-white.webp` | 800 px wide, for footer and covers |
| `irc-logo-small.webp`, `irc-logo-white-small.webp` | 300 px wide, for the header |
| `irc-logo.png` | Structured data |
| `share.png` | 1200 × 630 social image |
| `app/icon.png`, `app/apple-icon.png`, `app/favicon.ico` | The bulb from the mark |

Colours and type are tokens at the top of `app/globals.css`. Navy is the wordmark's, red is the point in the mark, and the three pale grounds are the pale shapes inside it.

### The line

The mark is one continuous line that changes colour as it travels, and every drawing on the site is made the same way. Full colour belongs to the line; everything else is paper, ink, and the three pale grounds.

- `lib/line.ts` turns points into a smooth curve and cuts it into coloured pieces, at build time.
- `components/line/mark-geometry.ts` holds the centreline measured from the official artwork.
- `components/line/figures.ts` defines each drawing: nested loops for Research and Innovation, linked loops for Research Engagement, and so on.
- `components/line/LineFigure.tsx` renders one, still, drawn on load, drawn on view, or drawn by scrolling.

## Structure

```
app/            routes, metadata, styles
components/
  layout/       header, menu, footer
  line/         the line and its drawings
  motion/       reveals, headlines, scrolling, page transitions
  sections/     page sections
  ui/           links, filters
content/        everything editable
hooks/  lib/  types/
public/         brand, images, documents
scripts/        sample server, export clean-up, local static server
```

Motion tokens (`--micro`, `--standard`, `--page`, `--editorial`, `--stagger`, `--ease`) are in `app/globals.css`. Reveals are CSS, triggered by one observer in `components/motion/Reveals.tsx`. With reduced motion, or without JavaScript, everything is simply visible.

## Adding a backend later

- **Collections.** Pages only read through `lib/content.ts`. Make those four functions fetch and return the same types, and no page changes.
- **Applications and contact.** `/join` and `/contact` read from `content/site.ts`. A form can replace the external link without touching layout.
- **Hosting.** Remove `output: "export"` from `next.config.ts` to use server features. Detail routes can then be renamed from `page.research.tsx` (and so on) to `page.tsx`, and `pageExtensions` removed.
- **Pinned versions.** pnpm refuses packages published in the last 24 hours by default. If an install is rejected for that reason, choose a slightly older version rather than adding an exclusion.
