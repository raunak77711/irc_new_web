import type { MetadataRoute } from "next";
import { site } from "@/content/site";
import { getEvents, getIssues, getResearch } from "@/lib/content";

export const dynamic = "force-static";

const pages = [
  "/",
  "/about",
  "/wings",
  "/wings/research-innovation",
  "/wings/research-engagement",
  "/research",
  "/events",
  "/magazine",
  "/community",
  "/opportunities",
  "/join",
  "/governance",
  "/contact",
];

/** A sitemap needs absolute URLs, so it stays empty until the domain is known. */
export default function sitemap(): MetadataRoute.Sitemap {
  if (!site.url) return [];
  const origin = site.url.replace(/\/$/, "");
  return [
    ...pages.map((p) => ({ url: `${origin}${p === "/" ? "" : p}` })),
    ...getResearch().map((i) => ({ url: `${origin}/research/${i.slug}`, lastModified: i.date })),
    ...getEvents().map((e) => ({ url: `${origin}/events/${e.slug}` })),
    ...getIssues().map((i) => ({ url: `${origin}/magazine/${i.slug}`, lastModified: i.date })),
  ];
}
