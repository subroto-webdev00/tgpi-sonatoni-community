import type { Locale } from "./config";

const bn = {
  nav: {
    home: "হোম",
    about: "আমাদের সম্পর্কে",
    saraswatiPuja: "সরস্বতী পূজা",
    studentSupport: "শিক্ষার্থী সহায়তা",
    committee: "কমিটি",
    donation: "অনুদান",
    joinCommunity: "কমিউনিটিতে যোগ দিন",
    openMenu: "মেনু খুলুন",
    closeMenu: "মেনু বন্ধ করুন",
    mainNavigation: "প্রধান নেভিগেশন",
    skipToContent: "মূল কনটেন্টে যান",
    switchLanguage: "ভাষা পরিবর্তন করুন",
  },
  footer: {
    about:
      "ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউটের সনাতনী শিক্ষার্থীদের ঐক্য, সহযোগিতা ও সাংস্কৃতিক চর্চার প্ল্যাটফর্ম।",
    quickLinks: "দ্রুত লিংক",
    socialLinks: "সোশ্যাল মিডিয়া",
    contact: "যোগাযোগ",
    developedBy: "ডেভেলপ করেছেন",
    rights: "সর্বস্বত্ব সংরক্ষিত।",
    adminPanel: "অ্যাডমিন প্যানেল",
  },
  common: {
    comingSoon: "এই পৃষ্ঠাটি শীঘ্রই আসছে।",
  },
};

type Dictionary = { [K in keyof typeof bn]: { [P in keyof (typeof bn)[K]]: string } };

const en: Dictionary = {
  nav: {
    home: "Home",
    about: "About",
    saraswatiPuja: "Saraswati Puja",
    studentSupport: "Student Support",
    committee: "Committee",
    donation: "Donation",
    joinCommunity: "Join Community",
    openMenu: "Open menu",
    closeMenu: "Close menu",
    mainNavigation: "Main navigation",
    skipToContent: "Skip to main content",
    switchLanguage: "Switch language",
  },
  footer: {
    about:
      "A platform for unity, mutual support and cultural practice among the Sanatani students of Thakurgaon Government Polytechnic Institute.",
    quickLinks: "Quick Links",
    socialLinks: "Follow Us",
    contact: "Contact",
    developedBy: "Developed by",
    rights: "All rights reserved.",
    adminPanel: "Admin Panel",
  },
  common: {
    comingSoon: "This page is coming soon.",
  },
};

export const dictionaries: Record<Locale, Dictionary> = { bn, en };
export type { Dictionary };
