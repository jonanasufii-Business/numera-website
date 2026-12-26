import { liveDemoPath, siteConfig } from "./config";
import { t } from "./i18n";

export const mainNav = [
  { href: "/platform", label: t.nav.platform },
  { href: "/features", label: t.nav.features },
  { href: "/#how-it-works", label: t.nav.howItWorks },
  { href: "/about", label: t.nav.about },
  { href: "/contact", label: t.nav.contact },
] as const;

export const footerNav = [
  {
    title: t.footer.product,
    links: [
      { href: "/platform", label: t.nav.platform },
      { href: "/features", label: t.nav.features },
      { href: "/why-numera", label: t.footer.whyNumera },
      { href: "/solutions", label: t.footer.solutions },
      { href: "/#smart-ordering", label: t.footer.smartOrdering },
    ],
  },
  {
    title: t.footer.more,
    links: [
      { href: "/about", label: t.nav.about },
      { href: "/contact", label: t.nav.contact },
      { href: siteConfig.instagramUrl, label: t.footer.instagram, external: true },
    ],
  },
  {
    title: t.footer.getStarted,
    links: [
      { href: liveDemoPath, label: t.cta.liveDemo, external: true },
      { href: "/walkthrough", label: t.cta.bookWalkthrough },
      { href: "/apply", label: t.cta.apply },
    ],
  },
  {
    title: t.footer.legal,
    links: [
      { href: "/privacy", label: t.footer.privacy },
      { href: "/terms", label: t.footer.terms },
    ],
  },
] as const;

/** Pages listed in the sitemap. Change `updated` when the page's content changes, not on every deploy. */
export const sitemapPages: Array<{ path: string; updated: string; languages?: "home" | "walkthrough" }> = [
  { path: "", updated: "2026-12-25", languages: "home" },
  { path: "/sq", updated: "2026-12-25", languages: "home" },
  { path: "/mk", updated: "2026-12-25", languages: "home" },
  { path: "/why-numera", updated: "2026-12-25" },
  { path: "/platform", updated: "2026-12-25" },
  { path: "/features", updated: "2026-12-25" },
  { path: "/solutions", updated: "2026-12-25" },
  { path: "/solutions/construction-materials", updated: "2026-12-25" },
  { path: "/about", updated: "2026-12-25" },
  { path: "/walkthrough", updated: "2026-12-26", languages: "walkthrough" },
  { path: "/sq/walkthrough", updated: "2026-12-26", languages: "walkthrough" },
  { path: "/mk/walkthrough", updated: "2026-12-26", languages: "walkthrough" },
  { path: "/apply", updated: "2026-12-25" },
  { path: "/contact", updated: "2026-12-25" },
];
