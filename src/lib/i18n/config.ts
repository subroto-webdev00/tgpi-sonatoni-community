export const locales = ["bn", "en"] as const;
export type Locale = (typeof locales)[number];

/** Bengali is the default language of the site. */
export const defaultLocale: Locale = "bn";
