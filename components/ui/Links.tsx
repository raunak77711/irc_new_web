import Link from "next/link";
import type { ComponentProps, ReactNode } from "react";

interface Props {
  href: string;
  children: ReactNode;
  className?: string;
  transitionTypes?: ComponentProps<typeof Link>["transitionTypes"];
}

const external = (href: string) => /^https?:/.test(href);

/** A text link, underlined by the line. */
export function Thread({ href, children, className = "" }: Props) {
  const cls = `thread ${className}`;
  return external(href) ? (
    <a href={href} className={cls} rel="noopener">
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}

/** The one solid button. */
export function Action({ href, children, className = "", light }: Props & { light?: boolean }) {
  const cls = `action ${light ? "action--light" : ""} ${className}`;
  return external(href) ? (
    <a href={href} className={cls} rel="noopener">
      {children}
    </a>
  ) : (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
