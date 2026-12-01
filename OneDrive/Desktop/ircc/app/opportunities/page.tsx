import { opening } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { OpportunityList } from "@/components/sections/OpportunityList";
import { Thread } from "@/components/ui/Links";
import { getOpportunities } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";
import type { OpportunityKind } from "@/types/content";

export const metadata = pageMetadata({
  title: "Opportunities",
  description:
    "Research collaborations, project places, calls for papers, grants, magazine submissions, competitions, and workshops from the Islington Research Community.",
  path: "/opportunities",
});

const kinds: { kind: OpportunityKind; name: string; text: string }[] = [
  { kind: "Research collaboration", name: "Research collaborations", text: "Work with institutions and partners outside the college." },
  { kind: "Project participation", name: "Project participation", text: "Places on research projects led from within IRC." },
  { kind: "Call for papers", name: "Calls for papers", text: "Invitations to submit to conferences, colloquia, and journals." },
  { kind: "Grant", name: "Grants", text: "National and international research funding." },
  { kind: "Magazine submission", name: "Magazine submissions", text: "Writing, research, and creative work for the IRC Magazine." },
  { kind: "Competition", name: "Competitions", text: "Case competitions, quizzes, debates, and tournaments." },
  { kind: "Workshop", name: "Workshops", text: "Sessions on methodology, academic writing, and more." },
  { kind: "Community recruitment", name: "Community recruitment", text: "Roles within the wings and their units." },
];

export default function OpportunitiesPage() {
  const items = getOpportunities();

  return (
    <Page>
      <section className="open-hero wrap">
        <div className="open-hero__art">
          <LineFigure
            id="op"
            figure={opening}
            mode="load"
            duration={1.8}
            delay={0.2}
            style={{ "--point-delay": "1.9s" } as React.CSSProperties}
          />
        </div>
        <div className="open-hero__text">
          <Lines as="h1" mode="load" delay={100} className="mega" lines={["Opportunities"]} />
          <p className="lede enter" style={{ "--delay": "380ms" } as React.CSSProperties}>
            Ways into the work. Everything open to members, and everything open to anyone, is listed on this page.
          </p>
        </div>
      </section>

      <section className="wrap open-body" aria-label="Open now">
        {items.length > 0 ? (
          <OpportunityList items={items} />
        ) : (
          <div className="grid-12">
            <p className="title open-none">
              Nothing is open at the moment. When something is, it will be listed here with its closing date and a
              link to apply.
            </p>
          </div>
        )}
      </section>

      <section className="section wrap" aria-labelledby="kinds">
        <div className="grid-12 open-kinds">
          <h2 id="kinds" className="heading">
            What will be listed
          </h2>
          <dl data-reveal="list">
            {kinds.map((k) => (
              <div key={k.kind}>
                <dt className="heading">{k.name}</dt>
                <dd className="quiet">{k.text}</dd>
              </div>
            ))}
          </dl>
        </div>
        <p className="open-join">
          <Thread href="/join">How to join IRC</Thread>
        </p>
      </section>
    </Page>
  );
}
