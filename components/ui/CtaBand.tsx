import Link from "next/link";
import { liveDemoPath } from "@/lib/config";
import { t } from "@/lib/i18n";
import styles from "./pages.module.css";

export function CtaBand({ title = "See Numera with your own kind of products." }: { title?: string }) {
  return (
    <section className="section section--sand">
      <div className={`container ${styles.ctaBand}`}>
        <h2>{title}</h2>
        <div className={styles.ctaActions}>
          <div className="btn-row">
            <a href={liveDemoPath} className="btn">
              {t.cta.liveDemo}
            </a>
            <Link href="/walkthrough" className="btn btn--secondary">
              {t.cta.bookWalkthrough}
            </Link>
          </div>
          <p>
            Ready to set up your company? <Link href="/apply">{t.cta.apply}</Link>.
          </p>
        </div>
      </div>
    </section>
  );
}
