import type { GoverningDocument, SiteConfig } from "@/types/content";

export const site: SiteConfig = {
  name: "Islington Research Community",
  shortName: "IRC",
  institution: "Islington College",
  department: "Research and Development Department",
  description:
    "A student-led research community at Islington College, bringing together curious minds to explore ideas, advance knowledge, and address real-world challenges.",

  // Set this once the domain is confirmed. Canonical URLs, the sitemap, and
  // social sharing images switch on automatically.
  url: null,

  address: {
    lines: ["Islington College", "Kamalpokhari", "Kathmandu, Nepal"],
    locality: "Kamalpokhari",
    city: "Kathmandu",
    country: "Nepal",
  },

  // Every join button goes here. See joinHref in content/navigation.ts.
  applicationUrl:
    "https://docs.google.com/forms/d/e/1FAIpQLSfAozWU0eUqrgfnSBhs14KP6vy6xeiazPQWfdcR7CxyP9223w/viewform",

  // Not yet confirmed. Leave null rather than guessing: every page adapts.
  email: null,
  phone: null,
  socials: [],
};

export const articlesOfAssociation: GoverningDocument = {
  title: "Articles of Association",
  version: "1.0",
  effective: "July 2026",
  // The supplied copy has an undated, unsigned certification page.
  certified: false,
  approvedForDistribution: false,
  file: null,
};
