import Link from "next/link";
import { byline, monthYear } from "@/lib/format";
import type { ResearchItem } from "@/types/content";

/** One entry in the research ledger. Place inside <li className="research-row">. */
export function ResearchRow({ item }: { item: ResearchItem }) {
  return (
    <Link href={`/research/${item.slug}`} className="grow-host">
        <div className="research-row__meta small quiet">
          <span>{item.type}</span>
          <span>{item.discipline}</span>
          <time dateTime={item.date}>{monthYear(item.date)}</time>
        </div>
        <div>
          <h3 className="heading">
            <span className="grow">{item.title}</span>
          </h3>
          <p className="small mt-3">{byline(item.authors)}</p>
          <p className="quiet mt-4 measure research-row__abstract">{item.abstract}</p>
        </div>
        <span className="small quiet research-row__status">{item.status}</span>
    </Link>
  );
}
