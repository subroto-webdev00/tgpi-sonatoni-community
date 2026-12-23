import type { Dictionary } from "@/lib/i18n";

export interface NavItem {
  /** id of the homepage section this link scrolls to */
  id: string;
  href: string;
  /** Key inside `dictionary.nav` */
  labelKey: keyof Dictionary["nav"];
}

export const navItems: NavItem[] = [
  { id: "home", href: "/", labelKey: "home" },
  { id: "about", href: "/#about", labelKey: "about" },
  // Committee section is commented out for now.
  // { id: "committee", href: "/#committee", labelKey: "committee" },
  { id: "saraswati-puja", href: "/#saraswati-puja", labelKey: "saraswatiPuja" },
  { id: "donation", href: "/#donation", labelKey: "donation" },
  { id: "student-support", href: "/#student-support", labelKey: "studentSupport" },
];

/** Every homepage section id, in page order (used for scroll-spy). */
export const homeSectionIds = [
  "home",
  "about",
  // "committee",
  "saraswati-puja",
  "activities",
  "donation",
  "join",
  "student-support",
  "comments",
];

/** Target of the "Join Community" button: the Join section on the homepage. */
export const joinHref = "/#join";
