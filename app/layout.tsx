import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { isProductionSite, siteConfig } from "@/lib/config";
import { defaultLocale, ogLocale } from "@/lib/i18n";

const description =
  "Numera connects inventory, sales, deliveries, invoices, payments and purchasing in one business management platform, built around the daily work of product-based businesses.";

export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: "Numera — Your entire business. In sync.",
    template: "%s — Numera",
  },
  description,
  applicationName: "Numera",
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    siteName: "Numera",
    locale: ogLocale[defaultLocale],
    url: "/",
    title: "Numera — Your entire business. In sync.",
    description,
  },
  twitter: {
    card: "summary_large_image",
    title: "Numera — Your entire business. In sync.",
    description,
  },
  robots: isProductionSite ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f8f6f1",
  width: "device-width",
  initialScale: 1,
};

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      name: "Numera",
      url: siteConfig.siteUrl,
      logo: `${siteConfig.siteUrl}/brand/numera-mark.png`,
      email: siteConfig.contactEmail,
    },
    {
      "@type": "SoftwareApplication",
      name: "Numera",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: siteConfig.siteUrl,
      description,
    },
  ],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  const { provider, domain } = siteConfig.analytics;
  return (
    <html lang={defaultLocale}>
      <body>
        <a href="#main" className="skip-link">
          Skip to content
        </a>
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
        {provider === "plausible" && (
          <Script defer data-domain={domain} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
