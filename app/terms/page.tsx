import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Terms of use (draft)",
  description: "Draft terms of use for the Numera website. Requires legal approval.",
  alternates: { canonical: "/terms" },
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <LegalPage title="Terms of use">
      <p>The headings below outline what the final terms are expected to cover. Wording to be provided by legal counsel.</p>
      <h2>About these terms</h2>
      <p>[Scope: use of the numera-business.com marketing website. The Numera application is covered by separate customer terms.]</p>
      <h2>Website content</h2>
      <p>
        [Product previews on this website use illustrative data and are provided for information only. Features and
        availability may change.]
      </p>
      <h2>Applications and demo requests</h2>
      <p>[Submitting an application does not create an account or a contract. Access is granted after review.]</p>
      <h2>Intellectual property</h2>
      <p>[Ownership of the Numera name, logo and website content.]</p>
      <h2>Liability</h2>
      <p>[Limitations of liability for use of the website.]</p>
      <h2>Governing law</h2>
      <p>[Applicable law and jurisdiction.]</p>
    </LegalPage>
  );
}
