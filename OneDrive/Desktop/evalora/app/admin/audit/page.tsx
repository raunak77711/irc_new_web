import type { Metadata } from "next";

import {
  DataTable,
  type DataTableColumn,
} from "@/components/common/data-table";
import { PageHeader } from "@/components/common/page-header";
import { PreviewNotice } from "@/components/common/preview-notice";
import { Badge } from "@/components/ui/badge";
import { formatDateTime } from "@/lib/format";
import { MOCK_AUDIT_LOG } from "@/lib/mock/data";
import type { AuditLogEntry } from "@/types";

export const metadata: Metadata = {
  title: "Audit Log",
};

const columns: DataTableColumn<AuditLogEntry>[] = [
  {
    id: "time",
    header: "When",
    className: "w-36 whitespace-nowrap",
    cell: (row) => (
      <time dateTime={row.createdAt} className="text-xs text-muted-foreground">
        {formatDateTime(row.createdAt)}
      </time>
    ),
  },
  {
    id: "actor",
    header: "Actor",
    className: "min-w-40",
    cell: (row) => (
      <div className="min-w-0">
        <p className="truncate font-medium">{row.actorName}</p>
        <p className="text-xs text-muted-foreground capitalize">
          {row.actorRole}
        </p>
      </div>
    ),
  },
  {
    id: "action",
    header: "Action",
    className: "w-48",
    cell: (row) => (
      <Badge variant="secondary" className="rounded-md font-mono font-normal">
        {row.action}
      </Badge>
    ),
  },
  {
    id: "entity",
    header: "Entity",
    className: "min-w-56",
    hideBelow: "md",
    cell: (row) => (
      <span className="text-muted-foreground">{row.entityLabel}</span>
    ),
  },
  {
    id: "change",
    header: "Change",
    className: "min-w-40",
    hideBelow: "lg",
    cell: (row) =>
      row.oldValue || row.newValue ? (
        <span className="numeric text-xs text-muted-foreground">
          {row.oldValue ?? "—"} → {row.newValue ?? "—"}
        </span>
      ) : (
        <span className="text-muted-foreground">—</span>
      ),
  },
];

/**
 * The audit trail. Records what changed, who changed it, and both the previous
 * and the new value - never passwords, tokens or any other secret.
 */
export default function AdminAuditPage() {
  return (
    <>
      <PageHeader
        title="Audit Log"
        description="An append-only record of every consequential action taken during the event."
      />

      <PreviewNotice>
        Entries are placeholder records. Real audit writes happen inside the
        same transaction as the change they describe, from Phase 4 onward.
      </PreviewNotice>

      <DataTable
        columns={columns}
        rows={MOCK_AUDIT_LOG}
        getRowKey={(row) => row.id}
        caption="Audit log of administrative and evaluation actions"
      />
    </>
  );
}
