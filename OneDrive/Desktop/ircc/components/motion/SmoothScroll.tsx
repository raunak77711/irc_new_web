"use client";

import type Lenis from "lenis";
import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

/**
 * Softens wheel scrolling for a mouse or trackpad. Touch devices and visitors
 * who prefer reduced motion keep native scrolling and never download Lenis.
 */
export function SmoothScroll() {
  const lenis = useRef<Lenis | null>(null);
  const pathname = usePathname();

  useEffect(() => {
    const query = window.matchMedia("(pointer: fine) and (prefers-reduced-motion: no-preference)");
    let frame = 0;
    let cancelled = false;

    const stop = () => {
      cancelAnimationFrame(frame);
      lenis.current?.destroy();
      lenis.current = null;
    };

    const start = async () => {
      if (!query.matches) return stop();
      const { default: LenisScroll } = await import("lenis");
      if (cancelled || lenis.current) return;
      const instance = new LenisScroll({ lerp: 0.14, anchors: true });
      lenis.current = instance;
      const tick = (time: number) => {
        instance.raf(time);
        frame = requestAnimationFrame(tick);
      };
      frame = requestAnimationFrame(tick);
    };

    const onLock = (e: Event) => {
      if ((e as CustomEvent<boolean>).detail) lenis.current?.stop();
      else lenis.current?.start();
    };

    void start();
    query.addEventListener("change", start);
    window.addEventListener("irc:lock", onLock);
    return () => {
      cancelled = true;
      query.removeEventListener("change", start);
      window.removeEventListener("irc:lock", onLock);
      stop();
    };
  }, []);

  // Drop any momentum left over from the previous page, so that Next.js and the
  // browser stay in charge of where the new one opens.
  useEffect(() => {
    lenis.current?.stop();
    lenis.current?.start();
  }, [pathname]);

  return null;
}
