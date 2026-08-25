import type * as React from "react";

import { AppSidebar } from "@/components/layout/app-sidebar";
import { BottomNav } from "@/components/layout/bottom-nav";
import { TopBar } from "@/components/layout/top-bar";
import type { ShellUser } from "@/components/layout/user-menu";
import type { NavKey } from "@/lib/navigation";
import type { EventStatus } from "@/types";

/**
 * The shell shared by both roles, so admin and judge read as one product.
 *
 * Responsive behaviour is a real layout change rather than a shrunken desktop:
 *   - `lg` and up: persistent sidebar beside a scrolling content column.
 *   - below `lg`: sidebar removed, and navigation moves to either a drawer
 *     (admin, ten destinations) or a bottom tab bar (judge, four).
 */
export function AppShell({
  nav,
  homeHref,
  accountHref,
  eventName,
  eventStatus,
  user,
  mobileNav = "drawer",
  children,
}: {
  nav: NavKey;
  homeHref: string;
  accountHref: string;
  eventName: string;
  eventStatus: EventStatus;
  user: ShellUser;
  mobileNav?: "drawer" | "tabs";
  children: React.ReactNode;
}) {
  return (
    <div className="flex min-h-svh w-full">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-md focus:bg-primary focus:px-3 focus:py-2 focus:text-sm focus:font-medium focus:text-primary-foreground"
      >
        Skip to content
      </a>

      <AppSidebar nav={nav} homeHref={homeHref} eventName={eventName} />

      <div className="flex min-w-0 flex-1 flex-col">
        <TopBar
          nav={nav}
          eventName={eventName}
          eventStatus={eventStatus}
          user={user}
          accountHref={accountHref}
          showMobileNav={mobileNav === "drawer"}
        />

        <main
          id="main-content"
          className="flex-1 px-4 py-6 sm:px-6 sm:py-8 lg:px-8"
        >
          <div className="mx-auto w-full max-w-7xl">{children}</div>
        </main>

        {mobileNav === "tabs" ? <BottomNav nav={nav} /> : null}
      </div>
    </div>
  );
}
