import Link from "next/link";
import { AppFrame } from "@/components/product/AppFrame";
import { DemoBoundary } from "@/components/ui/DemoBoundary";
import { liveDemoPath } from "@/lib/config";
import { t } from "@/lib/i18n";
import { HeroLive } from "./HeroLive";
import styles from "./Hero.module.css";

export function Hero() {
  return (
    <section className={styles.hero} aria-labelledby="hero-title">
      <div className={`container ${styles.inner}`}>
        <div className={styles.copy}>
          <h1 id="hero-title" className={`display-1 ${styles.title}`}>
            Your entire business. In&nbsp;sync.
          </h1>
          <p className={`lead ${styles.lead}`}>
            Business management software that connects inventory, sales, deliveries and money in one platform.
          </p>
          <div className="btn-row">
            <a href={liveDemoPath} className="btn">
              {t.cta.liveDemo}
            </a>
            <Link href="/walkthrough" className="btn btn--secondary">
              {t.cta.bookWalkthrough}
            </Link>
          </div>
        </div>

        <div className={styles.visual}>
          <AppFrame title="Today" crumb="Overview" className={styles.frame} label="Numera overview for today, illustrative data">
            <DemoBoundary>
              <HeroLive />
            </DemoBoundary>
          </AppFrame>
        </div>
      </div>
    </section>
  );
}
