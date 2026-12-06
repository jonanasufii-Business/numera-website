import type { Metadata } from "next";
import { LegalPage } from "@/components/ui/LegalPage";

export const metadata: Metadata = {
  title: "Privacy policy (draft)",
  description: "Draft privacy policy for the Numera website. Requires legal approval.",
  alternates: { canonical: "/privacy" },
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
  return (
    <LegalPage title="Privacy policy">
      <p>The headings below outline what the final policy is expected to cover. Wording to be provided by legal counsel.</p>
      <h2>Who we are</h2>
      <p>[Legal entity name, registered address, company number and contact details for privacy questions.]</p>
      <h2>What this website collects</h2>
      <p>
        [Information submitted through the demo request, application and contact forms: name, business email, phone number,
        company details, country, industry, company size, current systems, areas of interest, optional company logo and any
        message.]
      </p>
      <h2>Why we use it</h2>
      <p>[To respond to requests, review applications and arrange demonstrations. Legal basis to be confirmed.]</p>
      <h2>Analytics and cookies</h2>
      <p>[Describe any analytics tool in use. The site is prepared for cookieless analytics; confirm before launch.]</p>
      <h2>Where data is stored and for how long</h2>
      <p>[Processors, hosting location, retention periods.]</p>
      <h2>Your rights</h2>
      <p>[Access, correction, deletion, objection and how to exercise them under applicable law.]</p>
      <h2>Changes to this policy</h2>
      <p>[How updates are communicated, and the date of the latest version.]</p>
    </LegalPage>
  );
}
