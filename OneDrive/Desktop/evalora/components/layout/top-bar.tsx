"use client";

import { usePathname } from "next/navigation";

import { EventStatusBadge } from "@/components/common/status-badge";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { UserMenu, type ShellUser } from "@/components/layout/user-menu";
import { findNavTitle, NAV, type NavKey } from "@/lib/navigation";
import type { EventStatus } from "@/types";

/**
 * The top bar carries app-level context: where you are, which event you are
 * working on, and who you are signed in as. Page-level headings live in the
 * page itself via `PageHeader`, so nothing is announced twice.
 */
export function TopBar({
  nav,
  eventName,
  eventStatus,
  user,
  accountHref,
  showMobileNav = true,
}: {
  nav: NavKey;
  eventName: string;
  eventStatus: EventStatus;
  user: ShellUser;
  accountHref: string;
  /** Admin uses the drawer; judge relies on the bottom tab bar instead. */
  showMobileNav?: boolean;
}) {
  const pathname = usePathname();
  const sectionTitle = findNavTitle(NAV[nav], pathname) ?? "Evalora";

  return (
    <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-1.5 border-b bg-background/95 px-3 supports-backdrop-filter:bg-background/75 supports-backdrop-filter:backdrop-blur-sm sm:gap-3 sm:px-4 lg:px-6">
      {showMobileNav ? (
        <MobileNav nav={nav} eventName={eventName} />
      ) : null}

      <div className="min-w-0 flex-1">
        <p className="truncate text-sm leading-tight font-medium">
          {sectionTitle}
        </p>
        <p className="truncate text-xs leading-tight text-muted-foreground">
          {eventName}
        </p>
      </div>

      <EventStatusBadge status={eventStatus} className="hidden md:inline-flex" />
      <ThemeToggle />
      <UserMenu user={user} accountHref={accountHref} />
    </header>
  );
}
