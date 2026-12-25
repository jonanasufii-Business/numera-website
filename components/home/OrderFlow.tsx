"use client";

import { useState } from "react";
import { AppFrame } from "@/components/product/AppFrame";
import p from "@/components/product/product.module.css";
import { track } from "@/lib/analytics";
import { withViewTransition } from "@/lib/hooks";
import styles from "./OrderFlow.module.css";

/**
 * Signature section: one illustrative order followed from offer to payment.
 * Each stage shows its document and how stock, the customer account and cash
 * move together. All figures are invented for the demo.
 */

const PIECE = 0.36; // m² per 60×60 tile
const PRICE = 18;

type Unit = "m2" | "pcs";
type Ledger = { onHand: number; reserved: number; customer: [string, string]; cash: number; changed: Array<0 | 1 | 2> };
type Stage = {
  id: string;
  name: string;
  doc: string;
  summary: string;
  ledger: Ledger;
};

const eur = (n: number) =>
  new Intl.NumberFormat("en-IE", { style: "currency", currency: "EUR", minimumFractionDigits: n % 1 ? 2 : 0, maximumFractionDigits: 2 }).format(n);

const STAGES: Stage[] = [
  {
    id: "offer",
    name: "Offer",
    doc: "OF-0371",
    summary: "An offer for 144 m² goes to Dita Ceramics. Nothing is committed yet, so stock and money stay as they are.",
    ledger: { onHand: 504, reserved: 0, customer: ["Offer open", eur(2592)], cash: 0, changed: [1] },
  },
  {
    id: "reservation",
    name: "Reservation",
    doc: "R-104",
    summary: "The customer accepts and pays a €600 advance. The 144 m² are set aside, so nobody can sell them twice.",
    ledger: { onHand: 504, reserved: 144, customer: ["Advance paid", eur(600)], cash: 600, changed: [0, 1, 2] },
  },
  {
    id: "delivery",
    name: "Delivery",
    doc: "DN-0412",
    summary: "Only 240 tiles fit on today's truck. The dispatch note takes them out of stock; the other 160 stay reserved.",
    ledger: { onHand: 417.6, reserved: 57.6, customer: ["Delivered", "86.4 of 144 m²"], cash: 600, changed: [0, 1] },
  },
  {
    id: "invoice",
    name: "Invoice",
    doc: "INV-1093",
    summary: "The invoice covers what was delivered, and the advance is deducted automatically.",
    ledger: { onHand: 417.6, reserved: 57.6, customer: ["Owes", eur(955.2)], cash: 600, changed: [1] },
  },
  {
    id: "payment",
    name: "Payment",
    doc: "PAY-2290",
    summary: "The customer pays the balance. Their account clears, and the remaining 160 tiles are still tracked for the next delivery.",
    ledger: { onHand: 417.6, reserved: 57.6, customer: ["Owes", eur(0)], cash: 1555.2, changed: [1, 2] },
  },
];

export function OrderFlow() {
  const [index, setIndex] = useState(0);
  const [unit, setUnit] = useState<Unit>("m2");
  const stage = STAGES[index];
  const last = index === STAGES.length - 1;

  const go = (i: number) => {
    const next = Math.max(0, Math.min(STAGES.length - 1, i));
    if (next === index) return;
    track("order_flow_step", { stage: STAGES[next].id });
    withViewTransition(() => setIndex(next));
  };

  const qty = (m2: number) =>
    unit === "m2"
      ? `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 1 }).format(m2)} m²`
      : `${Math.round(m2 / PIECE)} pcs`;

  const l = stage.ledger;
  const available = l.onHand - l.reserved;

  return (
    <div className={styles.flow}>
      {/* The ribbon: the sequence of stages, joined by one line */}
      <ol className={styles.track} aria-label="Stages of one order">
        <span className={styles.trackLine} aria-hidden="true">
          <span className={styles.trackFill} style={{ transform: `scaleX(${index / (STAGES.length - 1)})` }} />
        </span>
        {STAGES.map((s, i) => (
          <li key={s.id}>
            <button
              type="button"
              className={styles.step}
              data-state={i < index ? "done" : i === index ? "current" : "next"}
              aria-current={i === index ? "step" : undefined}
              onClick={() => go(i)}
            >
              <span className={styles.node} aria-hidden="true" />
              <span className={styles.stepName}>{s.name}</span>
            </button>
          </li>
        ))}
      </ol>

      <div className={styles.body}>
        <div className={styles.side}>
          <p className={styles.count} aria-hidden="true">
            Step {index + 1} of {STAGES.length}
          </p>
          <h3 className={styles.stageTitle}>
            {stage.name} <span>{stage.doc}</span>
          </h3>
          <p className={styles.summary} aria-live="polite">
            {stage.summary}
          </p>

          <dl className={styles.ledger}>
            <div className={styles.cell} data-changed={l.changed.includes(0)}>
              <dt>Inventory</dt>
              <dd>
                <strong className="tnum">{qty(available)} available</strong>
                <span className="tnum">
                  {qty(l.onHand)} on hand · {qty(l.reserved)} reserved
                </span>
              </dd>
            </div>
            <div className={styles.cell} data-changed={l.changed.includes(1)}>
              <dt>Customer account</dt>
              <dd>
                <strong className="tnum">{l.customer[1]}</strong>
                <span>{l.customer[0]}</span>
              </dd>
            </div>
            <div className={styles.cell} data-changed={l.changed.includes(2)}>
              <dt>Cash received</dt>
              <dd>
                <strong className="tnum">{eur(l.cash)}</strong>
                <span>for this order</span>
              </dd>
            </div>
          </dl>

          <div className={styles.controls}>
            <button type="button" className="btn btn--secondary btn--small" onClick={() => go(index - 1)} disabled={index === 0}>
              Back
            </button>
            <button type="button" className="btn btn--small" onClick={() => (last ? go(0) : go(index + 1))}>
              {last ? "Start again" : `Next: ${STAGES[index + 1].name.toLowerCase()}`}
            </button>
            <div className={styles.units} role="group" aria-label="Units">
              <button type="button" aria-pressed={unit === "m2"} onClick={() => setUnit("m2")}>
                m²
              </button>
              <button type="button" aria-pressed={unit === "pcs"} onClick={() => setUnit("pcs")}>
                Pieces
              </button>
            </div>
          </div>
        </div>

        <div className={styles.docWrap}>
          <AppFrame title={`${stage.name} ${stage.doc}`} crumb="Dita Ceramics" className={styles.doc}>
            <StageDocument id={stage.id} qty={qty} />
          </AppFrame>
        </div>
      </div>
    </div>
  );
}

