import { PageHeader } from "./PageHeader";
import styles from "./pages.module.css";

/** Placeholder legal page. Content must be replaced and approved by a lawyer. */
export function LegalPage({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <>
      <PageHeader title={title}>
        <p className={styles.legalBanner} role="note">
          Draft placeholder. This page requires final legal review and approval before the website is published. It is not
          a binding policy.
        </p>
      </PageHeader>
      <section className="section">
        <div className="container">
          <div className="prose">{children}</div>
        </div>
      </section>
    </>
  );
}
