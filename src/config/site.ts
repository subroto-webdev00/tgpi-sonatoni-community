export type Localized = { bn: string; en: string };

export const siteConfig = {
  name: {
    bn: "টিজিপিআই সনাতনী কমিউনিটি",
    en: "TGPI Sanatani Community",
  } satisfies Localized,
  institute: {
    bn: "ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউট",
    en: "Thakurgaon Government Polytechnic Institute",
  } satisfies Localized,
  description: {
    bn: "টিজিপিআই সনাতনী কমিউনিটির অফিসিয়াল ওয়েবসাইট",
    en: "Official website of the TGPI Sanatani Community",
  } satisfies Localized,

  /** Fixed on purpose: a runtime `new Date()` is not allowed in prerendered components. */
  copyrightYear: 2026,

  // TODO: replace the placeholder contact details below with real ones.
  contact: {
    address: {
      bn: "ঠাকুরগাঁও সরকারি পলিটেকনিক ইনস্টিটিউট, ঠাকুরগাঁও, বাংলাদেশ",
      en: "Thakurgaon Government Polytechnic Institute, Thakurgaon, Bangladesh",
    } satisfies Localized,
    email: "student0cse11@gmail.com",
    phone: "01902205965",
    /** WhatsApp number shown in the footer. Digits only, with country code. */
    whatsapp: "8801762411698",
    whatsappDisplay: "01762411698",
  },

  // TODO: replace with the community's real Facebook group and Messenger group invite links.
  links: {
    facebookGroup: "https://www.facebook.com/groups/1177658088347727/",
    messengerGroup: "https://m.me/j/AbYXsGUH0rj2bbiS/",
    whatsappJoin: "https://wa.me/8801762411698",
    whatsappGroup: "https://chat.whatsapp.com/I3ADVGnhqNY3PthvtD4j0v?s=cl&p=a&iam=2",
    volunteerMessengerGroup: "https://m.me/j/AbY08RYwqUJjNml9/",
  },

  // TODO: replace with the community's real social pages.
  socials: [
    { key: "facebook", label: "Facebook", href: "https://www.facebook.com/groups/1177658088347727/" },
    { key: "messenger", label: "Messenger", href: "https://m.me/j/AbYXsGUH0rj2bbiS/" },
    { key: "whatsapp", label: "WhatsApp", href: "https://chat.whatsapp.com/I3ADVGnhqNY3PthvtD4j0v?s=cl&p=a&iam=2" },
  ],

  // TODO: replace with the real developer name and link.
  developer: {
    name: "সুব্রত রায়",
    href: "/#developer",
  },
} as const;
