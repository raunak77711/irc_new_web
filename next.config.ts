import path from "node:path";
import type { NextConfig } from "next";
import { events } from "./content/events";
import { issues } from "./content/magazine";
import { research } from "./content/research";

const samples = process.env.NODE_ENV !== "production" && process.env.IRC_SAMPLES === "1";

/*
 * Detail routes are named page.research.tsx, page.event.tsx, and page.issue.tsx.
 * Each is only compiled when its collection has entries, because a static
 * export cannot contain a dynamic route with nothing to generate.
 */
const detailRoutes = [
  (research.length > 0 || samples) && "research.tsx",
  (events.length > 0 || samples) && "event.tsx",
  (issues.length > 0 || samples) && "issue.tsx",
].filter((ext): ext is string => Boolean(ext));

const nextConfig: NextConfig = {
  output: "export",
  pageExtensions: ["tsx", "ts", ...detailRoutes],
  images: { unoptimized: true },
  poweredByHeader: false,
  turbopack: { root: path.resolve(__dirname) },
};

export default nextConfig;
