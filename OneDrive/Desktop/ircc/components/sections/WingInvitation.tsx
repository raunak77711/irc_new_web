import Link from "next/link";
import { Thread } from "@/components/ui/Links";
import { joinHref } from "@/content/navigation";
import { wings } from "@/content/organisation";
import type { WingId } from "@/types/content";

/** The close of a wing page: join, or cross to the other wing. */
export function WingInvitation({ wing, title }: { wing: WingId; title: string }) {
  const other = wings[wing === "research-innovation" ? "research-engagement" : "research-innovation"];
  return (
    <section className="wing-close" aria-label="Membership">
      <div className="wing-close__join wrap">
        <p className="title">{title}</p>
        <p className="mt-8">
          <Thread href={joinHref}>Become a member</Thread>
        </p>
      </div>
      <Link
        href={other.href}
        className={`wing-close__other thread-host wing-close__other--${wing === "research-innovation" ? "blush" : "mist"}`}
      >
        <span className="label">The other wing</span>
        <span className="title">{other.shortName}</span>
      </Link>
    </section>
  );
}
