import { liveDemoPath, loginUrl } from "./config";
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
      { href: "/solutions", label: t.footer.solutions },
      { href: "/#smart-ordering", label: t.footer.smartOrdering },
    ],
  },
  {
    title: t.footer.company,
    links: [
      { href: "/about", label: t.nav.about },
      { href: "/contact", label: t.nav.contact },
    ],
  },
  {
    title: t.footer.getStarted,
    links: [
      { href: liveDemoPath, label: t.cta.liveDemo, external: true },
      { href: "/walkthrough", label: t.cta.bookWalkthrough },
      { href: "/apply", label: t.cta.apply },
      { href: loginUrl, label: t.nav.login, external: true },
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

/** Pages listed in the sitemap. */
export const sitemapPages = [
  { path: "", priority: 1 },
  { path: "/platform", priority: 0.9 },
  { path: "/features", priority: 0.9 },
  { path: "/solutions", priority: 0.8 },
  { path: "/about", priority: 0.7 },
  { path: "/walkthrough", priority: 0.8 },
  { path: "/apply", priority: 0.8 },
  { path: "/contact", priority: 0.6 },
];
