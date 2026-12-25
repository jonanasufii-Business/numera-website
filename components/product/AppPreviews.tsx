/**
 * Illustrative replicas of real Numera screens, restyled in the website
 * palette. Layouts follow the application; every name and number is invented
 * (see content/demo-data.ts). No real customer records are used.
 */
import {
  ArrowLeft,
  ChartNoAxesColumn,
  CircleCheck,
  Download,
  FileSpreadsheet,
  FileText,
  History,
  Landmark,
  Package,
  Pencil,
  Plus,
  Search,
  TrendingUp,
  Truck,
  Users,
  Wallet,
} from "lucide-react";
import { eurToMkd, formatNumber, products } from "@/content/demo-data";
import { DEFAULT_PLAN, statusLabel, statusTone, suggest } from "@/lib/smart-ordering";
import { AppWindow } from "./AppWindow";
import ui from "./appui.module.css";

const eur = (n: number, d = 2) =>
  `${n < 0 ? "-" : ""}€${new Intl.NumberFormat("en-US", { minimumFractionDigits: d, maximumFractionDigits: d }).format(Math.abs(n))}`;
const mkd = (n: number) => `${new Intl.NumberFormat("en-US", { maximumFractionDigits: 0 }).format(n * eurToMkd)} MKD`;
const qty = (n: number, unit: string) => `${formatNumber(n, n % 1 ? 2 : 0)} ${unit}`;

function Pill({ tone, children, outline }: { tone?: string; children: React.ReactNode; outline?: boolean }) {
  return (
    <span className={`${ui.pill} ${outline ? ui.pillOutline : ""}`} data-tone={tone}>
      {children}
    </span>
  );
}

/** Smooth area chart from a list of values, scaled into a 300×100 box. */
function Area({ series }: { series: Array<{ values: number[]; color: string; fill?: boolean }> }) {
  const max = Math.max(...series.flatMap((s) => s.values)) * 1.1;
  const path = (values: number[]) => {
    const step = 300 / (values.length - 1);
    const pts = values.map((v, i) => [i * step, 100 - (v / max) * 92]);
    return pts.reduce((d, [x, y], i) => {
      if (i === 0) return `M${x},${y}`;
      const [px, py] = pts[i - 1];
      const cx = (px + x) / 2;
      return `${d} C${cx},${py} ${cx},${y} ${x},${y}`;
    }, "");
  };
  return (
    <svg viewBox="0 0 300 100" preserveAspectRatio="none" className={ui.chart} aria-hidden="true">
      {[25, 50, 75].map((y) => (
        <line key={y} x1="0" x2="300" y1={y} y2={y} stroke="rgba(29,29,27,0.07)" strokeDasharray="3 3" />
      ))}
      {series.map((s, i) => (
        <g key={i}>
          {s.fill && <path d={`${path(s.values)} L300,100 L0,100 Z`} fill={s.color} opacity="0.12" />}
          <path d={path(s.values)} fill="none" stroke={s.color} strokeWidth="1.8" vectorEffect="non-scaling-stroke" />
        </g>
      ))}
    </svg>
  );
}

function Kpi({
  label,
  value,
  note,
  tone,
  Icon,
}: {
  label: string;
  value: string;
  note?: React.ReactNode;
  tone?: "ok" | "alert" | "warn" | "bronze";
  Icon?: React.ComponentType<{ size?: number }>;
}) {
  return (
    <div className={ui.card}>
      <div className={ui.kLabel}>
        <span>{label}</span>
        {Icon && <Icon size={13} />}
      </div>
      <div className={`${ui.kValue} ${tone ? ui[tone] : ""}`}>{value}</div>
      {note && <div className={ui.kNote}>{note}</div>}
    </div>
  );
}

/* ---------------------------------------------------------------- */

