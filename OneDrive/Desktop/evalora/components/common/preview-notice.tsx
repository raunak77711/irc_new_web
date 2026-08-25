import { InfoIcon } from "lucide-react";

import { cn } from "@/lib/utils";

/**
 * Marks a screen whose contents come from `lib/mock/` rather than the
 * database. Every page that renders placeholder figures shows this, so nobody
 * mistakes a design preview for live conference data. Removed page by page as
 * Phase 2 onwards wires each screen to Supabase.
 */
export function PreviewNotice({
  children,
  className,
}: {
  children?: React.ReactNode;
  className?: string;
}) {
  return (
    <div
      role="note"
      className={cn(
        "mb-6 flex items-start gap-2.5 rounded-lg border border-dashed bg-muted/40 px-3.5 py-2.5 text-xs leading-relaxed text-muted-foreground",
        className
      )}
    >
      <InfoIcon
        aria-hidden="true"
        className="mt-px size-3.5 shrink-0 text-muted-foreground/70"
      />
      <p>
        <span className="font-medium text-foreground">Interface preview.</span>{" "}
        {children ??
          "Figures on this page are placeholder data used to design the layout. The database, authentication and realtime updates arrive in later phases."}
      </p>
    </div>
  );
}
