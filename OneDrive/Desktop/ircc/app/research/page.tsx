import { lines } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { ResearchArchive } from "@/components/sections/ResearchArchive";
import { Thread } from "@/components/ui/Links";
import { getResearch } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import { DISCIPLINES, RESEARCH_STATUSES, RESEARCH_TYPES } from "@/types/content";

export const metadata = pageMetadata({
  title: "Research and Publications",
  description:
    "The research archive of the Islington Research Community: journal articles, conference papers, case studies, policy briefs, and projects.",
  path: "/research",
});

const plural: Record<(typeof RESEARCH_TYPES)[number], string> = {
  "Journal article": "Journal articles",
  "Conference paper": "Conference papers",
  "Case study": "Case studies",
  "Policy brief": "Policy briefs",
  Patent: "Patents",
  Project: "Projects",
};

export default function ResearchPage() {
  const items = getResearch();

  return (
    <Page>
      <section className="research-hero wrap">
        <div className="research-hero__text">
          <Lines as="h1" mode="load" delay={100} className="mega" lines={["Research and", "publications"]} />
          <p className="lede enter" style={{ "--delay": "380ms" } as React.CSSProperties}>
            The record of what IRC’s researchers set out to learn, how they went about it, and what they found.
          </p>
        </div>
        <div className="research-hero__art">
          <LineFigure id="rh" figure={lines} mode="load" duration={2.4} delay={0.25} />
        </div>
      </section>

      <section className="wrap research-body" aria-label="Archive">
        {items.length > 0 ? (
          <ResearchArchive items={items} />
        ) : (
          <div className="ledger">
            <div className="ledger__side">
              <h2 className="heading">What the archive holds</h2>
              <dl className="small">
                <div>
                  <dt className="label">Types</dt>
                  {RESEARCH_TYPES.map((t) => (
                    <dd key={t}>{plural[t]}</dd>
                  ))}
                </div>
                <div>
                  <dt className="label">Disciplines</dt>
                  {DISCIPLINES.map((d) => (
                    <dd key={d}>{d}</dd>
                  ))}
                </div>
                <div>
                  <dt className="label">Status</dt>
                  {RESEARCH_STATUSES.map((s) => (
                    <dd key={s}>{s}</dd>
                  ))}
                </div>
              </dl>
            </div>

            {/* An open page of the ledger, ruled and waiting. */}
            <div className="ledger__page">
              <div className="ledger__cols small quiet" aria-hidden="true">
                <span>Title</span>
                <span>Authors</span>
                <span>Date</span>
              </div>
              <div className="ledger__first">
                <p className="title">The first entry will be written here.</p>
                <p className="quiet mt-5 measure">
                  Nothing has been published yet. When it is, each entry will carry its authors, abstract, keywords,
                  and citation, with links and files wherever they are available, and the archive can be searched
                  and filtered.
                </p>
                <p className="mt-8">
                  <Thread href="/wings/research-innovation">The wing behind the archive</Thread>
                </p>
              </div>
              <div className="ledger__rules" aria-hidden="true" data-reveal="list">
                {Array.from({ length: 5 }, (_, i) => (
                  <span key={i} />
                ))}
              </div>
            </div>
          </div>
        )}
      </section>

      <section className="research-next">
        <div className="wrap grid-12">
          <p className="title research-next__text">
            Looking for a project to join, a call to answer, or somewhere to send your writing?
          </p>
          <p className="research-next__link">
            <Thread href="/opportunities">See opportunities</Thread>
          </p>
        </div>
      </section>
    </Page>
  );
}
