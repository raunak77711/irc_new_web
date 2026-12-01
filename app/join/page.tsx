import { company } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { MembershipCard } from "@/components/sections/MembershipCard";
import { Action, Thread } from "@/components/ui/Links";
import { membership, principles, wings } from "@/content/organisation";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Join IRC",
  description:
    "Membership of the Islington Research Community is open to IT and Business students, alumni, faculty and staff of Islington College, and approved external researchers.",
  path: "/join",
});

export default function JoinPage() {
  return (
    <Page>
      <section className="join-hero on-dark" data-hero="dark">
        <div className="wrap join-hero__body">
          <Lines as="h1" mode="load" delay={100} className="mega" lines={["Join the", "community."]} />
          <p className="lede enter join-hero__text" style={{ "--delay": "420ms" } as React.CSSProperties}>
            You do not need a finished idea. An interest in research, events, publishing, or competitions is where
            membership begins.
          </p>
        </div>
        <div className="join-hero__art">
          <LineFigure id="jh" figure={company} mode="load" duration={2.2} delay={0.2} />
        </div>
      </section>

      <section className="section wrap" aria-labelledby="who">
        <div className="grid-12 join-who">
          <h2 id="who" className="display">
            Who can join
          </h2>
          <p className="lede" data-reveal="rise">
            {membership.eligibility}
          </p>
        </div>
        <dl className="join-kinds" data-reveal="list">
          {membership.categories.map((c) => (
            <div key={c.name}>
              <dt className="heading">{c.name}</dt>
              <dd className="quiet">{c.text}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section className="join-do" aria-labelledby="do">
        <div className="wrap">
          <h2 id="do" className="title">
            What members do
          </h2>
          <div className="join-do__wings">
            {Object.values(wings).map((w) => (
              <div key={w.id}>
                <h3 className="heading">{w.shortName}</h3>
                <ul>
                  {w.activities.map((a) => (
                    <li key={a}>{a}</li>
                  ))}
                </ul>
                <Thread href={w.href}>Read about this wing</Thread>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="card">
        <div className="grid-12 join-card">
          <div className="join-card__text">
            <h2 id="card" className="display">
              The IRC Membership Card
            </h2>
            {membership.card.purpose.map((p) => (
              <p key={p} className="mt-6 measure" data-reveal="rise">
                {p}
              </p>
            ))}
          </div>
          <div className="join-card__figure">
            <MembershipCard />
          </div>
        </div>
      </section>

      <section className="wrap join-values" aria-labelledby="values">
        <div className="grid-12">
          <h2 id="values" className="heading join-values__title">
            What every member agrees to
          </h2>
          <ul className="join-values__list" data-reveal="list">
            {[principles[1], principles[2], principles[3], principles[5], principles[6]].map((p) => (
              <li key={p} className="heading">
                {p}
              </li>
            ))}
          </ul>
        </div>
        <p className="join-values__more">
          <Thread href="/governance#conduct">Read the full code of conduct</Thread>
        </p>
      </section>

      <section className="join-apply" aria-labelledby="apply">
        <div className="wrap grid-12">
          <h2 id="apply" className="display join-apply__title">
            How to apply
          </h2>
          <div className="join-apply__text">
            {site.applicationUrl ? (
              <>
                <p className="lede">Applications are made through the IRC application form.</p>
                <p className="mt-10">
                  <Action href={site.applicationUrl}>Become a member</Action>
                </p>
              </>
            ) : (
              <>
                <p className="lede">Application details will be announced here.</p>
                <p className="quiet mt-5 measure">
                  Registration has not opened online yet, and this page does not collect applications. Until it does,
                  you can read about the two wings and decide which one sounds like you.
                </p>
                <p className="mt-8">
                  <Thread href="/wings">Compare the two wings</Thread>
                </p>
              </>
            )}
          </div>
        </div>
      </section>
    </Page>
  );
}
