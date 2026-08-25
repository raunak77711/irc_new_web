import type { LucideIcon } from "lucide-react";
import {
  Activity,
  ClipboardCheck,
  FileText,
  LayoutDashboard,
  ListChecks,
  ScrollText,
  Settings,
  Share2,
  Trophy,
  UserRound,
  Users,
} from "lucide-react";

export interface NavItem {
  title: string;
  href: string;
  icon: LucideIcon;
  /** Announced to screen readers and shown in the mobile drawer. */
  description: string;
  /**
   * When false the item only matches its exact href. Section roots such as
   * /admin would otherwise stay highlighted on every child route.
   */
  matchNested?: boolean;
}

export interface NavSection {
  /** Omitted for the first group so the overview link sits flush at the top. */
  label?: string;
  items: NavItem[];
}

export const adminNav: NavSection[] = [
  {
    items: [
      {
        title: "Overview",
        href: "/admin",
        icon: LayoutDashboard,
        description: "Evaluation progress at a glance",
      },
    ],
  },
  {
    label: "Conference",
    items: [
      {
        title: "Papers",
        href: "/admin/papers",
        icon: FileText,
        description: "Submitted research papers and authors",
        matchNested: true,
      },
      {
        title: "Judges",
        href: "/admin/judges",
        icon: Users,
        description: "Evaluation panel members",
        matchNested: true,
      },
      {
        title: "Assignments",
        href: "/admin/assignments",
        icon: Share2,
        description: "Which judge evaluates which paper",
      },
      {
        title: "Rubric",
        href: "/admin/rubric",
        icon: ListChecks,
        description: "Scoring criteria and maximum scores",
        matchNested: true,
      },
    ],
  },
  {
    label: "Evaluation",
    items: [
      {
        title: "Evaluations",
        href: "/admin/evaluations",
        icon: ClipboardCheck,
        description: "Every evaluation across the panel",
      },
      {
        title: "Live Monitor",
        href: "/admin/live",
        icon: Activity,
        description: "Real-time submission activity",
      },
      {
        title: "Final Results",
        href: "/admin/results",
        icon: Trophy,
        description: "Rankings and result export",
      },
    ],
  },
  {
    label: "System",
    items: [
      {
        title: "Audit Log",
        href: "/admin/audit",
        icon: ScrollText,
        description: "Record of every consequential action",
      },
      {
        title: "Settings",
        href: "/admin/settings",
        icon: Settings,
        description: "Event configuration and access",
      },
    ],
  },
];

export const judgeNav: NavSection[] = [
  {
    items: [
      {
        title: "Dashboard",
        href: "/judge",
        icon: LayoutDashboard,
        description: "Your evaluation progress",
      },
      {
        title: "My Papers",
        href: "/judge/papers",
        icon: FileText,
        description: "Papers assigned to you",
        matchNested: true,
      },
      {
        title: "Completed",
        href: "/judge/completed",
        icon: ClipboardCheck,
        description: "Evaluations you have submitted",
      },
      {
        title: "Profile",
        href: "/judge/profile",
        icon: UserRound,
        description: "Your account details",
      },
    ],
  },
];

/**
 * Nav configs are addressed by key rather than passed around as objects.
 *
 * Each `NavItem` holds a Lucide component, and a component reference cannot be
 * serialised across the Server/Client Component boundary. Server layouts pass
 * this plain string instead, and the client navigation components resolve it
 * against the registry below.
 */
export type NavKey = "admin" | "judge";

export const NAV: Record<NavKey, NavSection[]> = {
  admin: adminNav,
  judge: judgeNav,
};

export function flattenNav(sections: NavSection[]): NavItem[] {
  return sections.flatMap((section) => section.items);
}

/**
 * A nav item is active when the pathname matches exactly, or - for section
 * roots marked `matchNested` - when the pathname is a descendant segment.
 * The segment boundary check stops /admin/papers matching /admin/papers-archive.
 */
export function isNavItemActive(item: NavItem, pathname: string): boolean {
  if (pathname === item.href) return true;
  if (!item.matchNested) return false;
  return pathname.startsWith(`${item.href}/`);
}

/** Resolves the page title for the top bar from the current pathname. */
export function findNavTitle(
  sections: NavSection[],
  pathname: string
): string | undefined {
  const items = flattenNav(sections);
  const exact = items.find((item) => item.href === pathname);
  if (exact) return exact.title;

  return items
    .filter((item) => pathname.startsWith(`${item.href}/`))
    .sort((a, b) => b.href.length - a.href.length)[0]?.title;
}
