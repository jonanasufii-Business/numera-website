"use client";

import { siteConfig } from "./config";

/**
 * Privacy-conscious analytics hook.
 * Does nothing unless NEXT_PUBLIC_ANALYTICS_PROVIDER is set. Designed for
 * cookieless tools (e.g. Plausible). Never send form contents or personal data.
 */
type Props = Record<string, string | number | boolean>;

declare global {
  interface Window {
    plausible?: (event: string, options?: { props?: Props }) => void;
  }
}

export function track(event: string, props?: Props) {
  if (typeof window === "undefined" || !siteConfig.analytics.provider) return;
  try {
    if (siteConfig.analytics.provider === "plausible") {
      window.plausible?.(event, props ? { props } : undefined);
    }
  } catch {
    /* analytics must never break the page */
  }
}
