import { place } from "@/components/line/figures";
import { LineFigure } from "@/components/line/LineFigure";
import { Lines } from "@/components/motion/Lines";
import { Page } from "@/components/motion/Page";
import { site } from "@/content/site";
import { pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description: "The Islington Research Community is based at Islington College, Kamalpokhari, Kathmandu, Nepal.",
  path: "/contact",
});

export default function ContactPage() {
  const reachable = site.email || site.phone || site.socials.length > 0;

  return (
    <Page>
      <section className="contact">
        <div className="wrap contact__body">
          <h1 className="label quiet fade">Contact</h1>
          <Lines as="p" mode="load" delay={120} className="display contact__address" lines={site.address.lines} />

          {/* The line runs between the address and the details, and stops to mark the place. */}
          <div className="contact__rule">
            <div className="contact__art">
              <LineFigure
                id="cp"
                figure={place}
                mode="load"
                duration={2}
                delay={0.2}
                style={{ "--point-delay": "1.5s" } as React.CSSProperties}
              />
            </div>
          </div>

          <dl className="contact__facts enter" style={{ "--delay": "520ms" } as React.CSSProperties}>
            <div>
              <dt className="label quiet">Community</dt>
              <dd>{site.name} (IRC)</dd>
            </div>
            <div>
              <dt className="label quiet">Affiliation</dt>
              <dd>
                {site.department}, {site.institution}
              </dd>
            </div>
            {site.email && (
              <div>
                <dt className="label quiet">Email</dt>
                <dd>
                  <a className="thread" href={`mailto:${site.email}`}>
                    {site.email}
                  </a>
                </dd>
              </div>
            )}
            {site.phone && (
              <div>
                <dt className="label quiet">Telephone</dt>
                <dd>{site.phone}</dd>
              </div>
            )}
            {site.socials.length > 0 && (
              <div>
                <dt className="label quiet">Elsewhere</dt>
                {site.socials.map((s) => (
                  <dd key={s.href}>
                    <a className="thread" href={s.href} rel="me noopener">
                      {s.label}
                    </a>
                  </dd>
                ))}
              </div>
            )}
            {!reachable && (
              <div>
                <dt className="label quiet">Email and social media</dt>
                <dd>
                  Official addresses will be listed here once they are confirmed. IRC’s registered office is at Islington
                  College.
                </dd>
              </div>
            )}
          </dl>
        </div>
      </section>
    </Page>
  );
}