export function AppDashboard() {
  const revenue = [380, 1240, 5200, 640, 2100, 4380, 900, 1500, 2600, 1100, 3200, 1900, 2400, 760];
  const collected = [300, 980, 4100, 1500, 1800, 3900, 1300, 1200, 2300, 1500, 2700, 2100, 1900, 1100];
  const aging = [
    ["0-30 d", 4210],
    ["31-60 d", 1860],
    ["61-90 d", 940],
    ["90+ d", 610],
  ] as const;
  const maxAging = Math.max(...aging.map((a) => a[1]));
  return (
    <AppWindow active="dashboard" title="Dashboard" subtitle="Management overview">
      <div className={ui.kpis}>
        <Kpi label="Revenue" value={eur(18420.5)} tone="bronze" Icon={TrendingUp} note={<span className={ui.ok}>↗ 12.4% vs previous period</span>} />
        <Kpi label="Collected" value={eur(15960.35)} tone="ok" Icon={Wallet} note={<span className={ui.ok}>↗ 8.1% vs previous period</span>} />
        <Kpi label="Net cash flow" value={eur(6214.8)} tone="ok" Icon={ChartNoAxesColumn} note="Inflows: €16.0k · Outflows: €9.7k" />
        <Kpi label="Profit (estimate)" value={eur(5322.1)} tone="ok" Icon={CircleCheck} note="Gross margin: 28.9%" />
      </div>
      <div className={`${ui.grid} ${ui.cols2}`}>
        <div className={ui.card}>
          <div className={ui.cardTitle}>Revenue trend</div>
          <div className={ui.cardSub}>Inflows · Outflows</div>
          <Area
            series={[
              { values: collected, color: "#3f6b4b", fill: true },
              { values: revenue, color: "#96734d" },
            ]}
          />
          <div className={ui.legend}>
            <span>
              <i style={{ background: "#96734d" }} />
              Revenue
            </span>
            <span>
              <i style={{ background: "#3f6b4b" }} />
              Collected
            </span>
          </div>
        </div>
        <div className={ui.card}>
          <div className={ui.cardTitle}>Receivables aging</div>
          <div className={ui.cardSub}>{eur(7620)} receivables</div>
          {aging.map(([label, v]) => (
            <div key={label} className={ui.barRow}>
              <span>{label}</span>
              <span className={ui.track}>
                <i style={{ width: `${(v / maxAging) * 100}%` }} />
              </span>
              <span className={ui.num}>{eur(v)}</span>
            </div>
          ))}
        </div>
      </div>
    </AppWindow>
  );
}

