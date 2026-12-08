"use client";

import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { AppFrame } from "@/components/product/AppFrame";
import {
  CustomerPreview,
  DashboardPreview,
  DeliveriesPreview,
  FinancePreview,
  InventoryPreview,
  SalesPreview,
  SmartOrderingPreview,
  SupplierPreview,
} from "@/components/product/ModulePreviews";
import { track } from "@/lib/analytics";
import { withViewTransition } from "@/lib/hooks";
import { MODULE_ICONS, OPEN_MODULE_EVENT } from "@/lib/module-icons";
import styles from "./ModuleExplorer.module.css";

const MODULES = [
  {
    id: "dashboard",
    name: "Dashboard",
    short: "The day at a glance",
    value: "Sales, money owed, deliveries and stock warnings on one screen, so you start the day knowing what needs you.",
    Preview: DashboardPreview,
  },
  {
    id: "inventory",
    name: "Inventory",
    short: "Stock you can trust",
    value: "On-hand, reserved and available quantities for every product, in pieces, square metres or boxes, with the full movement history.",
    Preview: InventoryPreview,
  },
  {
    id: "customers",
    name: "Customers",
    short: "Every customer's full story",
    value: "Offers, reservations, deliveries, invoices, payments and returns for each customer in one timeline, with balances always current.",
    Preview: CustomerPreview,
  },
  {
    id: "sales",
    name: "Sales",
    short: "Offers to invoices",
    value: "Create offers and quotations, turn accepted ones into reservations, proformas and invoices without retyping anything.",
    Preview: SalesPreview,
  },
  {
    id: "suppliers",
    name: "Suppliers",
    short: "What you owe, and to whom",
    value: "Purchases, supplier invoices, payments and returns per supplier, so you always know your obligations and when they're due.",
    Preview: SupplierPreview,
  },
  {
    id: "deliveries",
    name: "Deliveries",
    short: "Plan, dispatch, confirm",
    value: "Plan the day's deliveries, print dispatch notes and handle partial deliveries. Delivered goods leave stock automatically.",
    Preview: DeliveriesPreview,
  },
  {
    id: "finance",
    name: "Finance",
    short: "Where the money is",
    value: "Receivables, payables, payments, expenses and salaries brought together in clear operational reports.",
    Preview: FinancePreview,
  },
  {
    id: "smart-ordering",
    name: "Smart Ordering",
    short: "What to buy next",
    value: "Suggested purchase quantities based on recent sales, current stock, reservations and supplier delivery times.",
    Preview: SmartOrderingPreview,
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
        <AppFrame title={mod.name} className={styles.frame}>
          <div className={styles.previewBody}>
            <Preview />
          </div>
        </AppFrame>
        <p className={styles.value}>{mod.value}</p>
      </div>
    </div>
  );
}
