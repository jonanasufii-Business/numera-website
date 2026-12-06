"use client";

import { useId, useMemo, useState } from "react";
import { formatNumber, products } from "@/content/demo-data";
import { track } from "@/lib/analytics";
import {
  BUSY_SEASON_FACTOR,
  OVERSTOCK_DAYS,
  statusLabel,
  statusTone,
  suggest,
  type StockStatus,
  type Suggestion,
} from "@/lib/smart-ordering";
import styles from "./SmartOrdering.module.css";

/**
 * Interactive, illustrative Smart Ordering demo:
 * a stock health map of the whole catalogue plus a reorder list where every
 * suggested quantity explains itself. Simplified logic; invented data.
 */

/* A deterministic "catalogue" for the health map (illustrative). */
const MAP_ITEMS = (() => {
  const names = [
    "Porcelain 60×60 Beige", "Porcelain 60×60 Grey", "Porcelain 120×60 Stone", "Wall tile 30×60 White", "Wall tile 25×40 Sand",
    "Mosaic 30×30 Marble", "Terrace tile 40×40", "Wood-look plank 20×120", "Tile adhesive C2TE", "Tile adhesive C1",
    "Flexible adhesive S1", "Grout 5 kg Grey", "Grout 5 kg White", "Epoxy grout 2 kg", "Silicone, white",
    "Waterproofing kit", "Primer 5 L", "Leveling clips", "Tile spacers 2 mm", "Edge trim, aluminium",
    "Shower mixer, chrome", "Basin mixer, chrome", "Wall-hung WC", "Concealed cistern", "WC seat, soft-close",
    "Washbasin 60 cm", "Vanity unit 80 cm", "Shower tray 90×90", "Shower screen 90 cm", "Linear drain 80 cm",
    "Bath panel", "Towel radiator", "Mirror cabinet", "Floor drain", "Kitchen sink, steel",
    "Cement 25 kg", "Plaster 30 kg", "Insulation board", "Drywall screws", "Construction foam",
  ];
  let seed = 7;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return names.map((name, i) => {
    const r = rand();
    const lead = [3, 5, 7, 10, 14][Math.floor(rand() * 5)];
    // skew toward healthy, with a few problems and a few overstocks
    const days = i === 20 ? 0 : r < 0.12 ? rand() * lead : r < 0.3 ? lead + rand() * 10 : r > 0.9 ? 95 + rand() * 200 : lead + 16 + rand() * 50;
    return { name, lead, days };
  });
})();

function mapStatus(days: number, lead: number, coverage: number): StockStatus {
  if (days <= 0) return "out";
  if (days < lead) return "urgent";
  if (days < lead + coverage) return "soon";
  if (days > OVERSTOCK_DAYS) return "overstock";
  return "healthy";
}

const ORDER: StockStatus[] = ["out", "urgent", "soon", "healthy", "overstock"];

export function SmartOrdering() {
  const [coverage, setCoverage] = useState(14);
  const [busy, setBusy] = useState(false);
  const [open, setOpen] = useState<string | null>("p1");
  const [hovered, setHovered] = useState<number | null>(null);
  const [drafts, setDrafts] = useState<string | null>(null);
  const sliderId = useId();

  const rows = useMemo(
    () => products.map((p) => suggest(p, { coverageDays: coverage, busySeason: busy })).sort((a, b) => a.rank - b.rank),
    [coverage, busy],
  );

  const map = useMemo(
    () =>
      MAP_ITEMS.map((m) => {
        const days = busy ? m.days / BUSY_SEASON_FACTOR : m.days;
        return { ...m, days, status: mapStatus(days, m.lead, coverage) };
      }),
    [coverage, busy],
  );

  const counts = ORDER.map((s) => ({ s, n: map.filter((m) => m.status === s).length }));
  const toOrder = rows.filter((r) => r.quantity > 0);
  const supplierCount = new Set(toOrder.map((r) => r.product.supplier)).size;
  const focus = hovered !== null ? map[hovered] : null;

  const groupDrafts = () => {
    const g: Record<string, number> = {};
    toOrder.forEach((r) => (g[r.product.supplier] = (g[r.product.supplier] ?? 0) + 1));
    const list = Object.entries(g).map(([s, n]) => `${s} (${n} ${n === 1 ? "item" : "items"})`);
    setDrafts(list.length ? `Draft purchase orders ready for review: ${list.join(", ")}. In this demo nothing is sent.` : "Nothing to order right now.");
    track("smart_ordering_drafts");
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.controls}>
        <div className={styles.slider}>
          <label htmlFor={sliderId}>Keep enough stock for</label>
          <input
            id={sliderId}
            type="range"
            min={7}
            max={30}
            step={1}
            value={coverage}
            onChange={(e) => {
              setCoverage(Number(e.target.value));
              setDrafts(null);
            }}
          />
          <output htmlFor={sliderId} className="tnum">
            {coverage} days
          </output>
        </div>
        <button
          type="button"
          className={styles.toggle}
          aria-pressed={busy}
          onClick={() => {
            setBusy((b) => !b);
            setDrafts(null);
            track("smart_ordering_season");
          }}
        >
          <span className={styles.switch} aria-hidden="true" />
          Busy season (+30% sales)
        </button>
        <span className="demo-flag">Illustrative data and simplified logic</span>
      </div>

      <div className={styles.grid}>
        {/* Stock health map */}
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3>Stock health</h3>
            <span className="tnum">{map.length} products</span>
          </div>
          <ul className={styles.map} aria-label="Stock health of all products" onMouseLeave={() => setHovered(null)}>
            {map.map((m, i) => (
              <li key={m.name}>
              <button
                type="button"
                className={styles.tile}
                data-status={m.status}
                aria-label={`${m.name}: ${statusLabel[m.status]}`}
                onMouseEnter={() => setHovered(i)}
                onFocus={() => setHovered(i)}
                onBlur={() => setHovered(null)}
              />
              </li>
            ))}
          </ul>
          <p className={styles.mapCaption} aria-live="polite">
            {focus ? (
              <>
                <strong>{focus.name}</strong>: {statusLabel[focus.status].toLowerCase()},{" "}
                {focus.days <= 0 ? "no stock left" : `about ${formatNumber(focus.days)} days of stock`}, supplier delivers in{" "}
                {focus.lead} days.
              </>
            ) : (
              "Point at a square to see the product."
            )}
          </p>
          <ul className={styles.legend}>
            {counts.map(({ s, n }) => (
              <li key={s} data-status={s}>
                <i aria-hidden="true" />
                {statusLabel[s]} <span className="tnum">{n}</span>
              </li>
            ))}
          </ul>
        </div>

        {/* Reorder list */}
        <div className={styles.card}>
          <div className={styles.cardHead}>
            <h3>Suggested orders</h3>
            <span>Select a product to see why</span>
          </div>
          <ul className={styles.list}>
            {rows.map((r) => (
              <ReorderRow
                key={r.product.id}
                s={r}
                coverage={coverage}
                busy={busy}
                open={open === r.product.id}
                onToggle={() => setOpen(open === r.product.id ? null : r.product.id)}
              />
            ))}
          </ul>
          <div className={styles.footer}>
            <span>
              {toOrder.length
                ? `${toOrder.length} products to order from ${supplierCount} ${supplierCount === 1 ? "supplier" : "suppliers"}`
                : "Nothing to order right now"}
            </span>
            <button type="button" className="btn btn--small" onClick={groupDrafts}>
              Group into supplier orders
            </button>
          </div>
          <p className={styles.drafts} aria-live="polite">
            {drafts}
          </p>
        </div>
      </div>
    </div>
  );
}

