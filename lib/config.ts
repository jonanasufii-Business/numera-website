/**
 * Environment-based configuration.
 * Only NEXT_PUBLIC_* values may be read from client components.
 * Server-only values live in lib/submissions/server.ts.
 */

function trimSlash(url: string) {
  return url.replace(/\/+$/, "");
}

export const siteConfig = {
  name: "Numera",
  siteUrl: trimSlash(process.env.NEXT_PUBLIC_SITE_URL || "https://numera-business.com"),
  appUrl: trimSlash(process.env.NEXT_PUBLIC_APP_URL || "https://app.numera-business.com"),
  /** Public live demo. /demo redirects here (see next.config.ts). */
  demoUrl: trimSlash(process.env.NEXT_PUBLIC_DEMO_URL || "https://demo.numera-business.com"),
  siteEnv: process.env.NEXT_PUBLIC_SITE_ENV || "development",
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || "hello@numera-business.com",
  analytics: {
    provider: process.env.NEXT_PUBLIC_ANALYTICS_PROVIDER || "",
    domain: process.env.NEXT_PUBLIC_ANALYTICS_DOMAIN || "numera-business.com",
  },
  /**
   * Keep false until it is confirmed that the deployed Smart Ordering
   * recommendations use an AI / forecasting model.
   */
  smartOrderingIsAI: process.env.NEXT_PUBLIC_SMART_ORDERING_IS_AI === "true",
} as const;

export const isProductionSite = siteConfig.siteEnv === "production";

/** "Log in" goes straight to the existing application. */
export const loginUrl = siteConfig.appUrl;

/**
 * Entry to the live demo. A redirect to another site, so link to it with a
 * plain <a>: next/link would try to prefetch it.
 */
export const liveDemoPath = "/demo";
