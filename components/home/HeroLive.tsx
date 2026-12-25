"use client";

import { useEffect, useRef, useState } from "react";
import { formatEUR } from "@/content/demo-data";
import { usePrefersReducedMotion } from "@/lib/hooks";
import styles from "./Hero.module.css";

/**
 * A replay of an illustrative business day. Each event updates the figures
 * above it, showing that one action in Numera updates related records.
 */
type Ev = {
  time: string;
  text: string;
  kind: "Sale" | "Delivery" | "Payment" | "Stock" | "Purchase";
  effect?: Partial<Record<"received" | "deliveries" | "reservations" | "alerts", number>>;
};

const EVENTS: Ev[] = [
  { time: "08:42", kind: "Sale", text: "Reservation R-121 created for Studio Linea", effect: { reservations: 1 } },
  { time: "09:15", kind: "Delivery", text: "DN-0412 loaded: 86.4 m² porcelain 60×60", effect: { deliveries: 1 } },
  { time: "10:03", kind: "Payment", text: "€955.20 received from Dita Ceramics", effect: { received: 955.2 } },
  { time: "11:20", kind: "Stock", text: "Tile adhesive C2TE below 2 days of stock", effect: { alerts: 1 } },
  { time: "11:45", kind: "Delivery", text: "DN-0413 loaded for Arben Construction", effect: { deliveries: 1 } },
  { time: "12:05", kind: "Purchase", text: "Purchase invoice from Kerama Import recorded" },
  { time: "13:40", kind: "Payment", text: "€2,400 advance on offer OF-0388", effect: { received: 2400, reservations: 1 } },
  { time: "14:10", kind: "Stock", text: "Return: 8 pieces wall tile back in stock" },
];

const BASE = { received: 1260, deliveries: 0, reservations: 12, alerts: 1 };
const START = 3;
const INTERVAL = 3200;

export function HeroLive() {
  const reduced = usePrefersReducedMotion();
  const [count, setCount] = useState(START);
  const [paused, setPaused] = useState(false);
  const [visible, setVisible] = useState(true);
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.2 });
    io.observe(ref.current);
    return () => io.disconnect();
  }, []);

  const running = !reduced && !paused && visible;

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      if (document.hidden) return;
      setCount((c) => (c >= EVENTS.length ? START : c + 1));
    }, INTERVAL);
    return () => window.clearInterval(id);
  }, [running]);

  const shown = reduced ? EVENTS : EVENTS.slice(0, count);
  const totals = shown.reduce(
    (acc, e) => {
      for (const [k, v] of Object.entries(e.effect ?? {})) acc[k as keyof typeof acc] += v as number;
      return acc;
    },
    { ...BASE },
  );
  const latest = shown[shown.length - 1];
  const changed = new Set(Object.keys(latest?.effect ?? {}));

  return (
    <div ref={ref} className={styles.live}>
      <div className={styles.liveKpis}>
        <Figure label="Received today" value={formatEUR(totals.received)} changed={changed.has("received")} />
        <Figure label="Deliveries out" value={`${totals.deliveries} of 3`} changed={changed.has("deliveries")} />
        <Figure label="Open reservations" value={String(totals.reservations)} changed={changed.has("reservations")} />
        <Figure label="Stock alerts" value={String(totals.alerts)} changed={changed.has("alerts")} tone="warn" />
      </div>

      <div className={styles.feedHead}>
        <span>Activity</span>
        {!reduced && (
          <button type="button" className={styles.pause} onClick={() => setPaused((p) => !p)} aria-pressed={paused}>
            {paused ? "Resume replay" : "Pause replay"}
          </button>
        )}
      </div>
      <ol className={styles.feed} aria-live="off">
        {[...shown].reverse().slice(0, 5).map((e) => (
          <li key={e.time} className={styles.feedItem} data-new={e === latest && !reduced}>
            <span className={`${styles.feedTime} tnum`}>{e.time}</span>
            <span className={styles.feedKind} data-kind={e.kind}>
              {e.kind}
            </span>
            <span className={styles.feedText}>{e.text}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}

function Figure({ label, value, changed, tone }: { label: string; value: string; changed: boolean; tone?: "warn" }) {
  return (
    <div className={styles.fig} data-changed={changed} data-tone={tone}>
      <span className={styles.figLabel}>{label}</span>
      <span key={value} className={`${styles.figValue} tnum`}>
        {value}
      </span>
    </div>
  );
}
