import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { Action, Thread } from "@/components/ui/Links";
import { units } from "@/content/organisation";
import { getEvents } from "@/lib/content";
import { dateRange, day, monthYear } from "@/lib/format";
import { pageMetadata } from "@/lib/seo";

interface Props {
  params: Promise<{ slug: string }>;
}

export const dynamicParams = false;
export const generateStaticParams = () => getEvents().map(({ slug }) => ({ slug }));

const find = (slug: string) => getEvents().find((e) => e.slug === slug);

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const event = find(slug);
  if (!event) return {};
  return pageMetadata({ title: event.title, description: event.summary, path: `/events/${slug}`, type: "article" });
}

export default async function EventPage({ params }: Props) {
  const { slug } = await params;
  const event = find(slug);
  if (!event) notFound();
  const unit = units.find((u) => u.id === event.unit);

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: event.title,
    description: event.summary,
    startDate: event.start,
    endDate: event.end ?? event.start,
    location: { "@type": "Place", name: event.venue },
    organizer: { "@type": "Organization", name: "Islington Research Community" },
  };

  return (
    <Page>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <article className="occasion">
        <header className="occasion__head wrap">
          <p>
            <Thread href="/events">Events and competitions</Thread>
          </p>
          <div className="occasion__title">
            <p className="occasion__date enter">
              <span className="occasion__day nums" aria-hidden="true">
                {day(event.start)}
              </span>
              <span className="heading" aria-hidden="true">
                {monthYear(event.start)}
              </span>
              <time className="sr-only" dateTime={event.start}>
                {dateRange(event.start, event.end)}
              </time>
            </p>
            <Lines as="h1" mode="load" delay={120} className="display" lines={[event.title]} />
          </div>
        </header>

        {event.image && (
          <Image
            className="occasion__image"
            src={event.image.src}
            width={event.image.width}
            height={event.image.height}
            alt={event.image.alt}
            priority
          />
        )}

        <div className="wrap grid-12 occasion__body">
          <dl className="occasion__facts">
            <div>
              <dt className="label">Date</dt>
              <dd>{dateRange(event.start, event.end)}</dd>
            </div>
            {event.time && (
              <div>
                <dt className="label">Time</dt>
                <dd>{event.time}</dd>
              </div>
            )}
            <div>
              <dt className="label">Venue</dt>
              <dd>{event.venue}</dd>
            </div>
            <div>
              <dt className="label">Format</dt>
              <dd>{event.format}</dd>
            </div>
            {unit && (
              <div>
                <dt className="label">Organized by</dt>
                <dd>{unit.name}</dd>
              </div>
            )}
          </dl>

          <div className="occasion__main">
            <p className="lede">{event.summary}</p>
            {event.description && (
              <div className="prose mt-8">
                {event.description.map((p, i) => (
                  <p key={i}>{p}</p>
                ))}
              </div>
            )}
            {event.registrationUrl && (
              <p className="mt-10">
                <Action href={event.registrationUrl}>Register for this event</Action>
              </p>
            )}

            {event.schedule && event.schedule.length > 0 && (
              <section className="occasion__part" aria-labelledby="schedule">
                <h2 id="schedule" className="heading">
                  Schedule
                </h2>
                <dl className="occasion__schedule">
                  {event.schedule.map((s, i) => (
                    <div key={i}>
                      <dt className="nums quiet">{s.time}</dt>
                      <dd>{s.item}</dd>
                    </div>
                  ))}
                </dl>
              </section>
            )}

            {event.speakers && event.speakers.length > 0 && (
              <section className="occasion__part" aria-labelledby="speakers">
                <h2 id="speakers" className="heading">
                  Speakers
                </h2>
                <ul className="mt-6 grid gap-8">
                  {event.speakers.map((s) => (
                    <li key={s.name}>
                      <p className="heading">{s.name}</p>
                      {s.role && <p className="label mt-1">{s.role}</p>}
                      {s.bio && <p className="quiet mt-2 measure">{s.bio}</p>}
                    </li>
                  ))}
                </ul>
              </section>
            )}

            {event.outcomes && event.outcomes.length > 0 && (
              <section className="occasion__part" aria-labelledby="outcomes">
                <h2 id="outcomes" className="heading">
                  What came of it
                </h2>
                <div className="prose mt-6">
                  {event.outcomes.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
              </section>
            )}
          </div>
        </div>
      </article>
    </Page>
  );
}
