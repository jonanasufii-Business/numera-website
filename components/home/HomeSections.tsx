import {
  Bath,
  BrickWall,
  CalendarClock,
  Package,
  PackageOpen,
  Ruler,
  ShoppingBag,
  Store,
  Truck,
  Undo2,
  Warehouse,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Advantages } from "@/components/ui/Advantages";
import { advantages } from "@/content/advantages";
import { liveDemoPath } from "@/lib/config";
import { t } from "@/lib/i18n";
import styles from "./home.module.css";

const ORIGIN_DETAILS = [
  { Icon: Ruler, title: "m², pieces and packs", text: "Pieces converted to m²" },
  { Icon: CalendarClock, title: "Reservations", text: "With advance payments" },
  { Icon: PackageOpen, title: "Partial deliveries", text: "Half today, half later" },
  { Icon: Undo2, title: "Returns", text: "Stock and balances updated" },
];

export function Origins() {
  return (
    <section className="section section--dark" aria-labelledby="origins-title" id="origins">
      <div className={`container ${styles.origins}`}>
        <div className={styles.originsMark} aria-hidden="true">
          <Image src="/brand/numera-mark.png" alt="" width={360} height={360} sizes="(min-width: 980px) 360px, 200px" />
        </div>
        <div className={styles.originsCopy}>
          <h2 id="origins-title" className="display-2">
            Built inside a real business.
          </h2>
          <p className="lead">
            Numera started as the system behind Number 1, a construction materials, tiles and sanitary business. Every
            feature exists because the shop floor needed it.
          </p>
          <ul className={styles.details}>
            {ORIGIN_DETAILS.map(({ Icon, title, text }) => (
              <li key={title}>
                <span className={styles.detailIcon}>
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>
                  <strong>{title}</strong>
                  <span>{text}</span>
                </span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}

const AUDIENCES = [
  { Icon: BrickWall, name: "Construction materials" },
  { Icon: Bath, name: "Tiles and sanitary" },
  { Icon: Store, name: "Showrooms" },
  { Icon: Warehouse, name: "Wholesale" },
  { Icon: Truck, name: "Distributors" },
  { Icon: ShoppingBag, name: "Retail" },
  { Icon: Package, name: "Product-based SMEs" },
];

export function Audiences() {
  return (
    <section className="section" aria-labelledby="audiences-title">
      <div className="container">
        <div className="section-head">
          <h2 id="audiences-title" className="display-2">
            Made for businesses with real stock.
          </h2>
        </div>
        <ul className={styles.audiences}>
          {AUDIENCES.map(({ Icon, name }) => (
            <li key={name}>
              <Icon size={30} strokeWidth={1.4} aria-hidden="true" />
              <span>{name}</span>
            </li>
          ))}
        </ul>
        <p className={styles.audiencesLink}>
          <Link href="/solutions">How Numera fits your business</Link>
        </p>
      </div>
    </section>
  );
}

export function WhyNumera() {
  return (
    <section className="section section--sand" aria-labelledby="why-title">
      <div className="container">
        <div className="section-head">
          <h2 id="why-title" className="display-2">
            Why Numera.
          </h2>
        </div>
        <Advantages items={advantages.slice(0, 6)} />
        <p className={styles.audiencesLink}>
          <Link href="/why-numera">All the reasons, and who it isn&apos;t for</Link>
        </p>
      </div>
    </section>
  );
}

/** Follows the module explorer: from the preview to the full app. */
export function LiveDemoCta() {
  return (
    <div className={styles.liveDemo}>
      <div>
        <h3>Now try the real thing.</h3>
        <p>Open Numera with a made-up tile company inside. Create an invoice, plan a delivery, check a balance. No sign-up.</p>
      </div>
      <a href={liveDemoPath} className={`btn ${styles.liveDemoBtn}`}>
        Open the live demo
      </a>
    </div>
  );
}

export function ClosingCta() {
  return (
    <section className={`section ${styles.closing}`} aria-labelledby="closing-title">
      <div className={`container ${styles.closingInner}`}>
        <h2 id="closing-title" className={`display-1 ${styles.closingTitle}`}>
          Your business deserves a better way to work.
        </h2>
        <div className={styles.closingSide}>
          <p className="lead">Look around on your own, or let us walk you through it.</p>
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
