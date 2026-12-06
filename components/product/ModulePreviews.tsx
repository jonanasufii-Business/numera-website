/**
 * Illustrative module screens built in HTML from content/demo-data.ts.
 * They show what each module does; they are not live data.
 * Replace or complement with approved product screenshots when available.
 */
import {
  customers,
  deliveries,
  formatEUR,
  formatNumber,
  products,
  suppliers,
  weeklySales,
} from "@/content/demo-data";
import { siteConfig } from "@/lib/config";
import { statusLabel, statusTone, suggest } from "@/lib/smart-ordering";
import styles from "./product.module.css";

const tone = (s: string) => `status status--${s}`;

export function DashboardPreview() {
  const max = Math.max(...weeklySales);
  const owed = customers.reduce((a, c) => a + c.balance, 0);
  const attention = products
    .map((p) => suggest(p, { coverageDays: 14, busySeason: false }))
    .filter((s) => s.rank <= 1);
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div className={styles.kpis}>
        <Kpi label="Sales this month" value={formatEUR(44250)} note="Invoiced, excl. VAT" />
        <Kpi label="Owed to you" value={formatEUR(owed)} note={`${customers.length} customers`} />
        <Kpi label="Deliveries today" value="3" note="1 partial" />
        <Kpi label="Open reservations" value="14" note="2 waiting for stock" />
      </div>
      <div className={styles.grid2}>
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            Weekly sales <span>last 8 weeks</span>
          </div>
          <div className={styles.bars} aria-hidden="true">
            {weeklySales.map((v, i) => (
              <div
                key={i}
                className={styles.bar}
                style={{ height: `${(v / max) * 100}%` }}
                data-current={i === weeklySales.length - 1}
              />
            ))}
          </div>
        </div>
        <div className={styles.panel}>
          <div className={styles.panelHead}>
            Needs attention <span>today</span>
          </div>
          <ul className={styles.rows}>
            {attention.map((s) => (
              <li key={s.product.id} className={styles.row}>
                <div className={styles.rowMain}>
                  <div className={styles.rowTitle}>{s.product.name}</div>
                  <div className={styles.rowMeta}>Reorder suggested</div>
                </div>
                <span className={tone(statusTone[s.status])}>{statusLabel[s.status]}</span>
              </li>
            ))}
            <li className={styles.row}>
              <div className={styles.rowMain}>
                <div className={styles.rowTitle}>Arben Construction</div>
                <div className={styles.rowMeta}>Invoice 21 days overdue</div>
              </div>
              <span className={tone("warn")}>{formatEUR(4320)}</span>
            </li>
          </ul>
        </div>
      </div>
    </div>
  );
}

