"use client";

import { useSyncExternalStore } from "react";

const never = () => () => {};
let cached = "";

const read = () => {
  if (!cached) {
    // The date in Kathmandu, whatever the visitor's own time zone.
    cached = new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Kathmandu" }).format(new Date());
  }
  return cached;
};

/**
 * Today as YYYY-MM-DD, or null while the page is being rendered at build time.
 * Pages are static, so anything that depends on today has to wait for a browser.
 */
export const useToday = () => useSyncExternalStore<string | null>(never, read, () => null);
