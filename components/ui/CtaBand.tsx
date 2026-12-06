import Link from "next/link";
import { t } from "@/lib/i18n";
import styles from "./pages.module.css";

export function CtaBand({ title = "See Numera with your own kind of products." }: { title?: string }) {
  return (
    <section className="section section--sand">
      <div className={`container ${styles.ctaBand}`}>
        <h2>{title}</h2>
        <div className="btn-row">
          <Link href="/demo" className="btn">
            {t.cta.requestDemo}
          </Link>
          <Link href="/apply" className="btn btn--secondary">
            {t.cta.apply}
          </Link>
        </div>
      </div>
    </section>
  );
}