function Line({ label, value, muted }: { label: string; value: string; muted?: boolean }) {
  return (
    <li className={p.row} style={muted ? { color: "var(--text-3)" } : undefined}>
      <span>{label}</span>
      <span className={p.rowValue} style={{ fontWeight: muted ? 400 : 600 }}>
        {value}
      </span>
    </li>
  );
}

function StageDocument({ id, qty }: { id: string; qty: (m2: number) => string }) {
  const product = "Porcelain tile 60×60, Beige matt";
  switch (id) {
    case "offer":
      return (
        <>
          <div className={p.docHeader}>
            <div>
              <div className={p.docTitle}>Offer</div>
              <div className={p.rowMeta}>Valid until 19 Dec</div>
            </div>
            <span className="status">Sent</span>
          </div>
          <ul className={p.rows}>
            <Line label={product} value={qty(144)} />
            <Line label="Unit price" value={`${eur(PRICE)} / m²`} muted />
          </ul>
          <div className={p.docTotal}>
            <span>Total</span>
            <span>{eur(2592)}</span>
          </div>
        </>
      );
    case "reservation":
      return (
        <>
          <div className={p.docHeader}>
            <div>
              <div className={p.docTitle}>Reservation</div>
              <div className={p.rowMeta}>From offer OF-0371</div>
            </div>
            <span className="status status--ok">Advance paid</span>
          </div>
          <ul className={p.rows}>
            <Line label={`${product}, reserved`} value={qty(144)} />
            <Line label="Advance received" value={eur(600)} />
            <Line label="Still to pay" value={eur(1992)} muted />
          </ul>
        </>
      );
    case "delivery":
      return (
        <>
          <div className={p.docHeader}>
            <div>
              <div className={p.docTitle}>Dispatch note</div>
              <div className={p.rowMeta}>Truck 2 · 09:00–11:00</div>
            </div>
            <span className="status status--warn">Partial</span>
          </div>
          <ul className={p.rows}>
            <Line label="Delivered today" value={qty(86.4)} />
            <Line label="Remains reserved" value={qty(57.6)} muted />
          </ul>
          <p className={p.note}>Signed by the customer on delivery. Stock updates when the note is confirmed.</p>
        </>
      );
    case "invoice":
      return (
        <>
          <div className={p.docHeader}>
            <div>
              <div className={p.docTitle}>Invoice</div>
              <div className={p.rowMeta}>For dispatch note DN-0412</div>
            </div>
            <span className="status status--warn">Due in 15 days</span>
          </div>
          <ul className={p.rows}>
            <Line label={`${product}, ${qty(86.4)}`} value={eur(1555.2)} />
            <Line label="Less advance R-104" value={`−${eur(600)}`} muted />
          </ul>
          <div className={p.docTotal}>
            <span>Amount due</span>
            <span>{eur(955.2)}</span>
          </div>
        </>
      );
    default:
      return (
        <>
          <div className={p.docHeader}>
            <div>
              <div className={p.docTitle}>Payment received</div>
              <div className={p.rowMeta}>Bank transfer · applied to INV-1093</div>
            </div>
            <span className="status status--ok">Settled</span>
          </div>
          <ul className={p.rows}>
            <Line label="Amount" value={eur(955.2)} />
            <Line label="Invoice balance" value={eur(0)} muted />
            <Line label="Still to deliver" value={qty(57.6)} muted />
          </ul>
        </>
      );
  }
}
