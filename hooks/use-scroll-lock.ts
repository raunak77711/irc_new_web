"use client";

import { useEffect } from "react";

/** Holds the page still and takes everything outside the header out of reach. */
export function useScrollLock(locked: boolean) {
  useEffect(() => {
    if (!locked) return;
    const root = document.documentElement;
    const outside = document.querySelectorAll<HTMLElement>("#main, .site-footer, .skip-link");
    const gap = window.innerWidth - root.clientWidth;

    root.style.overflow = "hidden";
    if (gap > 0) document.body.style.paddingRight = `${gap}px`;
    outside.forEach((el) => (el.inert = true));
    window.dispatchEvent(new CustomEvent("irc:lock", { detail: true }));

    return () => {
      root.style.overflow = "";
      document.body.style.paddingRight = "";
      outside.forEach((el) => (el.inert = false));
      window.dispatchEvent(new CustomEvent("irc:lock", { detail: false }));
    };
  }, [locked]);
}
