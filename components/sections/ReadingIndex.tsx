"use client";

import * as m from "motion/react-m";
import { useEffect, useState } from "react";

export interface IndexEntry {
  id: string;
  label: string;
}

/** Contents for a long document. The point keeps the reader's place. */
export function ReadingIndex({ entries }: { entries: IndexEntry[] }) {
  const [current, setCurrent] = useState(entries[0]?.id);

  useEffect(() => {
    const sections = entries
      .map((e) => document.getElementById(e.id))
      .filter((el): el is HTMLElement => el !== null);

    let ticking = false;
    const read = () => {
      ticking = false;
      const line = window.innerHeight * 0.32;
      let id = sections[0]?.id;
      for (const s of sections) if (s.getBoundingClientRect().top <= line) id = s.id;
      const end = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 4;
      setCurrent(end ? sections[sections.length - 1]?.id : id);
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(read);
    };
    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [entries]);

  return (
    <m.nav layoutRoot aria-label="On this page" className="reading-index">
      <ol>
        {entries.map((e) => (
          <li key={e.id}>
            {current === e.id && <m.span layoutId="reading-point" className="reading-index__point" aria-hidden="true" />}
            <a href={`#${e.id}`} aria-current={current === e.id ? "location" : undefined}>
              {e.label}
            </a>
          </li>
        ))}
      </ol>
    </m.nav>
  );
}
