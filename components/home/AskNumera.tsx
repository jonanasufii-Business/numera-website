"use client";

import { useEffect, useRef, useState } from "react";
import {
  customers,
  deliveries,
  formatEUR,
  formatNumber,
  products,
  suppliers,
  todayActivity,
  weeklySales,
} from "@/content/demo-data";
import p from "@/components/product/product.module.css";
import { track } from "@/lib/analytics";
import { usePrefersReducedMotion } from "@/lib/hooks";
import { statusLabel, statusTone, suggest } from "@/lib/smart-ordering";
import styles from "./AskNumera.module.css";

/**
 * The questions business owners ask every day, answered the way Numera's
 * global search and dashboards answer them. Illustrative data only.
 */

type Q = { id: string; q: string; keywords: string[]; Answer: () => React.ReactNode; where: string };

const QUESTIONS: Q[] = [
  { id: "stock", q: "What products do I have in stock?", keywords: ["stock", "products", "have", "inventory"], where: "Inventory", Answer: StockAnswer },
  { id: "owe-me", q: "Which customers have outstanding balances?", keywords: ["customer", "owe", "outstanding", "balance", "debt"], where: "Customers", Answer: CustomersAnswer },
  { id: "i-owe", q: "How much do I owe my suppliers?", keywords: ["supplier", "owe", "pay", "payable"], where: "Suppliers", Answer: SuppliersAnswer },
  { id: "deliveries", q: "What deliveries need attention?", keywords: ["deliver", "dispatch", "truck", "attention"], where: "Deliveries", Answer: DeliveriesAnswer },
  { id: "reorder", q: "Which products should I reorder?", keywords: ["reorder", "order", "buy", "purchase", "missing"], where: "Smart Ordering", Answer: ReorderAnswer },
  { id: "performance", q: "How is my business performing?", keywords: ["perform", "sales", "revenue", "doing", "month"], where: "Dashboard", Answer: PerformanceAnswer },
  { id: "today", q: "What happened across my company today?", keywords: ["today", "happened", "activity", "news"], where: "Activity", Answer: TodayAnswer },
];

