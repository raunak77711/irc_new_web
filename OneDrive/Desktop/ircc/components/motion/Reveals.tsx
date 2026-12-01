"use client";

import { useEffect } from "react";

declare global {
  interface Window {
    /** Set once scripts are running. See the inline script in app/layout.tsx. */
    __irc?: boolean;
  }
}

/**
 * One observer for every `[data-reveal]` on the site. Elements are revealed
 * once and then forgotten. If scripts never run, nothing is ever hidden.
 */
export function Reveals() {
  useEffect(() => {
    window.__irc = true;

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          // Anything already scrolled past is shown too.
          if (!entry.isIntersecting && entry.boundingClientRect.top > 0) continue;
          entry.target.setAttribute("data-in", "");
          io.unobserve(entry.target);
        }
      },
      { rootMargin: "0px 0px -10% 0px" },
    );

    const watch = (root: ParentNode) =>
      root.querySelectorAll("[data-reveal]:not([data-in])").forEach((el) => io.observe(el));
    watch(document);

    const mo = new MutationObserver((records) => {
      for (const record of records)
        for (const node of record.addedNodes)
          if (node instanceof Element) {
            if (node.matches("[data-reveal]:not([data-in])")) io.observe(node);
            watch(node);
          }
    });
    mo.observe(document.body, { childList: true, subtree: true });

    // Lets figures know whether they arrived by route change or by first load.
    const navigated = () => document.documentElement.setAttribute("data-navigated", "");
    const onClick = (e: MouseEvent) => {
      if ((e.target as Element | null)?.closest?.("a[href^='/']")) navigated();
    };
    document.addEventListener("click", onClick, true);
    window.addEventListener("popstate", navigated);

    return () => {
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("click", onClick, true);
      window.removeEventListener("popstate", navigated);
    };
  }, []);

  return null;
}
