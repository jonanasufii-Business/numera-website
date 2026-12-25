/**
 * ILLUSTRATIVE DEMO DATA — NOT REAL RECORDS.
 * Every name, figure and document number below is invented for the marketing
 * site. Nothing here is read from, or written to, the Numera application or
 * any customer database. Replace with approved screenshots/data when available.
 */

export type Unit = "m²" | "pcs" | "pak" | "bags";

/** Sales windows offered by Smart ordering's "Sales analysis (days)" setting. */
export type AnalysisDays = 30 | 60 | 90;

export type Product = {
  id: string;
  code: string;
  name: string;
  category: string;
  variant?: string; // size · finish, as shown under the category in the app
  unit: Unit;
  onHand: number; // can be negative when stock was sold before being recorded
  reserved: number;
  /** quantity sold in the last 30 / 60 / 90 days */
  sold: Record<AnalysisDays, number>;
  /** minimum available quantity before the product is flagged */
  threshold: number;
  supplier: string;
  price: number; // EUR per unit
};

export const products: Product[] = [
  { id: "p1", code: "537", name: "Stone Grey 120×60", category: "Tiles", variant: "120x60 · Mat", unit: "m²", onHand: 5.48, reserved: 14.24, sold: { 30: 151.2, 60: 268.8, 90: 372.6 }, threshold: 10, supplier: "Kerama Import", price: 22 },
  { id: "p2", code: "104", name: "Tile adhesive C2TE 25 kg", category: "Tile Application Materials", unit: "pak", onHand: 18, reserved: 10, sold: { 30: 120, 60: 214, 90: 300 }, threshold: 15, supplier: "BuildChem", price: 9.5 },
  { id: "p3", code: "376", name: "Thermostatic shower mixer", category: "Sanitary", unit: "pcs", onHand: 0, reserved: 3, sold: { 30: 12, 60: 21, 90: 27 }, threshold: 4, supplier: "AquaLine", price: 145 },
  { id: "p4", code: "646", name: "Alba Beige 60×60", category: "Tiles", variant: "60x60 · Half Mat", unit: "m²", onHand: 40, reserved: 30, sold: { 30: 270, 60: 492, 90: 690 }, threshold: 20, supplier: "Kerama Import", price: 18 },
  { id: "p5", code: "048", name: "Wall tile 30×60 White", category: "Tiles", variant: "30x60 · Glossy", unit: "m²", onHand: 220, reserved: 0, sold: { 30: 180, 60: 330, 90: 465 }, threshold: 20, supplier: "Kerama Import", price: 14 },
  { id: "p6", code: "081", name: "Cement grout 5 kg Grey", category: "Tile Application Materials", unit: "pak", onHand: 600, reserved: 0, sold: { 30: 60, 60: 112, 90: 170 }, threshold: 20, supplier: "BuildChem", price: 4.2 },
  { id: "p7", code: "212", name: "Wall-hung WC, soft-close", category: "Sanitary", unit: "pcs", onHand: 12, reserved: 4, sold: { 30: 15, 60: 26, 90: 40 }, threshold: 5, supplier: "AquaLine", price: 210 },
];

export type Customer = {
  name: string;
  type: string;
  balance: number; // EUR owed to you
  overdueDays?: number;
};

export const customers: Customer[] = [
  { name: "Dita Ceramics", type: "Contractor", balance: 955.2, overdueDays: 0 },
  { name: "Arben Construction", type: "Contractor", balance: 4320, overdueDays: 21 },
  { name: "Studio Linea Interiors", type: "Designer", balance: 1185, overdueDays: 6 },
  { name: "M. Petrovski", type: "Private client", balance: 260, overdueDays: 0 },
];

export type Supplier = {
  name: string;
  owed: number; // EUR you owe
  due: string;
  lastPurchase: string;
};

export const suppliers: Supplier[] = [
  { name: "Kerama Import", owed: 6850, due: "in 9 days", lastPurchase: "28 Nov" },
  { name: "AquaLine", owed: 2140, due: "in 3 days", lastPurchase: "21 Nov" },
  { name: "BuildChem", owed: 0, due: "paid", lastPurchase: "2 Dec" },
];

export type Delivery = {
  ref: string;
  customer: string;
  items: string;
  window: string;
  status: "Loaded" | "Scheduled" | "Partial" | "Waiting for stock";
};

export const deliveries: Delivery[] = [
  { ref: "DN-0412", customer: "Dita Ceramics", items: "86.4 of 144 m² porcelain 60×60", window: "09:00–11:00", status: "Partial" },
  { ref: "DN-0413", customer: "Arben Construction", items: "40 bags adhesive, 12 bags grout", window: "11:30–13:00", status: "Loaded" },
  { ref: "DN-0414", customer: "Studio Linea Interiors", items: "2 wall-hung WCs", window: "14:00–16:00", status: "Scheduled" },
  { ref: "R-118", customer: "M. Petrovski", items: "Shower mixer, chrome", window: "—", status: "Waiting for stock" },
];

export type Activity = { time: string; text: string; kind: "sale" | "payment" | "delivery" | "stock" | "purchase" };

export const todayActivity: Activity[] = [
  { time: "08:42", text: "Reservation R-121 created for Studio Linea Interiors", kind: "sale" },
  { time: "09:15", text: "Dispatch note DN-0412 loaded: 86.4 m² porcelain 60×60", kind: "delivery" },
  { time: "10:03", text: "Payment of €955.20 received from Dita Ceramics", kind: "payment" },
  { time: "11:20", text: "Tile adhesive C2TE dropped below 2 days of stock", kind: "stock" },
  { time: "12:05", text: "Purchase invoice from Kerama Import recorded", kind: "purchase" },
  { time: "13:40", text: "Offer OF-0388 accepted by Arben Construction", kind: "sale" },
  { time: "14:10", text: "Customer return: 8 pieces wall tile back to stock", kind: "stock" },
];

/** Weekly sales for the last 8 weeks, EUR (illustrative). */
export const weeklySales = [8200, 9100, 7600, 10400, 11200, 9800, 12100, 11650];

export const eurToMkd = 61.5; // approximate, illustrative only

export function formatEUR(n: number, opts: { decimals?: number } = {}) {
  return new Intl.NumberFormat("en-IE", {
    style: "currency",
    currency: "EUR",
    maximumFractionDigits: opts.decimals ?? 0,
    minimumFractionDigits: opts.decimals ?? 0,
  }).format(n);
}

export function formatNumber(n: number, decimals = 0) {
  return new Intl.NumberFormat("en-US", {
    maximumFractionDigits: decimals,
    minimumFractionDigits: 0,
  }).format(n);
}
