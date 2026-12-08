"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { APP_PREVIEWS } from "@/components/product/AppPreviews";
import { track } from "@/lib/analytics";
import { withViewTransition } from "@/lib/hooks";
import { MODULE_ICONS, OPEN_MODULE_EVENT } from "@/lib/module-icons";
import styles from "./ModuleExplorer.module.css";

const MODULES = [
  {
    id: "dashboard",
    name: "Dashboard",
    short: "The day at a glance",
    value: "Revenue, collections, cash flow, profit and who owes you, on one screen with charts for the period you choose.",
    Preview: APP_PREVIEWS.dashboard,
  },
  {
    id: "inventory",
    name: "Inventory",
    short: "Stock you can trust",
    value: "Stock, reserved and available quantities for every product, in pieces, m² or packs, with each product\u2019s full movement and purchase-price history.",
    Preview: APP_PREVIEWS.inventory,
  },
  {
    id: "customers",
    name: "Customers",
    short: "Every customer's full story",
    value: "Every reservation, delivery note, invoice, payment and return in one statement per client, in EUR and MKD, ready to export.",
    Preview: APP_PREVIEWS.customers,
  },
  {
    id: "sales",
    name: "Price list",
    short: "Prices, discounts and offers",
    value: "Price lists with discount rules and wholesale prices in EUR and MKD, plus calculators and offers in a few clicks.",
    Preview: APP_PREVIEWS.sales,
  },
  {
    id: "suppliers",
    name: "Suppliers",
    short: "What you owe, and to whom",
    value: "Purchases, supplier invoices, payments and returns per supplier, with a running balance and PDF or Excel exports.",
    Preview: APP_PREVIEWS.suppliers,
  },
  {
    id: "deliveries",
    name: "Deliveries",
    short: "Plan, dispatch, confirm",
    value: "Today\u2019s deliveries with status and payment at a glance, plus a task list for drivers and warehouse staff.",
    Preview: APP_PREVIEWS.deliveries,
  },
  {
    id: "finance",
    name: "Finance",
    short: "Where the money is",
    value: "What clients owe you, what you owe suppliers, inventory value and monthly profit, brought together in one overview.",
    Preview: APP_PREVIEWS.finance,
  },
  {
    id: "smart-ordering",
    name: "Smart Ordering",
    short: "What to buy next",
    value: "Which products are out of stock or below their threshold, and how much to order, based on recent sales, reservations and your coverage target.",
    Preview: APP_PREVIEWS["smart-ordering"],
  },
] as const;

export function ModuleExplorer() {
  const [active, setActive] = useState(0);
  const tabs = useRef<Array<HTMLButtonElement | null>>([]);
  const mod = MODULES[active];

  const select = (i: number, focus = false) => {
    if (focus) tabs.current[i]?.focus();
    if (i === active) return;
    track("module_preview", { module: MODULES[i].id });
    withViewTransition(() => setActive(i));
  };

  const onKey = (e: KeyboardEvent<HTMLDivElement>) => {
    const keys: Record<string, number> = {
      ArrowDown: active + 1,
      ArrowRight: active + 1,
      ArrowUp: active - 1,
      ArrowLeft: active - 1,
      Home: 0,
      End: MODULES.length - 1,
    };
    if (!(e.key in keys)) return;
    e.preventDefault();
    const next = (keys[e.key] + MODULES.length) % MODULES.length;
    select(next, true);
  };

  // Opened from the icon strip under the hero
  useEffect(() => {
    const onOpen = (e: Event) => {
      const i = MODULES.findIndex((m) => m.id === (e as CustomEvent<string>).detail);
      if (i >= 0) setActive(i);
    };
    window.addEventListener(OPEN_MODULE_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_MODULE_EVENT, onOpen);
  }, []);

  const Preview = mod.Preview;

  return (
    <div className={styles.explorer}>
      <div role="tablist" aria-label="Numera modules" aria-orientation="vertical" className={styles.list} onKeyDown={onKey}>
        {MODULES.map((m, i) => {
          const Icon = MODULE_ICONS[m.id];
          return (
          <button
            key={m.id}
            ref={(el) => {
              tabs.current[i] = el;
            }}
            role="tab"
            id={`tab-${m.id}`}
            aria-selected={i === active}
            aria-controls="module-panel"
            tabIndex={i === active ? 0 : -1}
            className={styles.tab}
            onClick={() => select(i)}
          >
            <Icon className={styles.tabIcon} size={20} strokeWidth={1.7} aria-hidden="true" />
            <span className={styles.tabText}>
              <span className={styles.tabName}>{m.name}</span>
              <span className={styles.tabShort}>{m.short}</span>
            </span>
          </button>
          );
        })}
      </div>

      <div id="module-panel" role="tabpanel" aria-labelledby={`tab-${mod.id}`} className={styles.panel}>
        <div className={styles.frame}>
          <Preview />
        </div>
        <p className={styles.value}>{mod.value}</p>
      </div>
    </div>
  );
}
