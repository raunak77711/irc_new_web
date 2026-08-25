import { LoadingState, StatGridSkeleton } from "@/components/common/loading-state";
import { Skeleton } from "@/components/ui/skeleton";

/**
 * Shown while an admin route streams in. Mirrors the shape of the dashboard so
 * the layout does not shift when the real figures arrive.
 */
export default function AdminLoading() {
  return (
    <>
      <div className="mb-6 space-y-2 sm:mb-8">
        <Skeleton className="h-7 w-48" />
        <Skeleton className="h-4 w-80 max-w-full" />
      </div>

      <StatGridSkeleton />

      <div className="mt-8 rounded-lg border p-4">
        <LoadingState label="Loading conference data" rows={6} />
      </div>
    </>
  );
}
