"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useState } from "react";
import { FilterGroup } from "@/components/ui/FilterGroup";
import { useToday } from "@/hooks/use-today";
import { longDate } from "@/lib/format";
import type { Opportunity } from "@/types/content";

export function OpportunityList({ items }: { items: Opportunity[] }) {
  const today = useToday();
  const [kind, setKind] = useState("");
  const open = items.filter((i) => !i.deadline || !today || i.deadline >= today);
  const kinds = [...new Set(open.map((i) => i.kind))];
  const shown = open.filter((i) => !kind || i.kind === kind);

  return (
    <div>
      {kinds.length > 1 && (
        <div className="calendar-tools">
          <FilterGroup label="Kind" hideLabel inline allLabel="Everything open" options={kinds} value={kind} onChange={setKind} />
        </div>
      )}
      <ol>
        <AnimatePresence initial={false} mode="popLayout">
          {shown.map((item) => (
            <m.li
              key={item.id}
              layout="position"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="opportunity"
            >
              <p className="small quiet">{item.kind}</p>
              <div>
                <h3 className="heading">
                  {item.href ? (
                    <a className="grow" href={item.href} rel="noopener">
                      {item.title}
                    </a>
                  ) : (
                    item.title
                  )}
                </h3>
                <p className="quiet mt-3 measure">{item.summary}</p>
              </div>
              <p className="small">
                {item.deadline ? (
                  <>
                    Closes <time dateTime={item.deadline}>{longDate(item.deadline)}</time>
                  </>
                ) : (
                  "No closing date"
                )}
              </p>
            </m.li>
          ))}
        </AnimatePresence>
      </ol>
    </div>
  );
}
