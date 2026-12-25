import Link from "next/link";
import { ContactForm } from "@/components/forms/ContactForm";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "@/components/ui/pages.module.css";
import { liveDemoPath, siteConfig } from "@/lib/config";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Contact",
  description:
    "Questions about Numera, the business management software for companies with real stock? Send us a message and a person will reply.",
  path: "/contact",
});

export default function ContactPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Contact", path: "/contact" }])} />
      <PageHeader title="Talk to us." lead="Questions about Numera, partnerships or press: send a message and a person will reply." />
      <section className="section">
        <div className={`container ${styles.split}`}>
          <div className={`${styles.aside} ${styles.stickyAside}`}>
            <h2 className="heading-3">Email</h2>
            <p>
              <a href={`mailto:${siteConfig.contactEmail}`}>{siteConfig.contactEmail}</a>
            </p>
            <h2 className="heading-3">Looking for something else?</h2>
            <ul className={styles.list}>
              <li>
                <a href={liveDemoPath}>Try the live demo</a>, no sign-up needed.
              </li>
              <li>
                <Link href="/walkthrough">Book a walkthrough</Link> with our team.
              </li>
              <li>
                <Link href="/apply">Apply for access</Link> for your company.
              </li>
            </ul>
          </div>
          <div className={styles.formCard}>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
