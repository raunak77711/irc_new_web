import type * as React from "react";

import { EmptyState } from "@/components/common/empty-state";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { cn } from "@/lib/utils";

export interface DataTableColumn<T> {
  id: string;
  header: React.ReactNode;
  cell: (row: T, index: number) => React.ReactNode;
  /** Applied to both the header cell and the body cells in this column. */
  className?: string;
  /** Hides the column below the given breakpoint on narrow screens. */
  hideBelow?: "sm" | "md" | "lg" | "xl" | "2xl";
  align?: "start" | "end";
}

const HIDE_BELOW: Record<
  NonNullable<DataTableColumn<unknown>["hideBelow"]>,
  string
> = {
  sm: "hidden sm:table-cell",
  md: "hidden md:table-cell",
  lg: "hidden lg:table-cell",
  xl: "hidden xl:table-cell",
  "2xl": "hidden 2xl:table-cell",
};

/**
 * Dense, quiet table for admin workflows.
 *
 * On narrow screens it scrolls horizontally inside its own container rather
 * than forcing the page to scroll sideways, and columns marked `hideBelow`
 * drop out entirely so the essential ones stay legible.
 */
export function DataTable<T>({
  columns,
  rows,
  getRowKey,
  emptyState,
  caption,
  className,
}: {
  columns: DataTableColumn<T>[];
  rows: T[];
  getRowKey: (row: T, index: number) => string;
  emptyState?: React.ReactNode;
  /** Describes the table for screen readers; visually hidden. */
  caption: string;
  className?: string;
}) {
  if (rows.length === 0) {
    return (
      emptyState ?? (
        <EmptyState title="Nothing to show yet" description={caption} compact />
      )
    );
  }

  return (
    <div className={cn("overflow-hidden rounded-lg border", className)}>
      <Table>
        <caption className="sr-only">{caption}</caption>
        <TableHeader className="bg-muted/40">
          <TableRow className="hover:bg-transparent">
            {columns.map((column) => (
              <TableHead
                key={column.id}
                scope="col"
                className={cn(
                  "h-9 text-xs font-medium whitespace-nowrap text-muted-foreground",
                  column.align === "end" && "text-right",
                  column.hideBelow && HIDE_BELOW[column.hideBelow],
                  column.className
                )}
              >
                {column.header}
              </TableHead>
            ))}
          </TableRow>
        </TableHeader>

        <TableBody>
          {rows.map((row, index) => (
            <TableRow key={getRowKey(row, index)}>
              {columns.map((column) => (
                <TableCell
                  key={column.id}
                  className={cn(
                    "py-2.5 align-middle",
                    column.align === "end" && "text-right",
                    column.hideBelow && HIDE_BELOW[column.hideBelow],
                    column.className
                  )}
                >
                  {column.cell(row, index)}
                </TableCell>
              ))}
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </div>
  );
}
