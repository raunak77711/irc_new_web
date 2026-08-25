import Link from "next/link";

import { DataTable, type DataTableColumn } from "@/components/common/data-table";
import { Badge } from "@/components/ui/badge";
import { formatScore } from "@/lib/format";
import type { RankedPaper } from "@/lib/scoring";
import { cn } from "@/lib/utils";
import type { Paper } from "@/types";

export interface RankingRow extends RankedPaper {
  paper: Paper;
}

/**
 * Rankings, always derived from the scores rather than stored.
 *
 * A row is labelled PROVISIONAL until every expected evaluation is in, because
 * a leaderboard built from six of eight judges is not a result and must never
 * be quoted as one.
 */
export function RankingTable({
  rows,
  limit,
  showRange = true,
}: {
  rows: RankingRow[];
  limit?: number;
  showRange?: boolean;
}) {
  const visible = limit ? rows.slice(0, limit) : rows;

  const columns: DataTableColumn<RankingRow>[] = [
    {
      id: "rank",
      header: "#",
      className: "w-12",
      cell: (row) => (
        <span
          className={cn(
            "numeric font-medium",
            row.rank <= 3 && !row.provisional && "text-primary"
          )}
        >
          {row.averageTotal === null ? "—" : row.rank}
        </span>
      ),
    },
    {
      id: "paper",
      header: "Paper",
      className: "min-w-56",
      cell: (row) => (
        <div className="min-w-0">
          <Link
            href={`/admin/papers/${row.paper.id}`}
            className="rounded-sm font-medium outline-none hover:underline focus-visible:ring-2 focus-visible:ring-ring/60"
          >
            {row.paper.title}
          </Link>
          <p className="numeric font-mono text-xs text-muted-foreground">
            {row.paper.paperNumber}
          </p>
        </div>
      ),
    },
    {
      id: "average",
      header: "Average",
      align: "end",
      className: "w-24",
      cell: (row) => (
        <span className="numeric font-medium">
          {formatScore(row.averageTotal)}
        </span>
      ),
    },
    {
      id: "judges",
      header: "Judges",
      align: "end",
      className: "w-24",
      hideBelow: "sm",
      cell: (row) => (
        <span className="numeric text-muted-foreground">
          {row.submittedCount} / {row.expectedCount}
        </span>
      ),
    },
    ...(showRange
      ? ([
          {
            id: "range",
            header: "Range",
            align: "end",
            className: "w-28",
            hideBelow: "lg",
            cell: (row) => (
              <span className="numeric text-muted-foreground">
                {row.minTotal === null
                  ? "—"
                  : `${formatScore(row.minTotal)}–${formatScore(row.maxTotal)}`}
              </span>
            ),
          },
        ] satisfies DataTableColumn<RankingRow>[])
      : []),
    {
      id: "state",
      header: "State",
      align: "end",
      className: "w-32",
      hideBelow: "md",
      cell: (row) => (
        <Badge
          variant="secondary"
          className={cn(
            "rounded-md border-transparent font-medium tracking-[0.04em] uppercase",
            row.provisional
              ? "bg-draft-surface text-draft-foreground"
              : "bg-submitted-surface text-submitted-foreground"
          )}
        >
          {row.provisional ? "Provisional" : "Final"}
        </Badge>
      ),
    },
  ];

  return (
    <DataTable
      columns={columns}
      rows={visible}
      getRowKey={(row) => row.paperId}
      caption="Papers ranked by average score across submitted evaluations"
    />
  );
}
