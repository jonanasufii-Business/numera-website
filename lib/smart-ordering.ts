import type { AnalysisDays, Product } from "@/content/demo-data";

/**
 * SIMPLIFIED, ILLUSTRATIVE version of Numera's Smart ordering for the
 * marketing demo, using the same inputs the app shows:
 *   - Sales analysis (days): the window used to measure average daily sales
 *   - Coverage (days): how many days of sales the next order should cover
 *   - Threshold: the minimum available quantity per product
 * Suggested order = what's needed for the coverage period (never less than the
 * threshold) minus what's available, rounded up. The real engine may weigh
 * further factors and settings.
 */

export type StockStatus = "out" | "below" | "healthy" | "overstock";

export type Suggestion = {
  product: Product;
  pace: number; // average units sold per day
  available: number; // on hand minus reserved, never below 0
  daysOfCover: number;
  need: number; // max(pace × coverage, threshold)
  quantity: number; // suggested order
  status: StockStatus;
  rank: number;
};

export type PlanSettings = {
  coverageDays: number;
  analysisDays: AnalysisDays;
};

export const DEFAULT_PLAN: PlanSettings = { coverageDays: 30, analysisDays: 30 };
export const OVERSTOCK_DAYS = 120;

export function suggest(product: Product, settings: PlanSettings = DEFAULT_PLAN): Suggestion {
  const pace = product.sold[settings.analysisDays] / settings.analysisDays;
  const available = Math.max(0, product.onHand - product.reserved);
  const daysOfCover = pace > 0 ? available / pace : Infinity;
  const need = Math.max(pace * settings.coverageDays, product.threshold);

  let status: StockStatus;
  let rank: number;
  if (available <= 0) {
    status = "out";
    rank = 0;
  } else if (available < product.threshold) {
    status = "below";
    rank = 1;
  } else if (daysOfCover > OVERSTOCK_DAYS) {
    status = "overstock";
    rank = 3;
  } else {
    status = "healthy";
    rank = 2;
  }

  const quantity = status === "out" || status === "below" ? Math.ceil(need - available - 1e-9) : 0;
  return { product, pace, available, daysOfCover, need, quantity, status, rank };
}

export const statusLabel: Record<StockStatus, string> = {
  out: "Out of stock",
  below: "Below threshold",
  healthy: "Healthy",
  overstock: "Overstock",
};

export const statusTone: Record<StockStatus, "alert" | "warn" | "ok" | "neutral"> = {
  out: "alert",
  below: "warn",
  healthy: "ok",
  overstock: "neutral",
};
