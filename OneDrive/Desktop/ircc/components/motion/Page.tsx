import { ViewTransition, type ReactNode } from "react";

/**
 * Wraps every page. Leaving pages fade, arriving pages settle into place, and
 * the header outside it never moves. Browsers without view transitions simply
 * navigate.
 */
export function Page({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      <main id="main" tabIndex={-1} className={className}>
        {children}
      </main>
    </ViewTransition>
  );
}
