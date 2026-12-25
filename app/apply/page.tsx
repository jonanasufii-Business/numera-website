import Link from "next/link";
import { ApplicationForm } from "@/components/forms/ApplicationForm";
import { PageHeader } from "@/components/ui/PageHeader";
import { liveDemoPath } from "@/lib/config";
import styles from "@/components/ui/pages.module.css";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Apply for access",
  description:
    "Apply for Numera for your company. It takes about four minutes, and our team reviews every application before access is activated.",
  path: "/apply",
});

export default function ApplyPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Apply for access", path: "/apply" }])} />
      <PageHeader
        title="Apply for access."
        lead="Tell us about your company. It takes about four minutes, and every application is reviewed by our team before access is activated."
      />
      <section className="section">
        <div className={`container ${styles.split}`}>
          <div className={`${styles.aside} ${styles.stickyAside}`}>
            <h2 className="heading-3">After you apply</h2>
            <ul className={styles.list}>
              <li>We review your application and may ask a few questions.</li>
              <li>We walk you through Numera with your kind of products.</li>
              <li>Once approved, your company is activated and your team can sign in.</li>
            </ul>
            <p>
              Just want to look first? <a href={liveDemoPath}>Try the live demo</a> or{" "}
              <Link href="/walkthrough">book a walkthrough</Link>.
            </p>
          </div>
          <div className={styles.formCard}>
            <ApplicationForm />
          </div>
        </div>
      </section>
    </>
  );
}
