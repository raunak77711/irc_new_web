import type { Author, ISODate } from "@/types/content";

const parts = (iso: ISODate) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};

const fmt = (options: Intl.DateTimeFormatOptions) =>
  new Intl.DateTimeFormat("en-GB", { timeZone: "UTC", ...options });

export const day = (iso: ISODate) => String(parts(iso).getUTCDate());
export const month = (iso: ISODate) => fmt({ month: "long" }).format(parts(iso));
export const year = (iso: ISODate) => String(parts(iso).getUTCFullYear());
export const monthYear = (iso: ISODate) => fmt({ month: "long", year: "numeric" }).format(parts(iso));
export const longDate = (iso: ISODate) =>
  fmt({ day: "numeric", month: "long", year: "numeric" }).format(parts(iso));

export const dateRange = (start: ISODate, end?: ISODate) =>
  end && end !== start ? `${longDate(start)} to ${longDate(end)}` : longDate(start);

export const byline = (authors: Author[]) => {
  const names = authors.map((a) => a.name);
  if (names.length <= 1) return names[0] ?? "";
  return `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;
};
