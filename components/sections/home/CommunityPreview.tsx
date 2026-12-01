import { fourfold } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Thread } from "@/components/ui/Links";
import { membership } from "@/content/organisation";

export function CommunityPreview() {
  return (
    <section className="section wrap" aria-labelledby="community-title">
      <div className="grid-12 community-home">
        <div className="community-home__art">
          <LineFigure id="cf" figure={fourfold} mode="view" duration={2.2} />
        </div>
        <div className="community-home__text">
          <h2 id="community-title" className="heading" data-reveal="rise">
            Led by students, open to alumni, and better for having both in the room.
          </h2>
          <dl className="community-home__list" data-reveal="list">
            {membership.categories.map((c) => (
              <div key={c.name}>
                <dt className="title">{c.plural}</dt>
                <dd className="quiet">{c.text}</dd>
              </div>
            ))}
          </dl>
          <p className="mt-10">
            <Thread href="/community">Community and leadership</Thread>
          </p>
        </div>
      </div>
    </section>
  );
}
