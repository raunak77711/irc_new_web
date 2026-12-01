import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { Cover } from "@/components/sections/Cover";
import { Action, Thread } from "@/components/ui/Links";
import { getIssues } from "@/lib/content";
import { monthYear } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => getIssues().map(({ slug }) => ({ slug }));

const find = (slug: string) => getIssues().find((i) => i.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const issue = find(slug);
  if (!issue) return {};
  return pageMetadata({
    title: `${issue.title}, IRC Magazine`,
    description: issue.description,
    path: `/magazine/${slug}`,
    type: "article",
  });
}

export default async function IssuePage({ params }: Props) {
  const { slug } = await params;
  const issue = find(slug);
  if (!issue) notFound();

  return (
    <Page className="magazine">
      <article>
        <header className="issue-head wrap">
          <div className="issue-head__cover enter">
            <Cover issue={issue} priority />
          </div>
          <div className="issue-head__text">
            <p>
              <Thread href="/magazine">IRC Magazine</Thread>
            </p>
            <Lines as="h1" mode="load" delay={100} className="mega" lines={[issue.title]} />
            <p className="enter">
              Issue {issue.number}, <time dateTime={issue.date}>{monthYear(issue.date)}</time>
            </p>
            <p className="lede enter">{issue.description}</p>
            {issue.pdf && (
              <p className="issue-head__actions enter">
                <Action href={issue.pdf}>Read the issue</Action>
                <a className="thread" href={issue.pdf} download>
                  Download the PDF
                </a>
              </p>
            )}
          </div>
        </header>

        {issue.articles.length > 0 && (
          <section className="issue-contents wrap" aria-labelledby="contents">
            <h2 id="contents" className="title">
              In this issue
            </h2>
            <ol>
              {issue.articles.map((a) => (
                <li key={a.title}>
                  <span className="issue-contents__page nums">{a.page ?? ""}</span>
                  <div>
                    <h3 className="heading">{a.title}</h3>
                    <p className="small mt-2">{a.author}</p>
                  </div>
                  <p className="quiet">{a.summary}</p>
                </li>
              ))}
            </ol>
          </section>
        )}

        {issue.editorial && issue.editorial.length > 0 && (
          <section className="section wrap grid-12 gap-y-6" aria-labelledby="editorial">
            <h2 id="editorial" className="title col-span-full md:col-span-4">
              Editorial
            </h2>
            <div className="prose col-span-full md:col-span-7 md:col-start-6">
              {issue.editorial.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
            </div>
          </section>
        )}
      </article>
    </Page>
  );
}
