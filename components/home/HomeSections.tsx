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
import { t } from "@/lib/i18n";
import styles from "./home.module.css";

const ORIGIN_DETAILS = [
  { Icon: Ruler, title: "m², boxes and pieces", text: "Converted for you" },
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

export function ClosingCta() {
  return (
    <section className={`section ${styles.closing}`} aria-labelledby="closing-title">
      <div className={`container ${styles.closingInner}`}>
        <h2 id="closing-title" className={`display-1 ${styles.closingTitle}`}>
          Your business deserves a better way to work.
        </h2>
        <div className={styles.closingSide}>
          <p className="lead">A short walkthrough with your own kind of products.</p>
          <div className="btn-row">
            <Link href="/demo" className="btn">
              {t.cta.requestDemo}
            </Link>
            <Link href="/apply" className="btn btn--secondary">
              {t.cta.apply}
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
