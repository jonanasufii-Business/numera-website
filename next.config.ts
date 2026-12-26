import type { NextConfig } from "next";
import { siteConfig } from "./lib/config";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "X-Frame-Options", value: "DENY" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), interest-cohort=()" },
];

const nextConfig: NextConfig = {
  reactStrictMode: true,
  poweredByHeader: false,
  images: { formats: ["image/avif", "image/webp"] },
  async redirects() {
    // Temporary on purpose: browsers cache permanent redirects, and the demo address may change.
    const demo = (source: string, lang: "en" | "al" | "mk") => ({ source, destination: `${siteConfig.demoUrl}/?lang=${lang}`, permanent: false });
    const browserLanguage = (value: string) => ({ has: [{ type: "header" as const, key: "accept-language", value }] });
    return [
      demo("/sq/demo", "al"),
      demo("/mk/demo", "mk"),
      // Plain /demo follows the visitor's first browser language; everyone else gets English.
      { ...demo("/demo", "al"), ...browserLanguage("sq.*") },
      { ...demo("/demo", "mk"), ...browserLanguage("mk.*") },
      demo("/demo", "en"),
    ];
  },
  async headers() {
    return [{ source: "/:path*", headers: securityHeaders }];
  },
};

export default nextConfig;
