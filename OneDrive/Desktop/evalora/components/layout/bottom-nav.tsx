"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import {
  flattenNav,
  isNavItemActive,
  NAV,
  type NavKey,
} from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * Mobile tab bar for the judge shell.
 *
 * Judges work from phones on the conference floor, often standing, so their
 * four destinations get permanent thumb-reachable tabs rather than a drawer
 * they would have to open for every move. Targets are 56px tall and the bar
 * respects the iOS home-indicator inset.
 */
export function BottomNav({ nav }: { nav: NavKey }) {
  const pathname = usePathname();
  const items = flattenNav(NAV[nav]);

  return (
    <nav
      aria-label="Primary"
      className="sticky bottom-0 z-30 border-t bg-background/95 pb-[env(safe-area-inset-bottom)] supports-backdrop-filter:bg-background/80 supports-backdrop-filter:backdrop-blur lg:hidden"
    >
      <ul className="mx-auto flex max-w-lg items-stretch">
        {items.map((item) => {
          const active = isNavItemActive(item, pathname);
          const Icon = item.icon;

          return (
            <li key={item.href} className="flex-1">
              <Link
                href={item.href}
                aria-current={active ? "page" : undefined}
                className={cn(
                  "relative flex h-14 flex-col items-center justify-center gap-1 text-[0.6875rem] transition-colors",
                  "outline-none focus-visible:bg-accent focus-visible:ring-2 focus-visible:ring-ring/60 focus-visible:ring-inset",
                  active
                    ? "font-medium text-primary"
                    : "text-muted-foreground hover:text-foreground"
                )}
              >
                {active ? (
                  <span
                    aria-hidden="true"
                    className="absolute inset-x-4 top-0 h-0.5 rounded-b-full bg-primary"
                  />
                ) : null}
                <Icon aria-hidden="true" className="size-5 shrink-0" />
                <span className="truncate px-1">{item.title}</span>
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
