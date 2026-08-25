/**
 * Formatting helpers.
 *
 * Every date formatter pins locale and time zone. A conference dashboard is
 * rendered on the server and hydrated on the client, and letting either side
 * fall back to the ambient locale is the classic source of hydration
 * mismatches and of two people reading different times off the same screen.
 */

const DATE = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});

const DATE_TIME = new Intl.DateTimeFormat("en-GB", {
  day: "2-digit",
  month: "short",
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

const TIME = new Intl.DateTimeFormat("en-GB", {
  hour: "2-digit",
  minute: "2-digit",
  hour12: false,
  timeZone: "UTC",
});

export function formatDate(iso: string): string {
  return DATE.format(new Date(iso));
}

export function formatDateTime(iso: string): string {
  return DATE_TIME.format(new Date(iso));
}

export function formatTime(iso: string): string {
  return TIME.format(new Date(iso));
}

/**
 * Relative time takes `now` explicitly rather than calling Date.now(), so a
 * server-rendered value and its client hydration always agree.
 */
export function formatRelativeTime(iso: string, now: string | Date): string {
  const then = new Date(iso).getTime();
  const reference = new Date(now).getTime();
  const seconds = Math.round((reference - then) / 1000);

  if (seconds < 60) return "just now";
  const minutes = Math.round(seconds / 60);
  if (minutes < 60) return `${minutes} min ago`;
  const hours = Math.round(minutes / 60);
  if (hours < 24) return `${hours} ${hours === 1 ? "hour" : "hours"} ago`;
  const days = Math.round(hours / 24);
  if (days < 7) return `${days} ${days === 1 ? "day" : "days"} ago`;
  return formatDate(iso);
}

/** Scores render with at most one decimal - 91 stays 91, 90.875 becomes 90.9. */
export function formatScore(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "—";
  }
  return Number.isInteger(value) ? String(value) : value.toFixed(1);
}

export function formatPercent(value: number | null | undefined): string {
  if (value === null || value === undefined || !Number.isFinite(value)) {
    return "—";
  }
  return `${Number.isInteger(value) ? value : value.toFixed(1)}%`;
}

/** Two-letter initials for avatar fallbacks. */
export function initials(name: string): string {
  const parts = name
    .replace(/\b(Dr|Prof|Mr|Ms|Mrs)\.?\s+/gi, "")
    .trim()
    .split(/\s+/)
    .filter(Boolean);

  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
}

/** "Ada Lovelace, Alan Turing and 2 others" */
export function formatAuthorList(names: string[], visible = 2): string {
  if (names.length === 0) return "Unattributed";
  if (names.length <= visible) {
    return names.length === 1
      ? names[0]
      : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
  }
  const remaining = names.length - visible;
  return `${names.slice(0, visible).join(", ")} and ${remaining} other${
    remaining === 1 ? "" : "s"
  }`;
}
