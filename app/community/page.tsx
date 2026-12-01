import { fourfold } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { UnitLeader, WingBoard } from "@/components/sections/WingBoard";
import { Action, Thread } from "@/components/ui/Links";
import { leadership } from "@/content/leadership";
import { joinHref } from "@/content/navigation";
import { units } from "@/content/organisation";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Community and Leadership",
  description:
    "IRC is led by students and open to alumni. How its Wing Boards, unit leaders, and R&D Supervisor work together.",
  path: "/community",
});

const election = [
  { name: "Agenda", text: "Candidates submit a written agenda setting out their vision, objectives, and planned activities. It reaches every voting member at least seven days before the election." },
  { name: "Debate", text: "Candidates debate one another, then answer questions from the members of the wing." },
  { name: "Ballot", text: "Members vote by secret ballot. Each member of the wing has one vote." },
  { name: "Result", text: "The R&D Supervisor or a nominee oversees the process. Results are announced within twenty-four hours." },
];

export default function CommunityPage() {
  return (
    <Page>
      <section className="community-hero wrap">
        <div className="community-hero__art">
          <LineFigure id="co" figure={fourfold} mode="load" duration={2.4} delay={0.2} />
        </div>
        <Lines as="h1" mode="load" delay={100} className="mega" lines={["Community", "and leadership"]} />
        <p className="lede enter community-hero__text" style={{ "--delay": "420ms" } as React.CSSProperties}>
          Four kinds of member, drawn here as one line: students, who lead it; alumni, who stay part of it; faculty;
          and associates from beyond the college.
        </p>
      </section>

      <section className="community-super" aria-labelledby="supervisor">
        <div className="wrap grid-12">
          <h2 id="supervisor" className="display community-super__title">
            {leadership.supervisor.person?.name ?? "The R&D Supervisor"}
          </h2>
          <div className="community-super__text">
            <p className="lede">{leadership.supervisor.duty}</p>
            <p className="quiet mt-6 measure">
              The Supervisor oversees both wings, approves their budgets and plans, oversees elections, and represents
              IRC in the R&amp;D Committee.
            </p>
          </div>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="ri-board">
        <div className="grid-12 board-head">
          <h2 id="ri-board" className="title">
            Research and Innovation Wing Board
          </h2>
          <p className="quiet">
            Two boards lead the community, one for each wing, with the same offices and the same number of seats.
            Names will appear here once appointments are confirmed for publication.
          </p>
        </div>
        <WingBoard wing="research-innovation" id="cb" />
      </section>

      <section className="community-board-two wrap" aria-labelledby="re-board">
        <div className="grid-12 board-head">
          <h2 id="re-board" className="title">
            Research Engagement Wing Board
          </h2>
        </div>
        <div className="board--flip">
          <WingBoard wing="research-engagement" id="cg" />
        </div>
        <div className="community-units">
          {units.map((u) => (
            <div key={u.id}>
              <h3 className="heading">{u.name}</h3>
              <UnitLeader post={leadership.units[u.id]} />
            </div>
          ))}
        </div>
      </section>

      <section className="community-vote on-dark" aria-labelledby="vote">
        <div className="wrap">
          <Lines id="vote" className="display" lines={["How a board", "is chosen"]} />
          <ol className="community-vote__steps" data-reveal="list">
            {election.map((e) => (
              <li key={e.name}>
                <h3 className="title">{e.name}</h3>
                <p>{e.text}</p>
              </li>
            ))}
          </ol>
          <p className="community-vote__note">
            Elections are held each year. A term lasts one year from the date of election. To stand, a member must have
            been registered and in good standing for at least three months, have attended at least sixty percent of
            the wing’s activities, and be under no disciplinary sanction.
          </p>
        </div>
      </section>

      <section className="section wrap grid-12 community-end" aria-label="Membership">
        <p className="title">The people here will be the ones who turned up with a question.</p>
        <div className="community-end__links">
          <Action href={joinHref}>Become a member</Action>
          <Thread href="/governance">How IRC is governed</Thread>
        </div>
      </section>
    </Page>
  );
}