export function AskNumera() {
  const reduced = usePrefersReducedMotion();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState<Q | null>(QUESTIONS[1]);
  const [typing, setTyping] = useState(false);
  const timer = useRef<number | null>(null);

  useEffect(() => {
    setQuery(QUESTIONS[1].q);
    return () => {
      if (timer.current) window.clearInterval(timer.current);
    };
  }, []);

  const ask = (q: Q) => {
    track("ask_numera", { question: q.id });
    if (timer.current) window.clearInterval(timer.current);
    if (reduced) {
      setQuery(q.q);
      setActive(q);
      return;
    }
    setTyping(true);
    setActive(null);
    let i = 0;
    timer.current = window.setInterval(() => {
      i += 2;
      setQuery(q.q.slice(0, i));
      if (i >= q.q.length) {
        if (timer.current) window.clearInterval(timer.current);
        setTyping(false);
        setActive(q);
      }
    }, 18);
  };

  const onSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const words = query.toLowerCase();
    const match =
      QUESTIONS.map((q) => ({ q, score: q.keywords.filter((k) => words.includes(k)).length }))
        .sort((a, b) => b.score - a.score)
        .find((x) => x.score > 0)?.q ?? null;
    setActive(match);
    if (!match) track("ask_numera_nomatch");
  };

  const Answer = active?.Answer;

  return (
    <div className={styles.wrap}>
      <div className={styles.questions}>
        <p className={styles.hint} id="ask-hint">
          Pick a question
        </p>
        <ul aria-describedby="ask-hint">
          {QUESTIONS.map((q) => (
            <li key={q.id}>
              <button type="button" className={styles.question} aria-pressed={active?.id === q.id} onClick={() => ask(q)}>
                {q.q}
              </button>
            </li>
          ))}
        </ul>
      </div>

      <div className={styles.console}>
        <form className={styles.search} onSubmit={onSubmit} role="search">
          <label htmlFor="ask-input" className="sr-only">
            Ask a question about the demo business
          </label>
          <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true" className={styles.searchIcon}>
            <circle cx="8.5" cy="8.5" r="5.5" fill="none" stroke="currentColor" strokeWidth="1.6" />
            <path d="M13 13l4 4" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
          </svg>
          <input
            id="ask-input"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Which customers owe me money?"
            autoComplete="off"
          />
          <button type="submit" className={styles.go}>
            Search
          </button>
        </form>

        <div className={styles.answer} aria-live="polite" aria-busy={typing}>
          {Answer && active ? (
            <>
              <div className={styles.answerHead}>
                <span>Found in {active.where}</span>
                <span className="demo-flag">Illustrative data</span>
              </div>
              <Answer />
            </>
          ) : typing ? (
            <div className={styles.searching}>Searching…</div>
          ) : (
            <div className={styles.empty}>
              <p>This demo knows seven questions. Pick one on the left, or try words like "stock", "owe" or "reorder".</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

/* ---------- Answers ---------- */

function StockAnswer() {
  const all = products.map((x) => suggest(x));
  const out = all.filter((x) => x.status === "out").length;
  const below = all.filter((x) => x.status === "below").length;
  return (
    <>
      <p className={styles.headline}>
        {products.length} products tracked. {out} out of stock, {below} below their threshold.
      </p>
      <ul className={p.rows}>
        {products.slice(0, 4).map((x) => (
          <li key={x.id} className={p.row}>
            <div className={p.rowMain}>
              <div className={p.rowTitle}>{x.name}</div>
              <div className={p.rowMeta}>{formatNumber(x.reserved)} reserved for customers</div>
            </div>
            <span className={p.rowValue}>
              {formatNumber(Math.max(0, x.onHand - x.reserved), 2)} {x.unit} free
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function CustomersAnswer() {
  const sorted = [...customers].sort((a, b) => b.balance - a.balance);
  const total = customers.reduce((a, c) => a + c.balance, 0);
  return (
    <>
      <p className={styles.headline}>
        Customers owe you {formatEUR(total)}. One balance is overdue by more than two weeks.
      </p>
      <ul className={p.rows}>
        {sorted.map((c) => (
          <li key={c.name} className={p.row} style={{ gridTemplateColumns: "minmax(0,1fr) auto auto" }}>
            <div className={p.rowMain}>
              <div className={p.rowTitle}>{c.name}</div>
              <div className={p.rowMeta}>{c.type}</div>
            </div>
            {c.overdueDays && c.overdueDays > 14 ? (
              <span className="status status--alert">{c.overdueDays} days overdue</span>
            ) : (
              <span className="status">Within terms</span>
            )}
            <span className={p.rowValue} style={{ minWidth: 70 }}>
              {formatEUR(c.balance)}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function SuppliersAnswer() {
  const total = suppliers.reduce((a, s) => a + s.owed, 0);
  return (
    <>
      <p className={styles.headline}>You owe suppliers {formatEUR(total)}. The next payment is due in 3 days.</p>
      <ul className={p.rows}>
        {suppliers.map((s) => (
          <li key={s.name} className={p.row}>
            <div className={p.rowMain}>
              <div className={p.rowTitle}>{s.name}</div>
              <div className={p.rowMeta}>{s.due === "paid" ? "Settled" : `Due ${s.due}`}</div>
            </div>
            <span className={p.rowValue}>{formatEUR(s.owed)}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function DeliveriesAnswer() {
  const flagged = deliveries.filter((d) => d.status === "Partial" || d.status === "Waiting for stock");
  return (
    <>
      <p className={styles.headline}>2 of today's deliveries need a decision.</p>
      <ul className={p.rows}>
        {flagged.map((d) => (
          <li key={d.ref} className={p.row}>
            <div className={p.rowMain}>
              <div className={p.rowTitle}>
                {d.customer} · {d.ref}
              </div>
              <div className={p.rowMeta}>{d.items}</div>
            </div>
            <span className={`status ${d.status === "Partial" ? "status--warn" : "status--alert"}`}>{d.status}</span>
          </li>
        ))}
      </ul>
    </>
  );
}

function ReorderAnswer() {
  const rows = products
    .map((x) => suggest(x))
    .filter((s) => s.quantity > 0)
    .sort((a, b) => a.rank - b.rank);
  return (
    <>
      <p className={styles.headline}>{rows.length} products are out of stock or below their threshold.</p>
      <ul className={p.rows}>
        {rows.map((s) => (
          <li key={s.product.id} className={p.row} style={{ gridTemplateColumns: "minmax(0,1fr) auto auto" }}>
            <div className={p.rowMain}>
              <div className={p.rowTitle}>{s.product.name}</div>
              <div className={p.rowMeta}>From {s.product.supplier}</div>
            </div>
            <span className={`status status--${statusTone[s.status]}`}>{statusLabel[s.status]}</span>
            <span className={p.rowValue} style={{ minWidth: 70 }}>
              {formatNumber(s.quantity)} {s.product.unit}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}

function PerformanceAnswer() {
  const max = Math.max(...weeklySales);
  const last4 = weeklySales.slice(-4).reduce((a, b) => a + b, 0);
  const prev4 = weeklySales.slice(0, 4).reduce((a, b) => a + b, 0);
  const change = Math.round(((last4 - prev4) / prev4) * 100);
  return (
    <>
      <p className={styles.headline}>
        Sales for the last four weeks: {formatEUR(last4)}, {change}% more than the four weeks before.
      </p>
      <div className={p.bars} aria-hidden="true" style={{ height: 110 }}>
        {weeklySales.map((v, i) => (
          <div key={i} className={p.bar} style={{ height: `${(v / max) * 100}%` }} data-current={i >= 4} />
        ))}
      </div>
    </>
  );
}

function TodayAnswer() {
  return (
    <>
      <p className={styles.headline}>{todayActivity.length} things happened today. Here are the latest.</p>
      <ul className={p.rows}>
        {[...todayActivity].reverse().slice(0, 5).map((a) => (
          <li key={a.time} className={p.row} style={{ gridTemplateColumns: "48px minmax(0,1fr)" }}>
            <span className="tnum" style={{ color: "var(--text-3)" }}>
              {a.time}
            </span>
            <span className={p.rowTitle} style={{ fontWeight: 400 }}>
              {a.text}
            </span>
          </li>
        ))}
      </ul>
    </>
  );
}
