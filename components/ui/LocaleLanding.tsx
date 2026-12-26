import Link from "next/link";
import { landing } from "@/content/landing";
import { liveDemoUrl } from "@/lib/config";
import { localeWalkthrough } from "@/lib/seo";
import { PageHeader } from "./PageHeader";
import { Advantages } from "./Advantages";
import styles from "./pages.module.css";

/** Landing page in Albanian or Macedonian. `lang` is set here because the shared layout is English. */
export function LocaleLanding({ locale }: { locale: keyof typeof landing }) {
  const c = landing[locale];
  const actions = (
    <div className="btn-row">
      <a href={liveDemoUrl[locale]} className="btn">
        {c.demo}
      </a>
      <Link href={localeWalkthrough[locale]} className="btn btn--secondary">
        {c.walkthrough}
      </Link>
    </div>
  );

  return (
    <div lang={locale}>
      <PageHeader title={c.title} lead={c.lead}>
        <div className={styles.headerActions}>{actions}</div>
      </PageHeader>

      <section className="section" aria-labelledby="features-title">
        <div className="container">
          <div className="section-head">
            <h2 id="features-title" className="display-2">
              {c.featuresTitle}
            </h2>
          </div>
          <ul className={styles.capGrid}>
            {c.features.map(([name, text]) => (
              <li key={name}>
                <strong>{name}</strong>
                <span>{text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--dark" aria-labelledby="why-title">
        <div className="container">
          <div className="section-head">
            <h2 id="why-title" className="display-2">
              {c.whyTitle}
            </h2>
          </div>
          <Advantages items={c.why} />
        </div>
      </section>

      <section className="section" aria-labelledby="audience-title">
        <div className={`container ${styles.split}`}>
          <div className={styles.aside}>
            <h2 id="audience-title" className="display-2">
              {c.audienceTitle}
            </h2>
            <p>{c.audienceLead}</p>
          </div>
          <ul className={styles.list}>
            {c.audience.map((name) => (
              <li key={name}>{name}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--sand">
        <div className={`container ${styles.split}`}>
          <div className="prose">
            <h2>{c.originTitle}</h2>
            {c.origin.map((p) => (
              <p key={p}>{p}</p>
            ))}
          </div>
          <Faq title={c.faqTitle} items={c.faq} />
        </div>
      </section>

      <section className="section">
        <div className={`container ${styles.ctaBand}`}>
          <h2>{c.closingTitle}</h2>
          <div className={styles.ctaActions}>
            {actions}
            <p>{c.englishNote}</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export function Faq({ title, items }: { title: string; items: Array<[string, string]> }) {
  return (
    <div className="prose">
      <h2>{title}</h2>
      <div className={styles.details}>
        {items.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </div>
  );
}
