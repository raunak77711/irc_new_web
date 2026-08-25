"use client";

import type * as React from "react";
import { ThemeProvider } from "next-themes";
import { Tooltip as TooltipPrimitive } from "radix-ui";

import { Toaster } from "@/components/ui/sonner";

/**
 * Client-side context that every route needs: theme, a single tooltip
 * provider (so tooltips share one delay timer instead of each restarting it),
 * and the toast outlet used for save/submit feedback.
 */
export function Providers({ children }: { children: React.ReactNode }) {
  return (
    <ThemeProvider
      attribute="class"
      defaultTheme="system"
      enableSystem
      disableTransitionOnChange
    >
      <TooltipPrimitive.Provider delayDuration={200}>
        {children}
        <Toaster position="bottom-right" />
      </TooltipPrimitive.Provider>
    </ThemeProvider>
  );
}
