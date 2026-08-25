"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

import { isNavItemActive, NAV, type NavKey } from "@/lib/navigation";
import { cn } from "@/lib/utils";

/**
 * The navigation list itself, shared by the desktop sidebar and the mobile
 * drawer so there is exactly one definition of how a nav item looks and
 * behaves. Active state is conveyed three ways - background, weight and a
 * leading rule - plus `aria-current`, never by colour alone.
 */
export function SidebarNav({
  nav,
  onNavigate,
  className,
}: {
  nav: NavKey;
  /** Lets the mobile drawer close itself when a link is followed. */
  onNavigate?: () => void;
  className?: string;
}) {
  const pathname = usePathname();
  const sections = NAV[nav];

  return (
    <nav aria-label="Main" className={cn("flex flex-col gap-1", className)}>
      {sections.map((section, index) => (
        <div key={section.label ?? `section-${index}`}>
          {section.label ? (
            <h2 className="px-3 pt-5 pb-1.5 text-[0.6875rem] font-medium tracking-[0.08em] text-muted-foreground/80 uppercase">
              {section.label}
            </h2>
          ) : null}

          <ul className="flex flex-col gap-0.5">
            {section.items.map((item) => {
              const active = isNavItemActive(item, pathname);
              const Icon = item.icon;

              return (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    onClick={onNavigate}
                    aria-current={active ? "page" : undefined}
                    className={cn(
                      "group relative flex items-center gap-3 rounded-md py-2 pr-3 pl-4 text-sm transition-colors",
                      "outline-none focus-visible:ring-2 focus-visible:ring-sidebar-ring/60",
                      active
                        ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                        : "text-muted-foreground hover:bg-sidebar-accent/55 hover:text-sidebar-accent-foreground"
                    )}
                  >
                    {active ? (
                      <span
                        aria-hidden="true"
                        className="absolute top-1/2 left-0 h-4 w-[3px] -translate-y-1/2 rounded-full bg-sidebar-primary"
                      />
                    ) : null}
                    <Icon
                      aria-hidden="true"
                      className={cn(
                        "size-4 shrink-0 transition-colors",
                        active
                          ? "text-sidebar-primary"
                          : "text-muted-foreground/70 group-hover:text-sidebar-accent-foreground"
                      )}
                    />
                    <span className="truncate">{item.title}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </div>
      ))}
    </nav>
  );
}
