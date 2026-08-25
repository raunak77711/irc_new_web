"use client";

import * as React from "react";
import { MenuIcon } from "lucide-react";

import { EvaloraBadge, EvaloraWordmark } from "@/components/brand/evalora-logo";
import { SidebarNav } from "@/components/layout/sidebar-nav";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import type { NavKey } from "@/lib/navigation";

/**
 * Drawer navigation for viewports below `lg`. Used by the admin shell, whose
 * ten destinations do not fit a tab bar.
 *
 * `onNavigate` closes the drawer on the click itself. Next.js keeps the layout
 * mounted across route changes, so without that the sheet would stay open over
 * the page the user just asked for.
 */
export function MobileNav({
  nav,
  eventName,
}: {
  nav: NavKey;
  eventName: string;
}) {
  const [open, setOpen] = React.useState(false);

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetTrigger asChild>
        <Button
          variant="ghost"
          size="icon"
          className="size-9 lg:hidden"
          aria-label="Open navigation menu"
        >
          <MenuIcon />
        </Button>
      </SheetTrigger>

      <SheetContent
        side="left"
        className="bg-sidebar p-0 data-[side=left]:w-[17rem]"
        showCloseButton={false}
      >
        <SheetHeader className="h-14 flex-row items-center gap-2.5 border-b border-sidebar-border px-4 py-0">
          <EvaloraBadge />
          <SheetTitle className="leading-none">
            <EvaloraWordmark className="text-sidebar-foreground" />
          </SheetTitle>
          <SheetDescription className="sr-only">
            Evalora navigation for {eventName}
          </SheetDescription>
        </SheetHeader>

        <div className="min-h-0 flex-1 overflow-y-auto px-3 pb-4">
          <SidebarNav nav={nav} onNavigate={() => setOpen(false)} />
        </div>

        <div className="border-t border-sidebar-border p-4">
          <p className="text-xs text-muted-foreground">{eventName}</p>
        </div>
      </SheetContent>
    </Sheet>
  );
}
