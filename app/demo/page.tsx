import type { Metadata } from "next";
import Link from "next/link";
import { DemoRequestForm } from "@/components/forms/DemoRequestForm";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "@/components/ui/pages.module.css";

export const metadata: Metadata = {
  title: "Request a demo",
  description: "Book a short walkthrough of Numera with someone who understands product-based businesses.",
  alternates: { canonical: "/demo" },
};

export default function DemoPage() {
  return (
    <>
      <PageHeader title="See Numera with your own eyes." lead="A short, personal walkthrough, shaped around the products you sell and the way you work." />
      <section className="section">
        <div className={`container ${styles.split}`}>
          <div className={`${styles.aside} ${styles.stickyAside}`}>
            <h2 className="heading-3">What to expect</h2>
            <ul className={styles.list}>
              <li>We reply within two working days to agree on a time.</li>
              <li>The walkthrough takes about 30 minutes, online or in person.</li>
              <li>We focus on your questions: stock, deliveries, balances or purchasing.</li>
              <li>No obligation and no account is created.</li>
            </ul>
            <p>
              Ready to set up your company? <Link href="/apply">Apply for access</Link> instead.
            </p>
          </div>
          <div className={styles.formCard}>
            <DemoRequestForm />
          </div>
        </div>
      </section>
    </>
  );
}
