import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { EventsCalendar, YearLine } from "@/components/sections/EventsCalendar";
import { Thread } from "@/components/ui/Links";
import { units } from "@/content/organisation";
import { getEvents } from "@/lib/content";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Events and Competitions",
  description:
    "Workshops, seminars, conferences, hackathons, and competitions organized by the Islington Research Community.",
  path: "/events",
});

export default function EventsPage() {
  const events = getEvents();

  return (
    <Page>
      <section className="events-hero">
        <div className="wrap">
          <Lines as="h1" mode="load" delay={100} className="mega" lines={["Events and", "competitions"]} />
        </div>
        <div className="wrap">
          <YearLine events={events} />
        </div>
      </section>

      <section className="wrap events-body" aria-label="Calendar">
        {events.length > 0 ? (
          <EventsCalendar events={events} />
        ) : (
          <>
            <div className="grid-12 events-none">
              <p className="display">No dates have been set.</p>
              <p className="quiet">
                Both units of the Research Engagement Wing will publish their programmes here. Each entry will list
                its date, venue, speakers, and schedule, and link to registration where there is any.
              </p>
            </div>
            <div className="events-units">
              {units.map((u) => (
                <section key={u.id} aria-labelledby={`u-${u.id}`}>
                  <h2 id={`u-${u.id}`} className="label">
                    {u.name}
                  </h2>
                  <ul className="title" data-reveal="list">
                    {u.formats.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>
                  <p className="mt-10">
                    <Thread href={`/wings/research-engagement#${u.id}`}>About this unit</Thread>
                  </p>
                </section>
              ))}
            </div>
          </>
        )}
      </section>
    </Page>
  );
}
