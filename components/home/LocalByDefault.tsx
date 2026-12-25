"use client";

import { useState } from "react";
import { eurToMkd } from "@/content/demo-data";
import styles from "./home.module.css";

/**
 * Shows Numera's language and currency support on a small invoice summary.
 * Albanian and Macedonian labels need native-speaker review before launch.
 */
const LABELS = {
  en: { doc: "Invoice", customer: "Customer", delivered: "Delivered", due: "Amount due", paid: "Paid", left: "Outstanding balance" },
  sq: { doc: "Faturë", customer: "Klienti", delivered: "Dorëzuar", due: "Shuma për pagesë", paid: "Paguar", left: "Borxhi i mbetur" },
  mk: { doc: "Фактура", customer: "Купувач", delivered: "Испорачано", due: "Износ за плаќање", paid: "Платено", left: "Преостанат долг" },
} as const;

type Lang = keyof typeof LABELS;
type Cur = "EUR" | "MKD";

function money(eur: number, cur: Cur) {
  if (cur === "EUR") {
    return new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", minimumFractionDigits: 2 }).format(eur);
  }
  return `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(eur * eurToMkd)} ден.`;
}

export function LocalByDefault() {
  const [lang, setLang] = useState<Lang>("sq");
  const [cur, setCur] = useState<Cur>("EUR");
  const l = LABELS[lang];

  return (
    <div className={styles.local}>
      <div className={styles.localControls}>
        <div className={styles.seg} role="group" aria-label="Language">
          {(["en", "sq", "mk"] as Lang[]).map((k) => (
            <button key={k} type="button" aria-pressed={lang === k} onClick={() => setLang(k)} lang={k}>
              {k === "en" ? "English" : k === "sq" ? "Shqip" : "Македонски"}
            </button>
          ))}
        </div>
        <div className={styles.seg} role="group" aria-label="Currency">
          {(["EUR", "MKD"] as Cur[]).map((k) => (
            <button key={k} type="button" aria-pressed={cur === k} onClick={() => setCur(k)}>
              {k}
            </button>
          ))}
        </div>
      </div>
      <dl className={styles.invoice} lang={lang}>
        <div className={styles.invoiceHead}>
          <dt className="sr-only">Document</dt>
          <dd>
            {l.doc} INV-1093
          </dd>
          <dd>
            <span className="demo-flag">Illustrative</span>
          </dd>
        </div>
        <div>
          <dt>{l.customer}</dt>
          <dd>Dita Ceramics</dd>
        </div>
        <div>
          <dt>{l.delivered}</dt>
          <dd className="tnum">{lang === "en" ? "86.4" : "86,4"} m²</dd>
        </div>
        <div>
          <dt>{l.due}</dt>
          <dd className="tnum">{money(955.2, cur)}</dd>
        </div>
        <div>
          <dt>{l.paid}</dt>
          <dd className="tnum">{money(955.2, cur)}</dd>
        </div>
        <div className={styles.invoiceTotal}>
          <dt>{l.left}</dt>
          <dd className="tnum">{money(0, cur)}</dd>
        </div>
      </dl>
      <p className={styles.localNote}>MKD shown at an illustrative fixed rate.</p>
    </div>
  );
}
