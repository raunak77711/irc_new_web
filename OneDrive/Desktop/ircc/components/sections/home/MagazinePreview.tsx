import Link from "next/link";
import { spread } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Cover } from "@/components/sections/Cover";
import { Thread } from "@/components/ui/Links";
import { getIssues } from "@/lib/content";
import { monthYear } from "@/lib/format";

export function MagazinePreview() {
  const [latest] = getIssues();

  return (
    <section className="mag-home" aria-labelledby="magazine-title">
      <div className="wrap grid-12 mag-home__grid">
        <div className="mag-home__text">
          <Lines
            id="magazine-title"
            className="display"
            lines={latest ? [latest.title] : ["The IRC", "Magazine"]}
          />
          <p className="lede mt-8" data-reveal="rise">
            {latest
              ? latest.description
              : "Research, creative work, and the life of the community, edited and designed by the people in it."}
          </p>
          <p className="quiet mt-5 measure" data-reveal="rise">
            {latest
              ? `Issue ${latest.number}, ${monthYear(latest.date)}`
              : "The first issue has not been published yet. Its cover will appear here when it is."}
          </p>
          <p className="mt-10" data-reveal="rise">
            <Thread href={latest ? `/magazine/${latest.slug}` : "/magazine"}>
              {latest ? "Open this issue" : "About the magazine"}
            </Thread>
          </p>
        </div>

        {latest ? (
          <Link href={`/magazine/${latest.slug}`} className="mag-home__cover" data-reveal="mask" tabIndex={-1}>
            <Cover issue={latest} />
          </Link>
        ) : (
          <div className="mag-home__art">
            <LineFigure id="ms" figure={spread} mode="view" duration={2} />
          </div>
        )}
      </div>
    </section>
  );
}
