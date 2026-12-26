import Link from "next/link";
import { DemoRequestForm } from "@/components/forms/DemoRequestForm";
import { walkthrough } from "@/content/walkthrough";
import { liveDemoPath, liveDemoUrl } from "@/lib/config";
import type { Locale } from "@/lib/i18n/config";
import { breadcrumbs } from "@/lib/seo";
import { JsonLd } from "./JsonLd";
import { PageHeader } from "./PageHeader";
import styles from "./pages.module.css";

/** Booking page. `lang` is set here because the shared layout is English. */
export function WalkthroughPage({ locale }: { locale: Locale }) {
  const c = walkthrough[locale];
  return (
    <div lang={locale}>
      <JsonLd data={breadcrumbs([{ name: c.metaTitle, path: c.path }])} />
      <PageHeader title={c.title} lead={c.lead} />
      <section className="section">
        <div className={`container ${styles.split}`}>
          <div className={`${styles.aside} ${styles.stickyAside}`}>
            <h2 className="heading-3">{c.expectTitle}</h2>
            <ul className={styles.list}>
              {c.expect.map((line) => (
                <li key={line}>{line}</li>
              ))}
            </ul>
            <p>
              {c.demo[0]}
              <a href={locale === "en" ? liveDemoPath : liveDemoUrl[locale]}>{c.demo[1]}</a>
              {c.demo[2]}
            </p>
            <p>
              {c.apply[0]}
              <Link href="/apply">{c.apply[1]}</Link>
              {c.apply[2]}
            </p>
          </div>
          <div className={styles.formCard}>
            <DemoRequestForm locale={locale} />
          </div>
        </div>
      </section>
    </div>
  );
}
