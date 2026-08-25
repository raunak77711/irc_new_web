import { AppShell } from "@/components/layout/app-shell";
import { MOCK_CURRENT_ADMIN, MOCK_EVENT } from "@/lib/mock/data";

/**
 * Admin shell: persistent sidebar on desktop, drawer below `lg`.
 *
 * PHASE 1 SCOPE: the signed-in user is a placeholder constant. Phase 3
 * replaces it with the Supabase session, and route protection moves into
 * middleware plus a server-side role check - never a client-side one.
 */
export default function AdminLayout({ children }: LayoutProps<"/admin">) {
  return (
    <AppShell
      nav="admin"
      homeHref="/admin"
      accountHref="/admin/settings"
      eventName={MOCK_EVENT.name}
      eventStatus={MOCK_EVENT.status}
      user={MOCK_CURRENT_ADMIN}
      mobileNav="drawer"
    >
      {children}
    </AppShell>
  );
}
