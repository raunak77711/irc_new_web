import Image from "next/image";
import { monthYear } from "@/lib/format";
import type { MagazineIssue } from "@/types/content";

/** A magazine cover, or a plain typographic one until the artwork is supplied. */
export function Cover({ issue, priority }: { issue: MagazineIssue; priority?: boolean }) {
  if (issue.cover) {
    return (
      <span className="cover">
        <Image
          src={issue.cover.src}
          width={issue.cover.width}
          height={issue.cover.height}
          alt={issue.cover.alt}
          priority={priority}
        />
      </span>
    );
  }
  return (
    <span className="cover cover--plain">
      <span className="small">{monthYear(issue.date)}</span>
      <span className="cover__no nums">{issue.number}</span>
      <span className="heading">{issue.title}</span>
    </span>
  );
}
