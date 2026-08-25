import Link from "next/link";

import { EvaloraMark } from "@/components/brand/evalora-logo";
import { Button } from "@/components/ui/button";

export default function NotFound() {
  return (
    <div className="flex min-h-svh items-center justify-center px-4 py-12">
      <div className="w-full max-w-md text-center">
        <EvaloraMark className="mx-auto h-8 text-muted-foreground/50" />

        <h1 className="mt-6 text-xl font-semibold">Page not found</h1>
        <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
          That page does not exist, or the paper or judge it referred to is no
          longer part of this event.
        </p>

        <div className="mt-6 flex items-center justify-center gap-2">
          <Button asChild variant="outline">
            <Link href="/judge">Judge dashboard</Link>
          </Button>
          <Button asChild>
            <Link href="/admin">Admin overview</Link>
          </Button>
        </div>
      </div>
    </div>
  );
}