export function AppProducts() {
  return (
    <AppWindow
      active="products"
      title="Products"
      subtitle="Manage your products"
      action={
        <span className={ui.btnDark}>
          <Plus size={12} /> New product
        </span>
      }
    >
      <div className={ui.row}>
        <span className={ui.input}>
          <Search size={12} /> Search by code or name…
        </span>
        <span className={`${ui.input} ${ui.hideSm}`} style={{ flex: "0 0 140px" }}>
          All — Category
        </span>
      </div>
      <div className={ui.tableWrap}>
        <table className={ui.table}>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Category</th>
              <th className={ui.num}>Selling price EUR</th>
              <th className={ui.num}>Stock</th>
              <th className={ui.num}>Reserved</th>
              <th className={ui.num}>Available</th>
              <th className={ui.num}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {products.map((p) => {
              const s = suggest(p);
              return (
                <tr key={p.id}>
                  <td className={`${ui.mono} ${ui.bronze}`}>{p.code}</td>
                  <td className={ui.strong}>{p.name}</td>
                  <td>
                    {p.category}
                    {p.variant && <span className={ui.sub}>{p.variant}</span>}
                  </td>
                  <td className={`${ui.num} ${ui.mono}`}>{p.price.toFixed(2)} €</td>
                  <td className={ui.num}>
                    <Pill outline>{qty(p.onHand, p.unit)}</Pill>
                  </td>
                  <td className={ui.num}>{p.reserved ? qty(p.reserved, p.unit) : "—"}</td>
                  <td className={ui.num}>
                    <Pill tone={s.status === "out" ? "alert" : s.status === "below" ? "warn" : "ok"}>{qty(s.available, p.unit)}</Pill>
                  </td>
                  <td className={ui.num} style={{ color: "var(--text-3)" }}>
                    <History size={13} style={{ display: "inline", marginRight: 8 }} />
                    <Pencil size={13} style={{ display: "inline" }} />
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppWindow>
  );
}

export function AppClientStatement() {
  const rows = [
    { month: "December 2026" },
    { date: "04/12/2026", type: "Payment", tone: "ok", no: "PAY-2026-0412", debit: 0, credit: 600, balance: 1286.4, status: "" },
    { date: "02/12/2026", type: "Delivery note", tone: "bronze", no: "DN-2026-0812", debit: 0, credit: 0, balance: 1886.4, status: "In progress" },
    { date: "01/12/2026", type: "Reservation", tone: "warn", no: "RES-2026-0231", debit: 1296, credit: 0, balance: 1886.4, status: "Completed", sub: "To deliver: 432.00 €" },
    { month: "November 2026" },
    { date: "24/11/2026", type: "Invoice", tone: "dark", no: "INV-2026-0388", debit: 590.4, credit: 0, balance: 590.4, status: "Unpaid" },
    { date: "18/11/2026", type: "Return", tone: undefined, no: "RN-2026-0041", debit: 0, credit: 86.4, balance: 0, status: "Completed" },
  ] as const;
  return (
    <AppWindow active="clients" title="Vardar Build DOOEL" subtitle="Skopje · 070 000 000">
      <div className={ui.kpis}>
        <Kpi label="TOTAL INVOICED" value="4,812.00 €" note={mkd(4812)} />
        <Kpi label="TOTAL PAID" value="3,525.60 €" tone="ok" note={mkd(3525.6)} />
        <Kpi label="CURRENT DEBT" value="1,286.40 €" tone="alert" note={mkd(1286.4)} />
        <Kpi label="RESERVED" value="432.00 €" tone="warn" note={mkd(432)} />
        <Kpi label="LAST ACTIVITY" value="04/12/2026" />
      </div>
      <div className={ui.row}>
        <Pill tone="dark">All</Pill>
        {["Reservation", "Delivery note", "Invoice", "Payment", "Return"].map((x) => (
          <span key={x} className={ui.btn}>
            {x}
          </span>
        ))}
        <span className={ui.spacer} />
        <span className={`${ui.btn} ${ui.hideSm}`}>
          <FileSpreadsheet size={12} /> Export to Excel
        </span>
        <span className={ui.btnDark}>
          <FileText size={12} /> Detailed statement
        </span>
      </div>
      <div className={ui.tableWrap}>
        <table className={`${ui.table} ${ui.tight}`} style={{ minWidth: 600 }}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Number</th>
              <th className={ui.num}>Debit</th>
              <th className={ui.num}>Credit</th>
              <th className={ui.num}>Balance</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r, i) =>
              "month" in r ? (
                <tr key={i}>
                  <td colSpan={7} style={{ background: "var(--ivory)", fontSize: 10, color: "var(--text-3)", fontWeight: 600, letterSpacing: "0.04em" }}>
                    {r.month.toUpperCase()}
                  </td>
                </tr>
              ) : (
                <tr key={i}>
                  <td>{r.date}</td>
                  <td>
                    <Pill tone={r.tone}>{r.type}</Pill>
                  </td>
                  <td className={ui.mono}>
                    {r.no}
                    {"sub" in r && <span className={ui.sub}>{r.sub}</span>}
                  </td>
                  <td className={ui.num}>{r.debit ? `${r.debit.toFixed(2)} €` : "–"}</td>
                  <td className={`${ui.num} ${ui.ok}`}>{r.credit ? `${r.credit.toFixed(2)} €` : "–"}</td>
                  <td className={`${ui.num} ${r.balance ? ui.alert : ""}`}>
                    {r.balance.toFixed(2)} €<span className={ui.sub}>{mkd(r.balance)}</span>
                  </td>
                  <td>{r.status && <Pill tone={r.status === "Completed" ? "ok" : r.status === "Unpaid" ? "alert" : "bronze"}>{r.status}</Pill>}</td>
                </tr>
              ),
            )}
          </tbody>
        </table>
      </div>
    </AppWindow>
  );
}

export function AppPriceList() {
  const rows = [
    { name: "Alba Beige — 60x60 · Half Mat", cat: "Tiles", unit: "m²", std: 18, disc: 20, avail: "133 m²", tone: "ok" },
    { name: "Stone Grey — 120x60 · Mat", cat: "Tiles", unit: "m²", std: 22, disc: 15, avail: "0 m²", tone: "alert" },
    { name: "Tile adhesive C2TE 25 kg", cat: "Tile Application Materials", unit: "pak", std: 9.5, disc: 10, avail: "8 pak", tone: "warn" },
    { name: "Thermostatic shower mixer", cat: "Sanitary", unit: "pcs", std: 145, disc: 12.5, avail: "0 pcs", tone: "alert" },
    { name: "Wall tile 30x60 · Glossy", cat: "Tiles", unit: "m²", std: 14, disc: 30, avail: "220 m²", tone: "ok" },
  ];
  return (
    <AppWindow
      active="price-list"
      title="Price list and offers"
      subtitle="Quickly generate wholesale prices and offers"
      action={<span className={ui.btn}>View offers</span>}
    >
      <div className={ui.tabs}>
        {["Price list", "Calculator", "Create offer", "Calculator 120x60", "Discount rules", "Prices by product"].map((x, i) => (
          <span key={x} data-active={i === 0}>
            {x}
          </span>
        ))}
      </div>
      <div className={ui.row}>
        <span className={ui.input}>
          <Search size={12} /> Search product…
        </span>
        <span className={`${ui.input} ${ui.hideSm}`} style={{ flex: "0 0 110px" }}>
          All
        </span>
        <span className={ui.hideSm} style={{ fontSize: 10, color: "var(--text-3)" }}>
          Simulation quantity
        </span>
        <span className={`${ui.input} ${ui.hideSm}`} style={{ flex: "0 0 60px", minWidth: 0, color: "var(--charcoal)" }}>
          60
        </span>
      </div>
      <div className={ui.tableWrap}>
        <table className={ui.table}>
          <thead>
            <tr>
              <th>Product</th>
              <th>Category</th>
              <th>Unit</th>
              <th className={ui.num}>Standard</th>
              <th className={ui.num}>Discount</th>
              <th className={ui.num}>Wholesale</th>
              <th className={ui.num}>Available</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const w = r.std * (1 - r.disc / 100);
              return (
                <tr key={r.name}>
                  <td className={ui.strong}>{r.name}</td>
                  <td>{r.cat}</td>
                  <td>{r.unit}</td>
                  <td className={ui.num}>
                    {r.std.toFixed(2).replace(".", ",")} €<span className={ui.sub}>≈ {mkd(r.std)}</span>
                  </td>
                  <td className={ui.num}>
                    <Pill tone="ok">−{r.disc}%</Pill>
                  </td>
                  <td className={ui.num}>
                    <span className={ui.pillOutline} style={{ display: "inline-block", padding: "3px 10px", borderRadius: 6, fontWeight: 600 }}>
                      {w.toFixed(2)}
                    </span>{" "}
                    €<span className={ui.sub}>≈ {mkd(w)}</span>
                  </td>
                  <td className={ui.num}>
                    <Pill tone={r.tone}>{r.avail}</Pill>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppWindow>
  );
}

export function AppSupplierHistory() {
  const rows = [
    { date: "02.12.2026", type: "Payment", no: "02122026", desc: "Payment (02122026)", purchase: 0, payment: 3000, balance: 0 },
    { date: "28.11.2026", type: "Purchase", no: "PI-554", desc: "Purchase PI-554", purchase: 3000, payment: 0, balance: 3000 },
    { date: "21.11.2026", type: "Payment", no: "21112026", desc: "Payment (21112026)", purchase: 0, payment: 1240.5, balance: 0 },
    { date: "14.11.2026", type: "Purchase", no: "PI-541", desc: "Purchase PI-541", purchase: 1240.5, payment: 0, balance: 1240.5 },
  ];
  return (
    <AppWindow
      active="suppliers"
      title="Kerama Import"
      subtitle="Supplier"
      action={
        <span className={ui.btnDark}>
          <CircleCheck size={12} /> Close balance (0.00)
        </span>
      }
    >
      <div className={ui.row}>
        <span className={ui.btn}>
          <ArrowLeft size={12} /> Back
        </span>
        <div className={ui.tabs}>
          {["Overview", "Purchases", "History"].map((x) => (
            <span key={x} data-active={x === "History"}>
              {x}
            </span>
          ))}
        </div>
      </div>
      <div className={ui.kpis}>
        <Kpi label="Total purchases" value={eur(28640.2)} note={mkd(28640.2)} />
        <Kpi label="Total paid" value={eur(28640.2)} tone="ok" note={mkd(28640.2)} />
        <Kpi label="Current debt" value={eur(0)} tone="ok" note="0 MKD" />
      </div>
      <div className={ui.row}>
        <span className={ui.input}>
          <Search size={12} /> Search by number or description…
        </span>
        <span className={`${ui.btn} ${ui.hideSm}`}>
          <FileSpreadsheet size={12} /> Export to Excel
        </span>
        <span className={`${ui.btn} ${ui.hideSm}`}>
          <Download size={12} /> Export PDF (€)
        </span>
        <span className={ui.btnDark}>
          <Download size={12} /> Export PDF (MKD)
        </span>
      </div>
      <div className={ui.tableWrap}>
        <table className={ui.table}>
          <thead>
            <tr>
              <th>Date</th>
              <th>Type</th>
              <th>Number</th>
              <th>Description</th>
              <th className={ui.num}>Purchase</th>
              <th className={ui.num}>Payment</th>
              <th className={ui.num}>Balance</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => (
              <tr key={r.date + r.type}>
                <td>{r.date}</td>
                <td>
                  <Pill tone={r.type === "Payment" ? "ok" : "bronze"}>{r.type}</Pill>
                </td>
                <td className={ui.mono}>{r.no}</td>
                <td>{r.desc}</td>
                <td className={ui.num}>
                  {r.purchase ? eur(r.purchase) : "–"}
                  {r.purchase > 0 && <span className={ui.sub}>{mkd(r.purchase)}</span>}
                </td>
                <td className={`${ui.num} ${ui.ok}`}>
                  {r.payment ? eur(r.payment) : "–"}
                  {r.payment > 0 && <span className={ui.sub}>{mkd(r.payment)}</span>}
                </td>
                <td className={`${ui.num} ${r.balance ? ui.alert : ""}`}>{eur(r.balance)}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </AppWindow>
  );
}

export function AppDeliveries() {
  const rows = [
    { no: "DLV-2026-0141", date: "08.12.2026", client: "Dita Ceramics", late: false, paid: true, amount: 1555.2 },
    { no: "DLV-2026-0142", date: "08.12.2026", client: "Vardar Build DOOEL", late: false, paid: false, amount: 864 },
    { no: "DLV-2026-0135", date: "07.12.2026", client: "Studio Linea Interiors", late: true, paid: false, amount: 1125 },
  ];
  return (
    <AppWindow
      active="deliveries"
      title="Order deliveries"
      subtitle="Plan and track daily deliveries"
      action={
        <span className={ui.btnDark}>
          <Plus size={12} /> New delivery
        </span>
      }
    >
      <div className={ui.row}>
        <span className={ui.input} style={{ flex: "0 1 260px" }}>
          Search…
        </span>
      </div>
      <div className={ui.tabs}>
        {["Today (3)", "All (5)", "Priority (1)", "Pending (12)", "History (148)"].map((x, i) => (
          <span key={x} data-active={i === 0}>
            {x}
          </span>
        ))}
      </div>
      <div className={`${ui.grid} ${ui.split}`}>
        <div className={ui.tableWrap}>
          <div className={ui.row} style={{ padding: "8px 10px", borderBottom: "1px solid var(--line)" }}>
            <span className={ui.strong}>Today&apos;s deliveries</span>
            <span className={ui.spacer} />
            <Pill tone="ok">3 ACTIVE</Pill>
          </div>
          <table className={`${ui.table} ${ui.tight}`} style={{ minWidth: 0 }}>
            <thead>
              <tr>
                <th>Number</th>
                <th>Client</th>
                <th>Status</th>
                <th>Payment</th>
                <th className={ui.num}>Amount</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.no}>
                  <td className={ui.mono}>
                    <b>{r.no}</b>
                    <span className={ui.sub}>{r.date}</span>
                  </td>
                  <td>{r.client}</td>
                  <td>{r.late ? <Pill tone="alert">Late</Pill> : <Pill>Scheduled</Pill>}</td>
                  <td>
                    <Pill tone={r.paid ? "ok" : "alert"}>{r.paid ? "Paid" : "Unpaid"}</Pill>
                  </td>
                  <td className={`${ui.num} ${ui.strong}`}>{r.amount.toFixed(2)} €</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <div className={ui.card} style={{ padding: 0, overflow: "hidden", display: "flex", flexDirection: "column" }}>
          <div className={ui.row} style={{ padding: "8px 10px", borderBottom: "1px solid var(--line)" }}>
            <Truck size={13} className={ui.bronze} />
            <span className={ui.strong}>Worker tasks</span>
            <span className={ui.spacer} />
            <span className={ui.bronze} style={{ fontSize: 10.5 }}>
              + Add task
            </span>
          </div>
          <ul className={ui.list} style={{ padding: "4px 10px", flex: 1 }}>
            {[
              ["Load DLV-0142 · Vardar Build", "Driver: Besnik"],
              ["Collect return, 16 pieces", "Warehouse: Marko"],
            ].map(([task, who]) => (
              <li key={task} style={{ justifyContent: "flex-start" }}>
                <span className={ui.check} />
                <span>
                  {task}
                  <span className={ui.sub}>{who}</span>
                </span>
              </li>
            ))}
          </ul>
          <div className={ui.row} style={{ background: "var(--charcoal)", color: "var(--ivory)", padding: "8px 10px", fontSize: 10.5 }}>
            Tasks in the list <span className={ui.spacer} />
            <b style={{ color: "var(--champagne)" }}>2</b>
          </div>
        </div>
      </div>
    </AppWindow>
  );
}

export function AppFinance() {
  const months = [24000, 61000, 58000, 47000, 39000, 52000, 63000, 34000, 18000];
  return (
    <AppWindow active="operational" title="Financial overview" subtitle="A complete picture of your business finances">
      <div className={ui.kpis} style={{ gridTemplateColumns: "repeat(auto-fit, minmax(min(170px, 100%), 1fr))" }}>
        <div className={`${ui.card} ${ui.cardAccent}`} data-tone="ok">
          <div className={ui.kLabel}>
            Received from clients <Landmark size={13} />
          </div>
          <div className={ui.kValue}>{eur(16020.4)}</div>
          <div className={ui.kNote}>This month</div>
        </div>
        <div className={`${ui.card} ${ui.cardAccent}`} data-tone="warn">
          <div className={ui.kLabel}>
            Clients owe us <Users size={13} />
          </div>
          <div className={ui.kValue}>{eur(9860.75)}</div>
          <div className={ui.kNote}>
            Unpaid invoices: 21 <Pill tone="alert">1 Overdue</Pill>
          </div>
        </div>
        <div className={`${ui.card} ${ui.cardAccent}`} data-tone="alert">
          <div className={ui.kLabel}>
            We owe (suppliers) <Wallet size={13} />
          </div>
          <div className={ui.kValue}>{eur(8990)}</div>
          <div className={ui.kNote}>Unpaid invoices: 14 · Paid this month: €5,524.00</div>
        </div>
        <div className={`${ui.card} ${ui.cardAccent}`}>
          <div className={ui.kLabel}>
            Inventory value <Package size={13} />
          </div>
          <div className={ui.kValue}>{eur(142380.9)}</div>
          <div className={ui.kNote}>
            412 products in stock <Pill>37 with low stock</Pill>
          </div>
        </div>
        <div className={`${ui.card} ${ui.cardAccent}`} data-tone="ok">
          <div className={ui.kLabel}>
            Profit this month <TrendingUp size={13} />
          </div>
          <div className={`${ui.kValue} ${ui.ok}`}>{eur(5322.1)}</div>
          <div className={ui.kNote}>Received − Paid to suppliers</div>
        </div>
        <div className={`${ui.card} ${ui.cardAccent}`} data-tone="warn">
          <div className={ui.kLabel}>
            Delivery notes without an invoice <Truck size={13} />
          </div>
          <div className={ui.kValue}>38</div>
          <div className={ui.kNote}>{eur(12640)} · Awaiting invoicing</div>
        </div>
      </div>
      <div className={ui.card}>
        <div className={ui.cardTitle}>Revenue by month</div>
        <Area series={[{ values: months, color: "#96734d", fill: true }]} />
        <div className={ui.legend} style={{ justifyContent: "space-between" }}>
          {["Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"].map((m) => (
            <span key={m}>{m}</span>
          ))}
        </div>
      </div>
    </AppWindow>
  );
}

export function AppSmartOrdering() {
  const rows = products.map((p) => suggest(p, DEFAULT_PLAN)).sort((a, b) => a.rank - b.rank || b.quantity - a.quantity);
  const out = rows.filter((r) => r.status === "out").length;
  const below = rows.filter((r) => r.status === "below").length;
  return (
    <AppWindow
      active="smart-ordering"
      title="Smart ordering"
      subtitle="Products to reorder based on stock, reservations and sales"
      action={
        <span className={ui.btnDark}>
          <Download size={12} /> Export Excel
        </span>
      }
    >
      <div className={ui.kpis}>
        <Kpi label="OUT OF STOCK" value={String(out)} tone="alert" />
        <Kpi label="BELOW THRESHOLD" value={String(below)} tone="warn" />
        <Kpi label="TOTAL TO REORDER" value={String(out + below)} />
      </div>
      <div className={ui.row} style={{ alignItems: "end" }}>
        <span className={ui.input}>
          <Search size={12} /> Search product, code, category…
        </span>
        <label className={ui.field}>
          Sales analysis (days)
          <span className={ui.input} style={{ minWidth: 90 }}>
            30
          </span>
        </label>
        <label className={ui.field}>
          Coverage (days)
          <span className={ui.input} style={{ minWidth: 90 }}>
            30
          </span>
        </label>
      </div>
      <div className={ui.tableWrap}>
        <table className={`${ui.table} ${ui.tight}`} style={{ minWidth: 640 }}>
          <thead>
            <tr>
              <th>Product</th>
              <th className={ui.num}>Stock</th>
              <th className={ui.num}>Res.</th>
              <th className={ui.num}>Avail.</th>
              <th className={ui.num}>Threshold</th>
              <th className={ui.num}>Sold 30d</th>
              <th className={ui.num}>Avg/day</th>
              <th className={ui.num}>Order</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {rows.map((s) => {
              const p = s.product;
              return (
                <tr key={p.id}>
                  <td className={ui.strong}>
                    {p.name}
                    <span className={ui.sub} style={{ fontWeight: 400 }}>
                      {p.code} · {p.category}
                    </span>
                  </td>
                  <td className={`${ui.num} ${ui.mono}`}>{qty(p.onHand, p.unit)}</td>
                  <td className={`${ui.num} ${ui.mono} ${p.reserved ? ui.warn : ""}`}>{p.reserved ? formatNumber(p.reserved, 2) : "–"}</td>
                  <td className={`${ui.num} ${ui.mono}`}>{qty(s.available, p.unit)}</td>
                  <td className={`${ui.num} ${ui.mono} ${ui.bronze}`}>{p.threshold}</td>
                  <td className={`${ui.num} ${ui.mono}`}>{formatNumber(p.sold[30], 1)}</td>
                  <td className={`${ui.num} ${ui.mono}`}>{formatNumber(s.pace, 2)}</td>
                  <td className={ui.num} style={{ fontWeight: 700, fontSize: 13 }}>
                    {s.quantity ? (
                      <>
                        {s.quantity} <span style={{ fontSize: 10, fontWeight: 400, color: "var(--text-3)" }}>{p.unit}</span>
                      </>
                    ) : (
                      "—"
                    )}
                  </td>
                  <td>
                    <Pill tone={statusTone[s.status]}>{statusLabel[s.status]}</Pill>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </AppWindow>
  );
}

export const APP_PREVIEWS = {
  dashboard: AppDashboard,
  inventory: AppProducts,
  customers: AppClientStatement,
  sales: AppPriceList,
  suppliers: AppSupplierHistory,
  deliveries: AppDeliveries,
  finance: AppFinance,
  "smart-ordering": AppSmartOrdering,
} as const;

export type PreviewKey = keyof typeof APP_PREVIEWS;

