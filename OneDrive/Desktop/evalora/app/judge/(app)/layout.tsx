import type * as React from "react";

import { AppShell } from "@/components/layout/app-shell";
import { MOCK_CURRENT_JUDGE, MOCK_EVENT } from "@/lib/mock/data";

/**
 * Judge shell: the same sidebar as admin on desktop, a bottom tab bar below
 * `lg`. Judges have four destinations and work standing up on a phone, so
 * permanent thumb-reachable tabs beat a drawer they must open every time.
 *
 * The evaluation form deliberately sits outside this group - see
 * `app/judge/(focus)/layout.tsx`.
 *
 * PHASE 1 SCOPE: the signed-in judge is a placeholder constant. Phase 3
 * replaces it with the Supabase session.
 */
export default function JudgeLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AppShell
      nav="judge"
      homeHref="/judge"
      accountHref="/judge/profile"
      eventName={MOCK_EVENT.name}
      eventStatus={MOCK_EVENT.status}
      user={{
        name: MOCK_CURRENT_JUDGE.name,
        email: MOCK_CURRENT_JUDGE.email,
        role: "judge",
      }}
      mobileNav="tabs"
    >
      {children}
    </AppShell>
  );
}
