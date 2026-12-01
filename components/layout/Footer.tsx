import Image from "next/image";
import Link from "next/link";
import { footerNav } from "@/content/navigation";
import { site } from "@/content/site";

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="grid-12 site-footer__top">
          <div className="site-footer__brand">
            <Link href="/" aria-label="Islington Research Community, home">
              <Image src="/brand/irc-logo.webp" width={800} height={346} alt="" loading="lazy" />
            </Link>
          </div>
          <p className="lede site-footer__about">
            A student-led, alumni-inclusive community of researchers, scholars, and innovators at Islington
            College.
          </p>
        </div>

        <div className="grid-12 site-footer__body">
          <address className="site-footer__place small">
            {site.address.lines.map((line) => (
              <span key={line}>{line}</span>
            ))}
            {site.email && (
              <a className="grow" href={`mailto:${site.email}`}>
                {site.email}
              </a>
            )}
            {site.phone && (
              <a className="grow" href={`tel:${site.phone.replace(/\s/g, "")}`}>
                {site.phone}
              </a>
            )}
            {site.socials.map((s) => (
              <a key={s.href} className="grow" href={s.href} rel="me noopener">
                {s.label}
              </a>
            ))}
          </address>

          <nav aria-label="Footer" className="site-footer__nav">
            {footerNav.map((group) => (
              <div key={group.heading}>
                <h2 className="label">{group.heading}</h2>
                <ul className="small">
                  {group.links.map((link) => (
                    <li key={link.href}>
                      <Link href={link.href}>
                        <span className="grow">{link.label}</span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </nav>
        </div>

        <div className="site-footer__end small quiet">
          <p>Governed under the auspices of the {site.department}, {site.institution}.</p>
          <p>
            © {new Date().getFullYear()} {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
