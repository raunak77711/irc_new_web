import { calendar } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { ScrollThread } from "@/components/motion/ScrollThread";
import { EventRow } from "@/components/sections/EventRow";
import { Thread } from "@/components/ui/Links";
import { units } from "@/content/organisation";
import { getEvents } from "@/lib/content";

export function EventsPreview() {
  const events = getEvents().slice(0, 3);
  const formats = [...new Set(units.flatMap((u) => u.formats))];

  return (
    <section className="events-home" aria-labelledby="events-title">
      <div className="wrap">
        <div className="grid-12 items-end gap-y-6">
          <h2 id="events-title" className="heading col-span-full md:col-span-6">
            Events and competitions
          </h2>
          {events.length === 0 && (
            <p className="quiet col-span-full md:col-span-5 md:col-start-8">
              No dates have been announced yet. When they are, they will appear here and in the calendar.
            </p>
          )}
        </div>

        {events.length > 0 ? (
          <ol className="mt-[clamp(2.5rem,5vw,5rem)]" data-reveal="list">
            {events.map((event) => (
              <li key={event.slug} className="event-row">
                <EventRow event={event} />
              </li>
            ))}
          </ol>
        ) : (
          <ul className="formats title" data-reveal="fade">
            {formats.map((f, i) => (
              <li key={f}>
                {i === 0 ? f : f.toLowerCase()}
                {i < formats.length - 1 ? ", " : "."}
              </li>
            ))}
          </ul>
        )}

        <p className="mt-[clamp(2rem,4vw,3.5rem)]">
          <Thread href="/events">Open the calendar</Thread>
        </p>
      </div>

      <ScrollThread className="events-home__art" offset={["start 1", "end 0.45"]}>
        <LineFigure id="ec" figure={calendar} mode="scroll" runner />
      </ScrollThread>
    </section>
  );
}
