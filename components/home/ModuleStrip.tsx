"use client";

import { MODULE_ICONS, OPEN_MODULE_EVENT } from "@/lib/module-icons";
import styles from "./ModuleStrip.module.css";

const STRIP = [
  { id: "inventory", name: "Inventory" },
  { id: "customers", name: "Customers" },
  { id: "sales", name: "Price list and offers" },
  { id: "deliveries", name: "Deliveries" },
  { id: "suppliers", name: "Suppliers" },
  { id: "finance", name: "Payments and finance" },
  { id: "dashboard", name: "Dashboards" },
  { id: "smart-ordering", name: "Smart Ordering" },
];

/** Everything Numera covers, as icons. Each opens that module in the explorer. */
export function ModuleStrip() {
  const open = (id: string) => {
    window.dispatchEvent(new CustomEvent(OPEN_MODULE_EVENT, { detail: id }));
    document.getElementById("explore")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  return (
    <nav aria-label="What Numera covers" className={styles.strip}>
      <ul className="container">
        {STRIP.map(({ id, name }) => {
          const Icon = MODULE_ICONS[id];
          return (
            <li key={id}>
              <a
                href="#explore"
                onClick={(e) => {
                  e.preventDefault();
                  open(id);
                }}
              >
                <span className={styles.icon}>
                  <Icon size={22} strokeWidth={1.6} aria-hidden="true" />
                </span>
                <span>{name}</span>
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
