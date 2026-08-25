import Link from "next/link";

import { EvaloraBadge, EvaloraWordmark } from "@/components/brand/evalora-logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import type { NavKey } from "@/lib/navigation";

/**
 * Desktop sidebar. Sticky and independently scrollable so a long admin nav
 * never pushes the page content around. Hidden below `lg`, where the drawer
 * or the bottom tab bar takes over.
 */
export function AppSidebar({
  nav,
  homeHref,
  eventName,
  footer,
}: {
  nav: NavKey;
  homeHref: string;
  eventName: string;
  footer?: React.ReactNode;
}) {
  return (
    <aside className="sticky top-0 hidden h-svh shrink-0 border-r border-sidebar-border bg-sidebar lg:flex lg:w-64 lg:flex-col">
      <div className="flex h-14 items-center px-4">
        <Link
          href={homeHref}
          className="flex items-center gap-2.5 rounded-md outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring/60"
        >
          <EvaloraBadge />
          <EvaloraWordmark className="text-sidebar-foreground" />
        </Link>
      </div>

      <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
        <SidebarNav nav={nav} />
      </div>

      <div className="border-t border-sidebar-border p-3">
        {footer ?? (
          <p className="truncate px-1 text-xs text-muted-foreground">
            {eventName}
          </p>
        )}
      </div>
    </aside>
  );
}
