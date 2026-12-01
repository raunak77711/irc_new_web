"use client";

import { useEffect, useState } from "react";

/** Whether the page has moved, and whether the reader is heading down it. */
export function useHeaderState() {
  const [state, setState] = useState({ scrolled: false, hidden: false });

  useEffect(() => {
    let last = window.scrollY;
    let ticking = false;

    const read = () => {
      ticking = false;
      const y = window.scrollY;
      const delta = y - last;
      if (Math.abs(delta) < 6 && y > 24) return;
      last = y;
      setState((s) => {
        const scrolled = y > 24;
        const hidden = y > 260 && delta > 0;
        return s.scrolled === scrolled && s.hidden === hidden ? s : { scrolled, hidden };
      });
    };
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(read);
    };

    read();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return state;
}
