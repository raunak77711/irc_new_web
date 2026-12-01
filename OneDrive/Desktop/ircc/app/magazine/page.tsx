import Image from "next/image";
import Link from "next/link";
import { spread } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { Cover } from "@/components/sections/Cover";
import { Thread } from "@/components/ui/Links";
import { getIssues } from "@/lib/content";
import { monthYear } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "IRC Magazine",
  description:
    "The IRC Magazine carries research, creative work, and community activities from the Islington Research Community.",
  path: "/magazine",
});

export default function MagazinePage() {
  const issues = getIssues();

  return (
    <Page className="magazine">
      <section className="magazine-hero wrap">
        <Lines as="h1" mode="load" delay={80} className="magazine-hero__title" lines={["The IRC", "Magazine"]} />
        <p className="lede enter magazine-hero__text" style={{ "--delay": "420ms" } as React.CSSProperties}>
          A publication for research, creative work, and community activities, made by the Research Promotion and
          Outreach Unit.
        </p>
      </section>

      <section className="wrap" aria-label="Issues">
        {issues.length > 0 ? (
          <ol className="shelf">
            {issues.map((issue, i) => (
              <li key={issue.slug}>
                <Link href={`/magazine/${issue.slug}`} className="grow-host">
                  <Cover issue={issue} priority={i === 0} />
                  <span className="shelf__caption">
                    <span className="heading">
                      <span className="grow">{issue.title}</span>
                    </span>
                    <span className="small quiet">
                      Issue {issue.number}, {monthYear(issue.date)}
                    </span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        ) : (
          <div className="shelf shelf--empty">
            <div className="blank" data-reveal="mask">
              <Image src="/brand/irc-logo.webp" width={800} height={346} alt="" className="blank__logo" />
              <p className="title">The first cover will go here.</p>
              <p className="small quiet">Temporary page. No issue has been published yet.</p>
            </div>
            <div className="shelf__art">
              <LineFigure id="mz" figure={spread} mode="view" duration={2.2} />
            </div>
          </div>
        )}
      </section>

      <section className="section wrap" aria-labelledby="made">
        <div className="grid-12 magazine-made">
          <h2 id="made" className="display">
            How it is made
          </h2>
          <div className="magazine-made__text">
            <p className="lede" data-reveal="rise">
              The unit plans, edits, designs, and publishes every issue, and looks after it from the editorial calendar
              through to print and digital distribution.
            </p>
            <p className="measure mt-6" data-reveal="rise">
              It solicits and reviews submissions from IRC members and from the wider college community. When a call
              for submissions is open, it will be listed under opportunities.
            </p>
            <p className="mt-10" data-reveal="rise">
              <Thread href="/opportunities">See opportunities</Thread>
            </p>
          </div>
        </div>
      </section>
    </Page>
  );
}
