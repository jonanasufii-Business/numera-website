import "@fontsource-variable/inter";
import "@fontsource-variable/manrope";
import "./globals.css";

import type { Metadata, Viewport } from "next";
import Script from "next/script";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { SiteHeader } from "@/components/layout/SiteHeader";
import { JsonLd } from "@/components/ui/JsonLd";
import { isProductionSite, siteConfig } from "@/lib/config";
import { defaultLocale, publishedLocales } from "@/lib/i18n";

const title = "Inventory, sales and invoicing software | Numera";
const description =
  "Business management software for companies with real stock. Numera connects inventory, sales, deliveries, invoices, payments and purchasing in one place.";

/** Defaults. Every page sets its own through pageMetadata, so no canonical here: a missing page must not point to the homepage. */
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: { default: title, template: "%s | Numera" },
  description,
  applicationName: "Numera",
  robots: isProductionSite ? { index: true, follow: true } : { index: false, follow: false },
};

export const viewport: Viewport = {
  themeColor: "#f8f6f1",
  width: "device-width",
  initialScale: 1,
};

const brandId = `${siteConfig.siteUrl}/#brand`;

// Numera is a software product, not a registered company, so it is described as a brand and not as an Organization.

const jsonLd = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Brand",
      "@id": brandId,
      name: "Numera",
      alternateName: "Numera Business",
      url: siteConfig.siteUrl,
      logo: `${siteConfig.siteUrl}/brand/numera-mark.png`,
      sameAs: [siteConfig.instagramUrl],
    },
    {
      "@type": "WebSite",
      "@id": `${siteConfig.siteUrl}/#website`,
      name: "Numera",
      alternateName: ["Numera Business", "numera-business.com"],
      url: `${siteConfig.siteUrl}/`,
      inLanguage: publishedLocales,
      about: { "@id": brandId },
    },
    {
      "@type": "SoftwareApplication",
      name: "Numera",
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      url: siteConfig.siteUrl,
      description,
      inLanguage: ["en", "sq", "mk"],
      brand: { "@id": brandId },
      sameAs: [siteConfig.instagramUrl],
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
        <JsonLd data={jsonLd} />
        {provider === "plausible" && (
          <Script defer data-domain={domain} src="https://plausible.io/js/script.js" strategy="afterInteractive" />
        )}
      </body>
    </html>
  );
}
