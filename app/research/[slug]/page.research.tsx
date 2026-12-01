import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { CopyCitation } from "@/components/ui/CopyCitation";
import { Action, Thread } from "@/components/ui/Links";
import { getResearch } from "@/lib/content";
import { byline, longDate } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => getResearch().map(({ slug }) => ({ slug }));

const find = (slug: string) => getResearch().find((i) => i.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = find(slug);
  if (!item) return {};
  return pageMetadata({ title: item.title, description: item.abstract, path: `/research/${slug}`, type: "article" });
}

export default async function ResearchItemPage({ params }: Props) {
  const { slug } = await params;
  const item = find(slug);
  if (!item) notFound();

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "ScholarlyArticle",
    headline: item.title,
    abstract: item.abstract,
    datePublished: item.date,
    keywords: item.keywords.join(", "),
    author: item.authors.map((a) => ({ "@type": "Person", name: a.name })),
  };

  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="paper wrap">
        <header className="paper__head">
          <p>
            <Thread href="/research">Research and publications</Thread>
          </p>
          <Lines as="h1" mode="load" className="display paper__title" lines={[item.title]} />
          <p className="lede enter">{byline(item.authors)}</p>
        </header>

        <div className="grid-12 paper__body">
          <aside className="paper__side">
            <dl className="small">
              <div>
                <dt className="label">Date</dt>
                <dd>
                  <time dateTime={item.date}>{longDate(item.date)}</time>
                </dd>
              </div>
              <div>
                <dt className="label">Type</dt>
                <dd>{item.type}</dd>
              </div>
              <div>
                <dt className="label">Discipline</dt>
                <dd>{item.discipline}</dd>
              </div>
              <div>
                <dt className="label">Status</dt>
                <dd>{item.status}</dd>
              </div>
              {item.authors.some((a) => a.affiliation) && (
                <div>
                  <dt className="label">Affiliations</dt>
                  {item.authors
                    .filter((a) => a.affiliation)
                    .map((a) => (
                      <dd key={a.name}>
                        {a.name}, {a.affiliation}
                      </dd>
                    ))}
                </div>
              )}
              {item.keywords.length > 0 && (
                <div>
                  <dt className="label">Keywords</dt>
                  <dd>{item.keywords.join(", ")}</dd>
                </div>
              )}
            </dl>
          </aside>

          <div className="paper__main">
            <section aria-labelledby="abstract">
              <h2 id="abstract" className="label quiet">
                Abstract
              </h2>
              <p className="lede mt-4">{item.abstract}</p>
            </section>

            {item.body && item.body.length > 0 && (
              <div className="prose mt-12">
                {item.body.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}

            {item.citation && (
              <section className="paper__cite" aria-labelledby="cite">
                <h2 id="cite" className="label quiet">
                  Cite this work
                </h2>
                <p className="mt-3 measure">{item.citation}</p>
                <CopyCitation text={item.citation} />
              </section>
            )}

            {(item.pdf || item.links?.length) && (
              <div className="paper__links">
                {item.pdf && <Action href={item.pdf}>Download the PDF</Action>}
                {item.links?.map((l) => (
                  <Thread key={l.href} href={l.href}>
                    {l.label}
                  </Thread>
                ))}
              </div>
            )}
          </div>
        </div>
      </article>
    </Page>
  );
}
