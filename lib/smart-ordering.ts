import type { Product } from "@/content/demo-data";

/**
 * SIMPLIFIED, ILLUSTRATIVE replenishment logic for the marketing demo.
 * It explains the idea (sales pace, stock, reservations, delivery time,
 * coverage target) in a way a business owner can follow. The real Numera
 * Smart Ordering engine may weigh additional factors and settings.
 */

export type StockStatus = "out" | "urgent" | "soon" | "healthy" | "overstock";

export type Suggestion = {
  product: Product;
  pace: number; // units per day used in the calculation
  available: number; // on hand minus reserved
  daysOfCover: number;
  target: number; // units needed to cover lead time + coverage days + reservations
  quantity: number; // suggested order in product units, rounded to pack
  packs: number;
  status: StockStatus;
  rank: number;
};

export type PlanSettings = {
  coverageDays: number;
  busySeason: boolean;
};

export const BUSY_SEASON_FACTOR = 1.3;
export const OVERSTOCK_DAYS = 90;

export function suggest(product: Product, settings: PlanSettings): Suggestion {
  const pace = product.dailySales * (settings.busySeason ? BUSY_SEASON_FACTOR : 1);
  const available = product.onHand - product.reserved;
  const daysOfCover = pace > 0 ? available / pace : Infinity;
  const target = pace * (product.leadTime + settings.coverageDays) + product.reserved;
  const shortfall = target - product.onHand;
  const packs = shortfall > 0 ? Math.ceil(shortfall / product.pack - 1e-9) : 0;
  const quantity = packs * product.pack;

  let status: StockStatus;
  let rank: number;
  if (product.onHand <= 0) {
    status = "out";
    rank = 0;
  } else if (quantity > 0 && daysOfCover < product.leadTime) {
    status = "urgent";
    rank = 1;
  } else if (quantity > 0) {
    status = "soon";
    rank = 2;
  } else if (daysOfCover > OVERSTOCK_DAYS) {
    status = "overstock";
    rank = 4;
  } else {
    status = "healthy";
    rank = 3;
  }

  return { product, pace, available, daysOfCover, target, quantity, packs, status, rank };
}

export const statusLabel: Record<StockStatus, string> = {
  out: "Out of stock",
  urgent: "Order now",
  soon: "Order soon",
  healthy: "Healthy",
  overstock: "Overstock",
};

export const statusTone: Record<StockStatus, "alert" | "warn" | "ok" | "neutral"> = {
  out: "alert",
  urgent: "alert",
  soon: "warn",
  healthy: "ok",
  overstock: "neutral",
};
