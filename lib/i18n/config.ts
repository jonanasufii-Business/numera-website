/**
 * Internationalisation readiness.
 * The site ships in English. Albanian and Macedonian are prepared as locales:
 * shared UI strings live in ./dictionaries. To launch a language, add its
 * dictionary, move page copy into it, and introduce an app/[locale] segment.
 */
export const locales = ["en", "sq", "mk"] as const;
export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "en";

/** Locales that are actually published on the site today. */
export const publishedLocales: Locale[] = ["en"];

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
