"use client";

import {
  Calculator,
  Check,
  FileSpreadsheet,
  MessageSquare,
  NotebookPen,
  Phone,
  Receipt,
  type LucideIcon,
} from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import { usePrefersReducedMotion } from "@/lib/hooks";
import styles from "./ScatteredToSynced.module.css";

/**
 * The problem in one picture: scattered tools snap into one connected system.
 * Plays once when scrolled into view; the toggle lets visitors replay it.
 */
const ITEMS: Array<{ before: string; after: string; Icon: LucideIcon }> = [
  { before: "Stock in Excel", after: "Inventory", Icon: FileSpreadsheet },
  { before: "Notes on paper", after: "Reservations", Icon: NotebookPen },
  { before: "Invoices in another app", after: "Invoices", Icon: Receipt },
  { before: "Payments in a notebook", after: "Payments", Icon: Calculator },
  { before: "Deliveries by phone", after: "Deliveries", Icon: Phone },
  { before: "Orders over chat", after: "Customers", Icon: MessageSquare },
];

export function ScatteredToSynced() {
  const reduced = usePrefersReducedMotion();
  const [synced, setSynced] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const played = useRef(false);
  const timer = useRef<number | null>(null);

  const choose = (value: boolean) => {
    played.current = true;
    if (timer.current) window.clearTimeout(timer.current);
    setSynced(value);
  };

  useEffect(() => {
    if (!ref.current) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting && !played.current) {
          played.current = true;
          timer.current = window.setTimeout(() => setSynced(true), reduced ? 0 : 700);
        }
      },
      { threshold: 0.45 },
    );
    io.observe(ref.current);
    return () => {
      io.disconnect();
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [reduced]);

  return (
    <div className={styles.wrap}>
      <div className={styles.toggle} role="group" aria-label="Compare">
        <button type="button" aria-pressed={!synced} onClick={() => choose(false)}>
          Without Numera
        </button>
        <button type="button" aria-pressed={synced} onClick={() => choose(true)}>
          With Numera
        </button>
      </div>

      <div ref={ref} className={styles.stage} data-synced={synced}>
        <div className={styles.frame} aria-hidden="true">
          <div className={styles.frameBar}>
            <Image src="/brand/numera-mark.png" alt="" width={22} height={22} />
            <span>Numera</span>
          </div>
        </div>
        <svg className={styles.links} viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
          <path d="M18 42 H82" />
          <path d="M18 74 H82" />
          <path d="M18 42 V74" />
          <path d="M50 42 V74" />
          <path d="M82 42 V74" />
        </svg>

        <ul className={styles.cards}>
          {ITEMS.map(({ before, after, Icon }, i) => (
            <li key={after} className={styles.card} style={{ ["--i" as string]: i }}>
              <span className={styles.icon}>
                <Icon size={18} strokeWidth={1.75} aria-hidden="true" />
              </span>
              <span className={styles.label}>
                <span className={styles.before}>{before}</span>
                <span className={styles.after}>{after}</span>
              </span>
              <span className={styles.check} aria-hidden="true">
                <Check size={14} strokeWidth={2.5} />
              </span>
            </li>
          ))}
        </ul>
      </div>
      <p className="sr-only" aria-live="polite">
        {synced
          ? "With Numera: inventory, reservations, invoices, payments, deliveries and customers in one connected system."
          : "Without Numera: stock in Excel, notes on paper, invoices in another app, payments in a notebook, deliveries by phone and orders over chat."}
      </p>
    </div>
  );
}
