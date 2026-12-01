import type { ReactNode } from "react";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { ReadingIndex, type IndexEntry } from "@/components/sections/ReadingIndex";
import { Action, Thread } from "@/components/ui/Links";
import { leadership } from "@/content/leadership";
import { articleIndex, membership, principles, prohibited, supervisorDuties } from "@/content/organisation";
import { articlesOfAssociation as doc } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Governance",
  description:
    "How the Islington Research Community is structured, led, and supervised, with its code of conduct and the status of its Articles of Association.",
  path: "/governance",
});

const index: IndexEntry[] = [
  { id: "structure", label: "Structure" },
  { id: "boards", label: "Wing Boards" },
  { id: "responsibilities", label: "Responsibilities" },
  { id: "supervision", label: "Supervision" },
  { id: "membership", label: "Membership" },
  { id: "integrity", label: "Academic integrity" },
  { id: "conduct", label: "Code of conduct" },
  { id: "articles", label: "Articles of Association" },
];

function Part({ id, title, source, children }: { id: string; title: string; source?: string; children: ReactNode }) {
  return (
    <section id={id} className="part" aria-labelledby={`${id}-title`}>
      <header>
        <h2 id={`${id}-title`} className="title">
          {title}
        </h2>
        {source && <p className="small quiet part__source">{source}</p>}
      </header>
      <div className="part__text">{children}</div>
    </section>
  );
}

export default function GovernancePage() {
  const posts = leadership.boards["research-innovation"];

  return (
    <Page>
      <section className="gov-hero wrap">
        <Lines as="h1" mode="load" delay={80} className="mega" lines={["Governance"]} />
        <div className="gov-hero__foot enter" style={{ "--delay": "360ms" } as React.CSSProperties}>
          <p className="lede">
            How IRC is organized, who answers to whom, and what its members have agreed to. This page is a plain
            reading of the Articles of Association.
          </p>
          <dl className="gov-hero__facts small">
            <div>
              <dt className="quiet">Document</dt>
              <dd>{doc.title}</dd>
            </div>
            <div>
              <dt className="quiet">Version</dt>
              <dd className="nums">{doc.version}</dd>
            </div>
            <div>
              <dt className="quiet">Stated effective date</dt>
              <dd>{doc.effective}</dd>
            </div>
            <div>
              <dt className="quiet">Certification</dt>
              <dd>{doc.certified ? "Signed" : "Not yet completed"}</dd>
            </div>
          </dl>
        </div>
      </section>

      <div className="wrap gov">
        <ReadingIndex entries={index} />

        <article className="gov__document">
          <Part id="structure" title="Structure" source="Articles 1 and 3">
            <p>
              The Islington Research Community is a student-led and alumni-inclusive academic community under the aegis
              of the Research and Development Department of Islington College, Kamalpokhari, Kathmandu.
            </p>
            <p>
              It has two wings: the Research and Innovation Wing and the Research Engagement Wing. Each operates
              independently and is governed by its own Wing Board. The Research Engagement Wing is divided into the
              Research Events Unit and the Research Promotion and Outreach Unit.
            </p>
            <p>
              Each wing is autonomous in its day-to-day functioning, consistent with the Articles and the directives of
              the R&amp;D Supervisor and the R&amp;D Committee.
            </p>
            <p>
              <Thread href="/wings#structure">See the structure as a diagram</Thread>
            </p>
          </Part>

          <Part id="boards" title="Wing Boards" source="Articles 4 and 5">
            <p>
              A Wing Board has three to five members, including a Chairperson, a Vice-Chairperson, and a Wing
              Secretary. Any remaining members are designated Wing Board Members. The R&amp;D Supervisor determines the
              size of each board according to the needs of the wing.
            </p>
            <p>
              Boards are elected annually by the members of the wing, by secret ballot, after a written agenda, a
              debate, and questions from members. Each member has one vote. The Supervisor or a nominee oversees the
              process, and results are announced within twenty-four hours.
            </p>
            <p>
              A term lasts one year from the date of election. Members may stand for re-election for a maximum of two
              consecutive terms.
            </p>
          </Part>

          <Part id="responsibilities" title="Responsibilities" source="Articles 4.4 and 7">
            <dl className="part__terms">
              {posts.map((p) => (
                <div key={p.role}>
                  <dt>{p.role}</dt>
                  <dd>{p.duty}</dd>
                </div>
              ))}
            </dl>
            <p>
              Each board meets at least twice a month, and each wing holds a General Body Meeting at least once a month
              that is open to all of its members, with a progress report, upcoming activities, and an open forum.
            </p>
          </Part>

          <Part id="supervision" title="Supervision" source="Article 9">
            <p>
              The R&amp;D Committee assigns one core member of the Research and Development Department to serve as
              Supervisor of the IRC. The Supervisor:
            </p>
            <ul>
              {supervisorDuties.map((d) => (
                <li key={d}>{d}</li>
              ))}
            </ul>
          </Part>

          <Part id="membership" title="Membership" source="Article 8">
            <p>{membership.eligibility}</p>
            <dl className="part__terms">
              {membership.categories.map((c) => (
                <div key={c.name}>
                  <dt>{c.name}</dt>
                  <dd>{c.text}</dd>
                </div>
              ))}
            </dl>
            <p>
              <Thread href="/join">Membership and the IRC Card</Thread>
            </p>
          </Part>

          <Part id="integrity" title="Academic integrity" source="Articles 2.3 and 11">
            <p>
              Ensuring ethical conduct, academic integrity, and professional standards in all activities is one of
              IRC’s core objectives. Plagiarism, fabrication, falsification, and other forms of research misconduct are
              violations of the code of conduct, and so is misrepresenting research findings.
            </p>
          </Part>

          <Part id="conduct" title="Code of conduct" source="Article 11">
            <p>
              All members, including Wing Board members, adhere to the highest standards of academic integrity,
              professional ethics, and personal conduct. Members shall:
            </p>
            <ul>
              {principles.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
            <h3 className="heading">Prohibited conduct</h3>
            <p>The following actions constitute violations of the code:</p>
            <ul>
              {prohibited.map((p) => (
                <li key={p}>{p}</li>
              ))}
            </ul>
          </Part>

          <Part id="articles" title="Articles of Association" source={`Version ${doc.version}`}>
            <div className="status">
              {doc.certified ? (
                <p>
                  Version {doc.version}, effective {doc.effective}.
                </p>
              ) : (
                <>
                  <p>
                    Version {doc.version} states an effective date of {doc.effective}. The certification and signature
                    page of the copy held for this website has not been completed, so the document is summarized here
                    for information and is not presented as formally adopted.
                  </p>
                  <p>
                    It will be offered as a download once it has been certified and approved for public distribution.
                  </p>
                </>
              )}
              {doc.certified && doc.approvedForDistribution && doc.file && (
                <p>
                  <Action href={doc.file}>Download the Articles (PDF)</Action>
                </p>
              )}
            </div>
            <ol className="part__index">
              {articleIndex.map((title, i) => (
                <li key={title}>
                  <span className="nums quiet">Article {i + 1}</span>
                  <span>{title}</span>
                </li>
              ))}
            </ol>
          </Part>
        </article>
      </div>
    </Page>
  );
}
