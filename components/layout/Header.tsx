"use client";

import { ChevronDown } from "lucide-react";
import { AnimatePresence } from "motion/react";
import * as m from "motion/react-m";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState, type PointerEvent, type ReactNode } from "react";
import { joinLink, menuPrimary, menuSecondary, primaryNav, type NavLink } from "@/content/navigation";
import { useHeaderState } from "@/hooks/use-header-state";
import { useScrollLock } from "@/hooks/use-scroll-lock";

const EASE = [0.22, 1, 0.36, 1] as const;

const within = (pathname: string, href: string) => pathname === href || pathname.startsWith(`${href}/`);
const isActive = (pathname: string, link: NavLink) =>
  within(pathname, link.href) || Boolean(link.children?.some((c) => within(pathname, c.href)));

export function Header({ menuArt }: { menuArt: ReactNode }) {
  const pathname = usePathname();
  const { scrolled, hidden } = useHeaderState();
  const [menuOpen, setMenuOpen] = useState(false);
  const [openItem, setOpenItem] = useState<string | null>(null);
  const toggleRef = useRef<HTMLButtonElement>(null);

  // Close everything when the route changes.
  const [lastPath, setLastPath] = useState(pathname);
  if (lastPath !== pathname) {
    setLastPath(pathname);
    setMenuOpen(false);
    setOpenItem(null);
  }

  useScrollLock(menuOpen);

  useEffect(() => {
    if (!menuOpen && !openItem) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key !== "Escape") return;
      if (menuOpen) {
        setMenuOpen(false);
        toggleRef.current?.focus();
      }
      setOpenItem(null);
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    const onResize = () => desktop.matches && setMenuOpen(false);
    window.addEventListener("keydown", onKey);
    desktop.addEventListener("change", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      desktop.removeEventListener("change", onResize);
    };
  }, [menuOpen, openItem]);

  return (
    <m.header
      layoutRoot
      className="site-header"
      data-scrolled={scrolled || undefined}
      data-hidden={(hidden && !menuOpen && !openItem) || undefined}
      data-menu={menuOpen || undefined}
      style={{ viewTransitionName: "site-header" }}
    >
      <div className="site-header__bar wrap">
        <Link href="/" className="site-logo" aria-label="Islington Research Community, home">
          <Image
            src="/brand/irc-logo-small.webp"
            width={300}
            height={130}
            alt=""
            className="site-logo__dark"
            priority
          />
          <Image
            src="/brand/irc-logo-white-small.webp"
            width={300}
            height={130}
            alt=""
            className="site-logo__white"
            loading="lazy"
          />
        </Link>

        <nav aria-label="Main" className="site-nav">
          <ul>
            {primaryNav.map((link) => (
              <NavItem
                key={link.href}
                link={link}
                pathname={pathname}
                open={openItem === link.label}
                onOpen={(value) =>
                  setOpenItem((current) => (value ? link.label : current === link.label ? null : current))
                }
              />
            ))}
          </ul>
          <Link
            href={joinLink.href}
            className="site-join"
            aria-current={pathname === joinLink.href ? "page" : undefined}
          >
            {joinLink.label}
          </Link>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="site-toggle"
          aria-expanded={menuOpen}
          aria-controls="site-menu"
          onClick={() => setMenuOpen((v) => !v)}
        >
          <span className="site-toggle__word">{menuOpen ? "Close" : "Menu"}</span>
          <svg viewBox="0 0 28 12" width="28" height="12" aria-hidden="true">
            <path className="a" d="M1 2H27" />
            <path className="b" d="M1 10H27" />
          </svg>
        </button>
      </div>

      <AnimatePresence>
        {menuOpen && (
          <m.div
            id="site-menu"
            className="menu on-dark"
            data-lenis-prevent
            initial={{ clipPath: "inset(0% 0% 100% 0%)" }}
            animate={{ clipPath: "inset(0% 0% 0% 0%)" }}
            exit={{ clipPath: "inset(0% 0% 100% 0%)", transition: { duration: 0.4, ease: EASE, delay: 0.08 } }}
            transition={{ duration: 0.6, ease: EASE }}
          >
            <div className="menu__art" aria-hidden="true">
              {menuArt}
            </div>
            <nav aria-label="Main" className="menu__nav wrap">
              <ul className="menu__primary">
                {menuPrimary.map((link, i) => (
                  <li key={link.href}>
                    <m.div
                      initial={{ y: "105%" }}
                      animate={{ y: "0%", transition: { duration: 0.7, ease: EASE, delay: 0.16 + i * 0.055 } }}
                      exit={{ y: "-60%", opacity: 0, transition: { duration: 0.22, ease: "easeIn" } }}
                    >
                      <Link
                        href={link.href}
                        aria-current={isActive(pathname, link) ? "page" : undefined}
                        onClick={() => setMenuOpen(false)}
                      >
                        {link.label}
                      </Link>
                    </m.div>
                  </li>
                ))}
              </ul>
              <m.ul
                className="menu__secondary"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1, transition: { duration: 0.6, delay: 0.55 } }}
                exit={{ opacity: 0, transition: { duration: 0.15 } }}
              >
                {menuSecondary.map((link) => (
                  <li key={link.href}>
                    <Link
                      href={link.href}
                      aria-current={within(pathname, link.href) ? "page" : undefined}
                      onClick={() => setMenuOpen(false)}
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </m.ul>
            </nav>
          </m.div>
        )}
      </AnimatePresence>
    </m.header>
  );
}

interface NavItemProps {
  link: NavLink;
  pathname: string;
  open: boolean;
  onOpen: (open: boolean) => void;
}

function NavItem({ link, pathname, open, onOpen }: NavItemProps) {
  const active = isActive(pathname, link);
  const id = `nav-${link.href.slice(1)}`;
  const closing = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const enter = (e: PointerEvent<HTMLLIElement>) => {
    if (!link.children || e.pointerType !== "mouse") return;
    clearTimeout(closing.current);
    onOpen(true);
  };
  const leave = (e: PointerEvent<HTMLLIElement>) => {
    if (!link.children || e.pointerType !== "mouse") return;
    closing.current = setTimeout(() => onOpen(false), 140);
  };

  return (
    <li
      className="nav-item"
      data-open={open || undefined}
      onPointerEnter={enter}
      onPointerLeave={leave}
      onBlur={(e) => {
        if (open && !e.currentTarget.contains(e.relatedTarget)) onOpen(false);
      }}
    >
      {active && <m.span layoutId="nav-point" className="nav-point" aria-hidden="true" />}
      <Link href={link.href} aria-current={pathname === link.href ? "page" : undefined}>
        <span className="grow">{link.label}</span>
      </Link>
      {link.children && (
        <>
          <button
            type="button"
            aria-expanded={open}
            aria-controls={id}
            aria-label={`${link.label}: more pages`}
            onClick={() => onOpen(!open)}
          >
            <ChevronDown size={15} strokeWidth={1.75} aria-hidden="true" />
          </button>
          <div className="drop" id={id}>
            <ul>
              {link.children.map((child) => (
                <li key={child.href}>
                  <Link
                    href={child.href}
                    aria-current={pathname === child.href ? "page" : undefined}
                    onClick={() => onOpen(false)}
                  >
                    <span className="grow">{child.label}</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </>
      )}
    </li>
  );
}
