import Image from "next/image";
import Link from "next/link";
import { t } from "@/lib/i18n";
import styles from "./home.module.css";

export function Origins() {
  return (
    <section className="section section--dark" aria-labelledby="origins-title" id="origins">
      <div className={`container ${styles.origins}`}>
        <div className={styles.originsMark} aria-hidden="true">
          <Image src="/brand/numera-mark.png" alt="" width={360} height={360} sizes="(min-width: 980px) 360px, 200px" />
        </div>
        <div className={styles.originsCopy}>
          <h2 id="origins-title" className="display-2">
            Built inside a working business, not a meeting room.
          </h2>
          <p className="lead">
            Numera began as the operating system of Number 1, an established business selling construction materials,
            ceramic tiles and sanitary products. It was shaped by real orders, real deliveries and real end-of-month
            questions, and it's now being prepared for other businesses that work the same way.
          </p>
          <ul className={styles.details}>
            <li>
              <h3>Square metres, boxes and pieces</h3>
              <p>Sell tiles by the m², store them by the box, and let Numera do the conversion.</p>
            </li>
            <li>
              <h3>Reservations with advances</h3>
              <p>Hold stock for a customer, record the advance, and deduct it on the final invoice.</p>
            </li>
            <li>
              <h3>Partial deliveries</h3>
              <p>Deliver half today and half next week, including goods still waiting for stock.</p>
            </li>
            <li>
              <h3>Returns that add up</h3>
              <p>Customer and supplier returns update both stock and balances in one step.</p>
            </li>
          </ul>
        </div>
      </div>
    </section>
  );
}

const AUDIENCES = [
  { name: "Construction material suppliers", text: "Cement to tiles to fittings, sold in every unit your customers ask for." },
  { name: "Showrooms", text: "Offers and reservations for projects that run over weeks, with advances tracked." },
  { name: "Wholesale businesses", text: "Large customer accounts, supplier balances and repeat purchasing in one place." },
  { name: "Distributors", text: "Delivery planning, dispatch notes and partial shipments across many customers." },
  { name: "Retail businesses", text: "Stock you can trust at the counter, and invoices in seconds." },
  { name: "Product-based SMEs", text: "Any company that buys, stores, sells and delivers physical goods." },
];

export function Audiences() {
  return (
    <section className="section" aria-labelledby="audiences-title">
      <div className="container">
        <div className="section-head section-head--split">
          <h2 id="audiences-title" className="display-2">
            For businesses that move physical products.
          </h2>
          <p className="lead">
            Numera is most valuable when products, customers, suppliers, sales and deliveries all depend on each other,
            and you're tired of reconciling them by hand.
          </p>
        </div>
        <ul className={styles.audiences}>
          {AUDIENCES.map((a) => (
            <li key={a.name}>
              <h3 className="heading-3">{a.name}</h3>
              <p>{a.text}</p>
            </li>
          ))}
        </ul>
        <p className={styles.audiencesLink}>
          <Link href="/solutions">See how Numera fits your type of business</Link>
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
          <p className="lead">
            See Numera with your own kind of products in a short walkthrough, or apply for access for your company. Every
            application is reviewed by our team before access is activated.
          </p>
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
