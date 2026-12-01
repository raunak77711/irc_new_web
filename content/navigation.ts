import { site } from "@/content/site";

export interface NavLink {
  label: string;
  href: string;
  children?: NavLink[];
}

export const primaryNav: NavLink[] = [
  {
    label: "About",
    href: "/about",
    children: [
      { label: "About IRC", href: "/about" },
      { label: "Community and leadership", href: "/community" },
      { label: "Membership", href: "/join" },
      { label: "Governance", href: "/governance" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    label: "Our Wings",
    href: "/wings",
    children: [
      { label: "Both wings", href: "/wings" },
      { label: "Research and Innovation", href: "/wings/research-innovation" },
      { label: "Research Engagement", href: "/wings/research-engagement" },
    ],
  },
  { label: "Research", href: "/research" },
  { label: "Events", href: "/events" },
  { label: "Magazine", href: "/magazine" },
];

/**
 * Where every "Join IRC" and "Become a member" goes: straight to the
 * application form, or to the membership page while there is no form.
 */
export const joinHref = site.applicationUrl ?? "/join";
export const joinLink: NavLink = { label: "Join IRC", href: joinHref };

/** Large links in the full-screen mobile menu. */
export const menuPrimary: NavLink[] = [
  { label: "About", href: "/about" },
  { label: "Our Wings", href: "/wings" },
  { label: "Research", href: "/research" },
  { label: "Events", href: "/events" },
  { label: "Magazine", href: "/magazine" },
  joinLink,
];

export const menuSecondary: NavLink[] = [
  { label: "Community", href: "/community" },
  { label: "Membership", href: "/join" },
  { label: "Opportunities", href: "/opportunities" },
  { label: "Governance", href: "/governance" },
  { label: "Contact", href: "/contact" },
];

export const footerNav: { heading: string; links: NavLink[] }[] = [
  {
    heading: "IRC",
    links: [
      { label: "About", href: "/about" },
      { label: "Our Wings", href: "/wings" },
      { label: "Contact", href: "/contact" },
    ],
  },
  {
    heading: "Research",
    links: [
      { label: "Research and publications", href: "/research" },
      { label: "IRC Magazine", href: "/magazine" },
      { label: "Opportunities", href: "/opportunities" },
    ],
  },
  {
    heading: "Community",
    links: [
      { label: "Community and leadership", href: "/community" },
      { label: "Events and competitions", href: "/events" },
      { label: "Membership", href: "/join" },
      joinLink,
    ],
  },
  {
    heading: "Governance",
    links: [
      { label: "How IRC is governed", href: "/governance" },
      { label: "Code of conduct", href: "/governance#conduct" },
      { label: "Articles of Association", href: "/governance#articles" },
    ],
  },
];
