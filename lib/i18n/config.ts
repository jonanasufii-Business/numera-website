/**
 * Internationalisation readiness.
 * The site is in English, with one landing page each in Albanian and Macedonian
 * (content/landing.ts). Shared UI strings live in ./dictionaries. To translate
 * the whole site, add the dictionaries, move page copy into them, and introduce
 * an app/[locale] segment.
 */
export const locales = ["en", "sq", "mk"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Locales with a published homepage. Albanian and Macedonian have a landing page (/sq, /mk); the other pages are English. */
export const publishedLocales: Locale[] = ["en", "sq", "mk"];

export const localeNames: Record<Locale, string> = {
  en: "English",
  sq: "Shqip",
  mk: "Македонски",
};

/** Open Graph locale codes. */
export const ogLocale: Record<Locale, string> = {
  en: "en_US",
  sq: "sq_AL",
  mk: "mk_MK",
};
