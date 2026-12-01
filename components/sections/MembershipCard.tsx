import Image from "next/image";
import { membership } from "@/content/organisation";

/**
 * An annotated diagram of what the Articles say the card carries. It is a
 * drawing of the fields, not a design for the card.
 */
export function MembershipCard() {
  const [name, photo, id, wing, validity] = membership.card.fields;
  return (
    <figure className="card-figure" data-reveal="fade">
      <div className="card-figure__card" aria-hidden="true">
        <Image src="/brand/irc-logo.webp" width={800} height={346} alt="" className="card-figure__logo" loading="lazy" />
        <div className="card-figure__photo">
          <span className="small">{photo}</span>
        </div>
        <dl>
          {[name, id, wing, validity].map((f) => (
            <div key={f}>
              <dt className="small">{f}</dt>
              <dd />
            </div>
          ))}
        </dl>
      </div>
      <figcaption className="small quiet">
        The five things an IRC Membership Card carries: name, photograph, membership ID, wing affiliation, and validity
        period. A diagram, not the card’s design.
      </figcaption>
    </figure>
  );
}
