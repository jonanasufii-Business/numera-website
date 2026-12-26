import type { Metadata } from "next";
import { isProductionSite, siteConfig } from "./config";
import { defaultLocale, ogLocale, type Locale } from "./i18n/config";

/** The homepage in each published language. Used for hreflang, the sitemap and the language links. */
export const localeHome: Record<Locale, string> = { en: "/", sq: "/sq", mk: "/mk" };

/** hreflang set shared by the three homepages. Each page must list all of them, itself included. */
export const homeLanguages: Record<string, string> = { ...localeHome, "x-default": "/" };

/** The booking page in each language. */
export const localeWalkthrough: Record<Locale, string> = { en: "/walkthrough", sq: "/sq/walkthrough", mk: "/mk/walkthrough" };

export const walkthroughLanguages: Record<string, string> = { ...localeWalkthrough, "x-default": "/walkthrough" };

type PageSeo = {
  /** Without the brand; " | Numera" is appended. */
  title: string;
  description: string;
  path: string;
  locale?: Locale;
  languages?: Record<string, string>;
};

/** Title, description, canonical and matching social tags for one page. */
export function pageMetadata({ title, description, path, locale = defaultLocale, languages }: PageSeo): Metadata {
  const fullTitle = `${title} | Numera`;
  const images = [{ url: "/opengraph-image", width: 1200, height: 630, alt: "Numera" }];
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path, languages },
    openGraph: { type: "website", siteName: "Numera", locale: ogLocale[locale], url: path, title: fullTitle, description, images },
    twitter: { card: "summary_large_image", title: fullTitle, description, images },
    robots: isProductionSite ? { index: true, follow: true } : { index: false, follow: false },
  };
}

/** schema.org breadcrumb trail, starting at the homepage. */
export function breadcrumbs(items: Array<{ name: string; path: string }>) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [{ name: "Numera", path: "" }, ...items].map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.path}`,
    })),
  };
}
