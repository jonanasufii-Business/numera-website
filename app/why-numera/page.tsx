import Link from "next/link";
import { Advantages } from "@/components/ui/Advantages";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "@/components/ui/pages.module.css";
import { advantages } from "@/content/advantages";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Why Numera: business software you can try first",
  description:
    "What makes Numera different: a live demo with no sign-up, documents in Albanian, Macedonian and English, deposits, part deliveries and payment reminders.",
  path: "/why-numera",
});

export default function WhyNumeraPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Why Numera", path: "/why-numera" }])} />
      <PageHeader
        title="Why businesses with stock need Numera."
        lead="It was made for shops and warehouses that sell by the square metre, take deposits and deliver in stages, in a region that works in several languages and two currencies."
      />

      <section className="section" aria-label="Advantages">
        <div className="container">
          <Advantages items={advantages} />
        </div>
      </section>

      <section className="section section--sand">
        <div className={`container ${styles.split}`}>
          <div className={styles.aside}>
            <h2 className="display-2">When Numera isn&apos;t the right choice.</h2>
            <p>Better to know now than after a month of setup.</p>
          </div>
          <ul className={styles.list}>
            <li>You need double-entry accounting or tax filings. Numera gives you business reports and Excel exports; your accountant does the rest.</li>
            <li>You manufacture and need bills of materials or production planning.</li>
            <li>You sell only services and keep no stock.</li>
          </ul>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="prose">
            <h2>Look closer</h2>
            <p>
              See <Link href="/features">every feature</Link>, the page for{" "}
              <Link href="/solutions/construction-materials">tile and building material stores</Link>, or{" "}
              <Link href="/about">where Numera comes from</Link>.
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="Judge it yourself. The demo is open." />
    </>
  );
}
