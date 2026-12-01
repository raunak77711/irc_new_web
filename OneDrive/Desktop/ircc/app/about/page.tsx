import { outline, years } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { ScrollThread } from "@/components/motion/ScrollThread";
import { Thread } from "@/components/ui/Links";
import { mission, objectives, vision } from "@/content/organisation";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About",
  description:
    "The vision, mission, and objectives of the Islington Research Community, a student-led and alumni-inclusive academic community at Islington College, Kathmandu.",
  path: "/about",
});

const [visionLead, visionRest] = [vision.slice(0, vision.indexOf(",") + 1), vision.slice(vision.indexOf(",") + 2)];

export default function AboutPage() {
  return (
    <Page>
      <section className="about-hero">
        <div className="about-hero__art">
          <LineFigure id="ao" figure={outline} mode="load" duration={2.2} delay={0.15} />
        </div>
        <div className="wrap about-hero__body">
          <Lines as="h1" mode="load" delay={160} className="mega" lines={["A community", "built around", "curiosity."]} />
          <p className="lede enter about-hero__text" style={{ "--delay": "560ms" } as React.CSSProperties}>
            The Islington Research Community is a student-led and alumni-inclusive academic community of researchers,
            scholars, and innovators.
          </p>
        </div>
      </section>

      <section className="about-vision" aria-labelledby="vision">
        <div className="wrap">
          <h2 id="vision" className="label quiet">
            Official vision
          </h2>
          <blockquote className="about-vision__text">
            <Lines as="p" className="mega" lines={[visionLead]} />
            <p className="title" data-reveal="rise">
              {visionRest}
            </p>
          </blockquote>
          <p className="quiet about-vision__note" data-reveal="rise">
            From Article 2.1. It describes where IRC means to be, and it is the measure the community has set for
            itself.
          </p>
        </div>
        <ScrollThread className="about-vision__art" offset={["start 0.95", "end 0.6"]}>
          <LineFigure id="av" figure={years} mode="scroll" />
        </ScrollThread>
      </section>

      <section className="about-mission on-dark" aria-labelledby="mission">
        <div className="wrap grid-12">
          <h2 id="mission" className="label quiet about-mission__label">
            Official mission
          </h2>
          <blockquote className="display about-mission__text" data-reveal="fade">
            {mission}
          </blockquote>
        </div>
      </section>

      <section className="section wrap" aria-labelledby="objectives">
        <div className="grid-12">
          <h2 id="objectives" className="heading about-objectives__title" data-reveal="rise">
            Seven objectives, each beginning with something to do.
          </h2>
        </div>
        <ol className="verbs">
          {objectives.map((o) => (
            <li key={o.verb} data-reveal="rise">
              <span className="display verbs__verb">{o.verb}</span>{" "}
              <span className="verbs__text">{o.text}</span>
            </li>
          ))}
        </ol>
      </section>

      <section className="about-place">
        <div className="wrap grid-12 about-place__grid">
          <div className="about-place__one">
            <h2 className="title" data-reveal="rise">
              Where IRC sits
            </h2>
            <p className="lede mt-8" data-reveal="rise">
              IRC belongs to Islington College, Kamalpokhari, Kathmandu. It is governed under the auspices of the
              college’s Research and Development Department.
            </p>
            <p className="quiet mt-6 measure" data-reveal="rise">
              The Research and Development Committee assigns one core member of the department to serve as
              Supervisor. Within that oversight, the community’s two wings run their own day-to-day work, and the
              people who lead them are elected by the members of each wing.
            </p>
            <p className="mt-10">
              <Thread href="/wings#structure">See how it fits together</Thread>
            </p>
          </div>
          <div className="about-place__two">
            <h2 className="title" data-reveal="rise">
              What it holds to
            </h2>
            <p className="mt-8 measure" data-reveal="rise">
              Members engage in research with honesty, integrity, and transparency. They respect the intellectual
              property of others, avoid plagiarism, disclose conflicts of interest, and treat one another with
              dignity and respect.
            </p>
            <p className="quiet mt-5 measure" data-reveal="rise">
              These commitments apply equally to every member and every Wing Board.
            </p>
            <p className="mt-10">
              <Thread href="/governance#conduct">Read the code of conduct</Thread>
            </p>
          </div>
        </div>
      </section>
    </Page>
  );
}
