"use client";

import { useId, useMemo, useState } from "react";
import { formatNumber, products, type AnalysisDays } from "@/content/demo-data";
import { track } from "@/lib/analytics";
import { OVERSTOCK_DAYS, statusLabel, statusTone, suggest, type StockStatus, type Suggestion } from "@/lib/smart-ordering";
import styles from "./SmartOrdering.module.css";

/**
 * Interactive, illustrative Smart Ordering demo using the same inputs as the
 * Numera app: sales analysis period, coverage days and a threshold per
 * product. A stock health map of the catalogue, plus a reorder list where
 * every suggested quantity explains itself. Simplified logic; invented data.
 */

/* A deterministic "catalogue" for the health map (illustrative). */
const MAP_ITEMS = (() => {
  const names = [
    "Alba Beige 60×60", "Stone Grey 120×60", "Porcelain 60×60 Grey", "Wall tile 30×60 White", "Wall tile 25×40 Sand",
    "Mosaic 30×30 Marble", "Terrace tile 40×40", "Wood-look plank 20×120", "Tile adhesive C2TE", "Tile adhesive C1",
    "Flexible adhesive S1", "Grout 5 kg Grey", "Grout 5 kg White", "Epoxy grout 2 kg", "Silicone, white",
    "Waterproofing kit", "Primer 5 L", "Leveling clips", "Tile spacers 2 mm", "Edge trim, aluminium",
    "Thermostatic shower mixer", "Basin mixer, chrome", "Wall-hung WC", "Concealed cistern", "WC seat, soft-close",
    "Washbasin 60 cm", "Vanity unit 80 cm", "Shower tray 90×90", "Shower screen 90 cm", "Linear drain 80 cm",
    "Bath panel", "Towel radiator", "Mirror cabinet", "Floor drain", "Kitchen sink, steel",
    "Cement 25 kg", "Plaster 30 kg", "Insulation board", "Drywall screws", "Construction foam",
  ];
  let seed = 11;
  const rand = () => {
    seed = (seed * 9301 + 49297) % 233280;
    return seed / 233280;
  };
  return names.map((name, i) => {
    const r = rand();
    const days = i === 1 || i === 20 ? 0 : r < 0.12 ? 0 : r < 0.3 ? 1 + rand() * 5 : r > 0.9 ? 130 + rand() * 200 : 12 + rand() * 80;
    const below = days > 0 && days < 7;
    return { name, days, below };
  });
})();

const PERIOD_FACTOR: Record<AnalysisDays, number> = { 30: 1, 60: 1.08, 90: 1.15 };

function mapStatus(days: number, below: boolean): StockStatus {
  if (days <= 0) return "out";
  if (below) return "below";
  if (days > OVERSTOCK_DAYS) return "overstock";
  return "healthy";
}

const ORDER: StockStatus[] = ["out", "below", "healthy", "overstock"];
const PERIODS: AnalysisDays[] = [30, 60, 90];

export function SmartOrdering() {
  const [coverage, setCoverage] = useState(30);
  const [analysis, setAnalysis] = useState<AnalysisDays>(30);
  const [open, setOpen] = useState<string | null>("p1");
  const [hovered, setHovered] = useState<number | null>(null);
  const [drafts, setDrafts] = useState<string | null>(null);
  const sliderId = useId();

  const rows = useMemo(
    () =>
      products
        .map((p) => suggest(p, { coverageDays: coverage, analysisDays: analysis }))
        .sort((a, b) => a.rank - b.rank || b.quantity - a.quantity),
    [coverage, analysis],
  );

  const map = useMemo(
    () =>
      MAP_ITEMS.map((m) => {
        const days = m.days * PERIOD_FACTOR[analysis];
        return { ...m, days, status: mapStatus(days, m.below) };
      }),
    [analysis],
  );

  const counts = ORDER.map((s) => ({ s, n: map.filter((m) => m.status === s).length }));
  const toOrder = rows.filter((r) => r.quantity > 0);
  const supplierCount = new Set(toOrder.map((r) => r.product.supplier)).size;
  const focus = hovered !== null ? map[hovered] : null;

  const groupDrafts = () => {
    const g: Record<string, number> = {};
    toOrder.forEach((r) => (g[r.product.supplier] = (g[r.product.supplier] ?? 0) + 1));
    const list = Object.entries(g).map(([s, n]) => `${s} (${n} ${n === 1 ? "item" : "items"})`);
    setDrafts(list.length ? `Order list ready per supplier: ${list.join(", ")}. In this demo nothing is sent.` : "Nothing to order right now.");
    track("smart_ordering_drafts");
  };

  return (
    <div className={styles.wrap}>
      <div className={styles.controls}>
        <div className={styles.slider}>
          <label htmlFor={sliderId}>Coverage</label>
          <input
            id={sliderId}
            type="range"
            min={7}
            max={60}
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
        <div className={styles.period} role="group" aria-label="Sales analysis period">
          <span>Sales analysis</span>
          {PERIODS.map((d) => (
            <button
              key={d}
              type="button"
              aria-pressed={analysis === d}
              onClick={() => {
                setAnalysis(d);
                setDrafts(null);
                track("smart_ordering_period", { days: d });
              }}
            >
              {d} days
            </button>
          ))}
        </div>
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
                {focus.days <= 0 ? "nothing available" : `about ${formatNumber(focus.days)} days of sales available`}.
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
                analysis={analysis}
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
              Group by supplier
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
  analysis,
  open,
  onToggle,
}: {
  s: Suggestion;
  coverage: number;
  analysis: AnalysisDays;
  open: boolean;
  onToggle: () => void;
}) {
  const p = s.product;
  const n = (x: number, d = 1) => formatNumber(x, d);
  const cover = s.available <= 0 ? "nothing available" : `${n(s.available, 2)} ${p.unit} available`;
  const qty = s.quantity > 0 ? `${formatNumber(s.quantity)} ${p.unit}` : "—";
  const width = Math.max(3, Math.min(100, (s.available / Math.max(s.need, 1)) * 100));
  const panelId = `why-${p.id}`;
  const usesThreshold = p.threshold > s.pace * coverage;

  let why: React.ReactNode;
  if (s.quantity > 0) {
    why = (
      <ol className={styles.steps}>
        <li>
          Sold <b>{n(p.sold[analysis])} {p.unit}</b> in the last {analysis} days, about <b>{n(s.pace, 2)} a day</b>.
        </li>
        <li>
          {usesThreshold ? (
            <>
              {coverage} days of sales would be {n(s.pace * coverage)} {p.unit}, but the threshold is <b>{p.threshold}</b>, so
              Numera plans for {p.threshold}.
            </>
          ) : (
            <>
              To cover <b>{coverage} days</b> you need {n(s.pace, 2)} × {coverage} = <b>{n(s.need)} {p.unit}</b>.
            </>
          )}
        </li>
        <li>
          {n(p.onHand, 2)} in stock{p.reserved ? `, ${n(p.reserved, 2)} reserved for customers` : ""}, so{" "}
          <b>
            {n(s.available, 2)} {p.unit} available
          </b>
          .
        </li>
        <li>
          Suggested order: <b>{qty}</b>.
        </li>
      </ol>
    );
  } else if (s.status === "overstock") {
    why = (
      <p>
        About {formatNumber(s.daysOfCover)} days of sales available at the current pace. Nothing to order; consider promoting
        it or pausing purchases.
      </p>
    );
  } else {
    why = (
      <p>
        {cover}, above the threshold of {p.threshold}. Nothing to order today.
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
        </span>
      </button>
      <div id={panelId} className={styles.why} hidden={!open}>
        {why}
      </div>
    </li>
  );
}
