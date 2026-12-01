"use client";

import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import { useId, useMemo, useState } from "react";
import { ResearchRow } from "@/components/sections/ResearchRow";
import { FilterGroup } from "@/components/ui/FilterGroup";
import { year } from "@/lib/format";
import {
  DISCIPLINES,
  RESEARCH_STATUSES,
  RESEARCH_TYPES,
  type ResearchItem,
} from "@/types/content";

const all = { discipline: "", type: "", year: "", status: "" };

export function ResearchArchive({ items }: { items: ResearchItem[] }) {
  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState(all);
  const searchId = useId();
  const years = useMemo(() => [...new Set(items.map((i) => year(i.date)))], [items]);

  const results = useMemo(() => {
    const words = query.toLowerCase().split(/\s+/).filter(Boolean);
    return items.filter((item) => {
      if (filters.discipline && item.discipline !== filters.discipline) return false;
      if (filters.type && item.type !== filters.type) return false;
      if (filters.year && year(item.date) !== filters.year) return false;
      if (filters.status && item.status !== filters.status) return false;
      const text = [item.title, item.abstract, ...item.authors.map((a) => a.name), ...item.keywords]
        .join(" ")
        .toLowerCase();
      return words.every((w) => text.includes(w));
    });
  }, [items, query, filters]);

  const set = (key: keyof typeof all) => (value: string) => setFilters((f) => ({ ...f, [key]: value }));
  const filtered = query !== "" || Object.values(filters).some(Boolean);

  return (
    <div className="archive">
      <form className="archive__tools" role="search" onSubmit={(e) => e.preventDefault()}>
        <div className="field">
          <label className="label" htmlFor={searchId}>
            Search titles, authors, and keywords
          </label>
          <input
            id={searchId}
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            autoComplete="off"
          />
        </div>
        <FilterGroup label="Discipline" options={[...DISCIPLINES]} value={filters.discipline} onChange={set("discipline")} />
        <FilterGroup label="Type" options={[...RESEARCH_TYPES]} value={filters.type} onChange={set("type")} />
        <FilterGroup label="Year" options={years} value={filters.year} onChange={set("year")} />
        <FilterGroup label="Status" options={[...RESEARCH_STATUSES]} value={filters.status} onChange={set("status")} />
      </form>

      <div className="archive__results">
        <div className="archive__count small">
          <p role="status">
            {results.length} {results.length === 1 ? "entry" : "entries"}
          </p>
          {filtered && (
            <button
              type="button"
              className="grow"
              onClick={() => {
                setQuery("");
                setFilters(all);
              }}
            >
              Clear search and filters
            </button>
          )}
        </div>
        {results.length > 0 ? (
          <ol>
            <AnimatePresence initial={false} mode="popLayout">
              {results.map((item) => (
                <m.li
                  key={item.slug}
                  layout="position"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="research-row"
                >
                  <ResearchRow item={item} />
                </m.li>
              ))}
            </AnimatePresence>
          </ol>
        ) : (
          <p className="heading archive__none">
            Nothing in the archive matches that. Try fewer words, or clear a filter.
          </p>
        )}
      </div>
    </div>
  );
}