function ReorderRow({
  s,
  coverage,
  busy,
  open,
  onToggle,
}: {
  s: Suggestion;
  coverage: number;
  busy: boolean;
  open: boolean;
  onToggle: () => void;
}) {
  const p = s.product;
  const dec = p.pack % 1 ? 1 : 0;
  const n = (x: number) => formatNumber(x, 1);
  const cover = s.daysOfCover <= 0 ? "no stock free" : `${n(s.daysOfCover)} days of stock`;
  const qty = s.quantity > 0 ? `${formatNumber(s.quantity, dec)} ${p.unit}` : "—";
  const packs = s.quantity > 0 && p.packLabel ? `${s.packs} ${p.packLabel}` : null;
  const width = Math.max(3, Math.min(100, (Math.max(0, s.daysOfCover) / (p.leadTime + coverage)) * 100));
  const panelId = `why-${p.id}`;

  let why: React.ReactNode;
  if (s.quantity > 0) {
    why = (
      <ol className={styles.steps}>
        <li>
          Sells about <b>{n(s.pace)} {p.unit} a day</b>
          {busy ? " (busy season +30%)" : ""}.
        </li>
        <li>
          {p.supplier} delivers in <b>{p.leadTime} days</b>, and you want <b>{coverage} days</b> of stock after that.
        </li>
        <li>
          {n(s.pace)} × {p.leadTime + coverage} days{p.reserved ? ` + ${n(p.reserved)} reserved for customers` : ""} ={" "}
          <b>
            {formatNumber(s.target)} {p.unit} needed
          </b>
          .
        </li>
        <li>
          You have {formatNumber(p.onHand)} on hand, so order{" "}
          <b>
            {qty}
            {packs ? ` (${packs})` : ""}
          </b>
          {p.pack > 1 || dec ? `, rounded up to full ${p.packLabel ?? `packs of ${p.pack}`}` : ""}.
        </li>
      </ol>
    );
  } else if (s.status === "overstock") {
    why = <p>About {formatNumber(s.daysOfCover)} days of stock at the current pace. Nothing to order; consider promoting it or pausing purchases.</p>;
  } else {
    why = (
      <p>
        {cover}, more than the {p.leadTime}-day delivery time plus your {coverage}-day target. Nothing to order today.
      </p>
    );
  }

  return (
    <li className={styles.row} data-open={open}>
      <button type="button" className={styles.rowButton} aria-expanded={open} aria-controls={panelId} onClick={onToggle}>
        <span className={styles.rowMain}>
          <span className={styles.rowName}>{p.name}</span>
          <span className={styles.rowMeta}>
            {cover}
            <span className={styles.meter} aria-hidden="true">
              <i style={{ width: `${width}%` }} data-tone={statusTone[s.status]} />
            </span>
          </span>
        </span>
        <span className={`status status--${statusTone[s.status]}`}>{statusLabel[s.status]}</span>
        <span className={styles.qty}>
          <span className="tnum">{qty}</span>
          {packs && <span className={styles.packs}>{packs}</span>}
        </span>
      </button>
      <div id={panelId} className={styles.why} hidden={!open}>
        {why}
      </div>
    </li>
  );
}
