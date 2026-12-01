import Link from "next/link";
import { day, monthYear } from "@/lib/format";
import type { EventItem } from "@/types/content";

/** One date in the calendar. The day is the first thing read.
 * Place inside <li className="event-row">. */
export function EventRow({ event }: { event: EventItem }) {
  return (
    <Link href={`/events/${event.slug}`} className="grow-host">
        <time dateTime={event.start} className="event-row__date">
          <span className="event-row__day nums">{day(event.start)}</span>
          <span className="small quiet">{monthYear(event.start)}</span>
        </time>
        <div className="event-row__body">
          <h3 className="heading">
            <span className="grow">{event.title}</span>
          </h3>
          <p className="quiet mt-3 measure">{event.summary}</p>
        </div>
        <p className="event-row__meta small">
          <span>{event.format}</span>
          <span className="quiet">{event.venue}</span>
        </p>
    </Link>
  );
}
