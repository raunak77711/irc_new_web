"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useMemo, useState } from "react";
import { EventRow } from "@/components/sections/EventRow";
import { FilterGroup } from "@/components/ui/FilterGroup";
import { useToday } from "@/hooks/use-today";
import { EVENT_GROUPS, type EventItem } from "@/types/content";

const MONTHS = [
  "January", "February", "March", "April", "May", "June",
  "July", "August", "September", "October", "November", "December",
];

/** The year as a line. Loops are events; the point is today. */
export function YearLine({ events }: { events: EventItem[] }) {
  const today = useToday();
  const yearNow = today?.slice(0, 4);
  const monthNow = today ? Number(today.slice(5, 7)) - 1 : -1;
  const dayShare = today ? (Number(today.slice(8, 10)) - 1) / 31 : 0;
  const inYear = events.filter((e) => e.start.slice(0, 4) === yearNow);

  return (
    <div className="year">
      <p className="title year__label nums" aria-hidden={!yearNow}>
        {yearNow ?? " "}
      </p>
      <div className="year__track">
      <ol className="year__months">
        {MONTHS.map((month, i) => {
          const count = inYear.filter((e) => Number(e.start.slice(5, 7)) - 1 === i).length;
          return (
            <li key={month} data-now={i === monthNow || undefined} data-count={count || undefined}>
              <span className="year__name small">
                <span aria-hidden="true" className="year__short">
                  {month.slice(0, 1)}
                </span>
                <span className="year__long">{month}</span>
                {count > 0 && <span className="sr-only">, {count === 1 ? "one event" : `${count} events`}</span>}
                {i === monthNow && <span className="sr-only">, the current month</span>}
              </span>
            </li>
          );
        })}
      </ol>
      {today && (
        <m.span
          className="year__today"
          aria-hidden="true"
          initial={{ left: "0%" }}
          animate={{ left: `${((monthNow + dayShare) / 12) * 100}%` }}
          transition={{ duration: 1.2, ease: [0.22, 1, 0.36, 1], delay: 0.3 }}
        />
      )}
      </div>
    </div>
  );
}

export function EventsCalendar({ events }: { events: EventItem[] }) {
  const today = useToday();
  const [when, setWhen] = useState("Upcoming");
  const [group, setGroup] = useState("");

  const shown = useMemo(() => {
    const list = events.filter((e) => {
      if (group && e.group !== group) return false;
      if (!today || !when) return true;
      const past = (e.end ?? e.start) < today;
      return when === "Past" ? past : !past;
    });
    return when === "Upcoming" ? [...list].reverse() : list;
  }, [events, group, when, today]);

  return (
    <div>
      <div className="calendar-tools">
        <FilterGroup
          label="When"
          hideLabel
          inline
          allLabel="All dates"
          options={["Upcoming", "Past"]}
          value={when}
          onChange={setWhen}
        />
        <FilterGroup
          label="Type of event"
          hideLabel
          inline
          allLabel="Every type"
          options={[...EVENT_GROUPS]}
          value={group}
          onChange={setGroup}
        />
      </div>
      <p className="sr-only" role="status">
        {shown.length} {shown.length === 1 ? "event" : "events"}
      </p>
      {shown.length > 0 ? (
        <ol>
          <AnimatePresence initial={false} mode="popLayout">
            {shown.map((event) => (
              <m.li
                key={event.slug}
                layout="position"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="event-row"
              >
                <EventRow event={event} />
              </m.li>
            ))}
          </AnimatePresence>
        </ol>
      ) : (
        <p className="heading archive__none">
          {when === "Upcoming"
            ? "Nothing of this kind is scheduled at the moment."
            : "Nothing of this kind is on record."}
        </p>
      )}
    </div>
  );
}
