import type { Metadata } from "next";
import { site } from "@/content/site";

const absolute = (path: string) => (site.url ? new URL(path, site.url).toString() : null);

/** Social cards need absolute URLs, so they wait until the domain is known. */
export function shareImages(): Pick<NonNullable<Metadata["openGraph"]>, "images"> {
  const url = absolute("/brand/share.png");
  return url ? { images: [{ url, width: 1200, height: 630, alt: site.name }] } : {};
}

interface PageMeta {
  title: string;
  description: string;
  path: string;
  type?: "website" | "article";
}

export function pageMetadata({ title, description, path, type = "website" }: PageMeta): Metadata {
  return {
    title,
    description,
    ...(site.url ? { alternates: { canonical: path } } : null),
    openGraph: {
      type,
      siteName: site.name,
      locale: "en_GB",
      title,
      description,
      ...(site.url ? { url: path } : null),
      ...shareImages(),
    },
  };
}

export function organisationJsonLd() {
  const sameAs = site.socials.map((s) => s.href);
  return {
    "@context": "https://schema.org",
    "@type": "ResearchOrganization",
    name: site.name,
    alternateName: site.shortName,
    description: site.description,
    address: {
      "@type": "PostalAddress",
      streetAddress: `${site.institution}, ${site.address.locality}`,
      addressLocality: site.address.city,
      addressCountry: "NP",
    },
    parentOrganization: { "@type": "CollegeOrUniversity", name: site.institution },
    ...(site.url ? { url: site.url, logo: absolute("/brand/irc-logo.png") } : null),
    ...(site.email ? { email: site.email } : null),
    ...(sameAs.length ? { sameAs } : null),
  };
}