export function InventoryPreview() {
  return (
    <div className={styles.tableWrap}>
      <table className={styles.table}>
        <thead>
          <tr>
            <th>Product</th>
            <th className={styles.num}>On hand</th>
            <th className={styles.num}>Reserved</th>
            <th className={styles.num}>Available</th>
          </tr>
        </thead>
        <tbody>
          {products.slice(0, 5).map((p) => {
            const available = p.onHand - p.reserved;
            return (
              <tr key={p.id}>
                <td>
                  <div style={{ fontWeight: 500 }}>{p.name}</div>
                  <div className={styles.rowMeta}>
                    {p.category}
                    {p.packLabel ? ` · ${p.pack} m² per box` : ""}
                  </div>
                </td>
                <td className={styles.num}>
                  {formatNumber(p.onHand)} {p.unit}
                </td>
                <td className={styles.num}>{formatNumber(p.reserved)}</td>
                <td className={styles.num}>
                  <span className={available <= 0 ? tone("alert") : available < p.dailySales * p.leadTime ? tone("warn") : undefined}>
                    {formatNumber(available)}
                  </span>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export function CustomerPreview() {
  const c = customers[0];
  return (
    <div className={styles.grid2}>
      <div className={styles.panel}>
        <div className={styles.panelHead}>
          {c.name} <span>{c.type}</span>
        </div>
        <ol className={styles.timeline}>
          <li><span>Offer OF-0371 sent</span><span className={styles.rowMeta}>18 Nov</span></li>
          <li><span>Reservation, €600 advance</span><span className={styles.rowMeta}>20 Nov</span></li>
          <li><span>Delivered 86.4 of 144 m²</span><span className={styles.rowMeta}>Today</span></li>
          <li><span>Invoice INV-1093, €1,555.20</span><span className={styles.rowMeta}>Today</span></li>
          <li><span>Payment €955.20</span><span className={styles.rowMeta}>Today</span></li>
        </ol>
      </div>
      <div className={styles.panel}>
        <div className={styles.panelHead}>
          Balances <span>all customers</span>
        </div>
        <ul className={styles.rows}>
          {customers.map((x) => (
            <li key={x.name} className={styles.row}>
              <div className={styles.rowMain}>
                <div className={styles.rowTitle}>{x.name}</div>
                <div className={styles.rowMeta}>
                  {x.overdueDays ? `${x.overdueDays} days overdue` : "Within terms"}
                </div>
              </div>
              <span className={styles.rowValue}>{formatEUR(x.balance)}</span>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
}

export function SalesPreview() {
  const docs = [
    { ref: "OF-0388", who: "Arben Construction", what: "Offer", amount: 6240, status: ["Accepted", "ok"] },
    { ref: "PF-0207", who: "Studio Linea Interiors", what: "Proforma invoice", amount: 1185, status: ["Awaiting payment", "warn"] },
    { ref: "INV-1093", who: "Dita Ceramics", what: "Invoice", amount: 1555.2, status: ["Paid", "ok"] },
    { ref: "OF-0390", who: "M. Petrovski", what: "Offer", amount: 860, status: ["Sent", "neutral"] },
  ] as const;
  return (
    <ul className={styles.rows}>
      {docs.map((d) => (
        <li key={d.ref} className={styles.row} style={{ gridTemplateColumns: "minmax(0,1fr) auto auto" }}>
          <div className={styles.rowMain}>
            <div className={styles.rowTitle}>
              {d.what} {d.ref}
            </div>
            <div className={styles.rowMeta}>{d.who}</div>
          </div>
          <span className={tone(d.status[1])}>{d.status[0]}</span>
          <span className={styles.rowValue} style={{ minWidth: 72 }}>
            {formatEUR(d.amount)}
          </span>
        </li>
      ))}
    </ul>
  );
}

export function SupplierPreview() {
  return (
    <div className={styles.grid2}>
      <div className={styles.panel}>
        <div className={styles.panelHead}>
          You owe suppliers <span>{formatEUR(suppliers.reduce((a, s) => a + s.owed, 0))}</span>
        </div>
        <ul className={styles.rows}>
          {suppliers.map((s) => (
            <li key={s.name} className={styles.row}>
              <div className={styles.rowMain}>
                <div className={styles.rowTitle}>{s.name}</div>
                <div className={styles.rowMeta}>Last purchase {s.lastPurchase}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div className={styles.rowValue}>{formatEUR(s.owed)}</div>
                <div className={styles.rowMeta}>{s.due === "paid" ? "Settled" : `Due ${s.due}`}</div>
              </div>
            </li>
          ))}
        </ul>
      </div>
      <div className={styles.panel}>
        <div className={styles.panelHead}>
          Kerama Import <span>history</span>
        </div>
        <ol className={styles.timeline}>
          <li><span>Purchase invoice PI-554</span><span className={styles.rowMeta}>28 Nov</span></li>
          <li><span>Received 312 m² into stock</span><span className={styles.rowMeta}>28 Nov</span></li>
          <li><span>Return: 4 damaged boxes</span><span className={styles.rowMeta}>30 Nov</span></li>
          <li><span>Payment €3,000</span><span className={styles.rowMeta}>2 Dec</span></li>
        </ol>
      </div>
    </div>
  );
}

export function DeliveriesPreview() {
  const toneFor: Record<string, string> = {
    Loaded: "ok",
    Scheduled: "neutral",
    Partial: "warn",
    "Waiting for stock": "alert",
  };
  return (
    <ul className={styles.rows}>
      {deliveries.map((d) => (
        <li key={d.ref} className={styles.row} style={{ gridTemplateColumns: "64px minmax(0,1fr) auto" }}>
          <span className="tnum" style={{ color: "var(--text-3)", fontSize: "0.8125rem" }}>
            {d.window.split("–")[0]}
          </span>
          <div className={styles.rowMain}>
            <div className={styles.rowTitle}>
              {d.customer} <span style={{ color: "var(--text-3)", fontWeight: 400 }}>{d.ref}</span>
            </div>
            <div className={styles.rowMeta}>{d.items}</div>
          </div>
          <span className={tone(toneFor[d.status])}>{d.status}</span>
        </li>
      ))}
    </ul>
  );
}

export function FinancePreview() {
  const expenses = [
    { label: "Salaries", value: 9800 },
    { label: "Transport and fuel", value: 1450 },
    { label: "Rent and utilities", value: 2100 },
    { label: "Other", value: 640 },
  ];
  const max = Math.max(...expenses.map((e) => e.value));
  return (
    <div style={{ display: "grid", gap: 12 }}>
      <div className={styles.kpis}>
        <Kpi label="Customers owe you" value={formatEUR(6705)} />
        <Kpi label="You owe suppliers" value={formatEUR(8990)} />
        <Kpi label="Received this month" value={formatEUR(38120)} />
      </div>
      <div className={styles.panel}>
        <div className={styles.panelHead}>
          Expenses <span>this month</span>
        </div>
        <ul className={styles.rows}>
          {expenses.map((e) => (
            <li key={e.label} className={styles.row} style={{ gridTemplateColumns: "minmax(0,140px) minmax(0,1fr) auto" }}>
              <span>{e.label}</span>
              <div className={styles.meter} aria-hidden="true">
                <i style={{ width: `${(e.value / max) * 100}%`, background: "var(--champagne)" }} />
              </div>
              <span className={styles.rowValue}>{formatEUR(e.value)}</span>
            </li>
          ))}
        </ul>
      </div>
      <p className={styles.note}>Operational reports for running the business. Not certified accounting or tax statements.</p>
    </div>
  );
}

export function SmartOrderingPreview() {
  const rows = products
    .map((p) => suggest(p, { coverageDays: 14, busySeason: false }))
    .sort((a, b) => a.rank - b.rank)
    .slice(0, 4);
  return (
    <div>
      <ul className={styles.rows}>
        {rows.map((s) => (
          <li key={s.product.id} className={styles.row} style={{ gridTemplateColumns: "minmax(0,1fr) auto auto" }}>
            <div className={styles.rowMain}>
              <div className={styles.rowTitle}>{s.product.name}</div>
              <div className={styles.rowMeta}>
                {s.daysOfCover <= 0 ? "No stock left" : `${formatNumber(s.daysOfCover, s.daysOfCover < 10 ? 1 : 0)} days of stock`}
              </div>
            </div>
            <span className={tone(statusTone[s.status])}>{statusLabel[s.status]}</span>
            <span className={styles.rowValue} style={{ minWidth: 80 }}>
              {s.quantity > 0 ? `${formatNumber(s.quantity, s.product.pack % 1 ? 1 : 0)} ${s.product.unit}` : "—"}
            </span>
          </li>
        ))}
      </ul>
      <p className={styles.note}>
        Based on recent sales, current stock, reservations and supplier delivery times
        {siteConfig.smartOrderingIsAI ? ", using Numera's AI recommendations." : "."}
      </p>
    </div>
  );
}

function Kpi({ label, value, note }: { label: string; value: string; note?: string }) {
  return (
    <div className={styles.kpi}>
      <div className={styles.kpiLabel}>{label}</div>
      <div className={styles.kpiValue}>{value}</div>
      {note && <div className={styles.kpiNote}>{note}</div>}
    </div>
  );
}
