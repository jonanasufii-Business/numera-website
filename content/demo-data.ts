/**
 * ILLUSTRATIVE DEMO DATA — NOT REAL RECORDS.
 * Every name, figure and document number below is invented for the marketing
 * site. Nothing here is read from, or written to, the Numera application or
 * any customer database. Replace with approved screenshots/data when available.
 */

export type Unit = "m²" | "boxes" | "bags" | "pcs";

export type Product = {
  id: string;
  name: string;
  category: string;
  unit: Unit;
  onHand: number;
  reserved: number;
  /** average units sold per day over the recent period */
  dailySales: number;
  /** supplier delivery time in days */
  leadTime: number;
  /** order multiple (e.g. m² per box, bags per pallet layer) */
  pack: number;
  packLabel?: string;
  supplier: string;
  price: number; // EUR per unit
};

export const products: Product[] = [
  { id: "p1", name: "Porcelain tile 60×60, Beige matt", category: "Floor tiles", unit: "m²", onHand: 40, reserved: 30, dailySales: 9, leadTime: 7, pack: 1.44, packLabel: "boxes", supplier: "Kerama Import", price: 18 },
  { id: "p2", name: "Tile adhesive C2TE, 25 kg", category: "Adhesives", unit: "bags", onHand: 18, reserved: 10, dailySales: 4, leadTime: 3, pack: 10, supplier: "BuildChem", price: 9.5 },
  { id: "p3", name: "Thermostatic shower mixer, chrome", category: "Sanitary", unit: "pcs", onHand: 0, reserved: 3, dailySales: 0.4, leadTime: 14, pack: 1, supplier: "AquaLine", price: 145 },
  { id: "p4", name: "Wall tile 30×60, White gloss", category: "Wall tiles", unit: "m²", onHand: 220, reserved: 0, dailySales: 6, leadTime: 7, pack: 1.44, packLabel: "boxes", supplier: "Kerama Import", price: 14 },
  { id: "p5", name: "Cement grout 5 kg, Grey", category: "Grout", unit: "bags", onHand: 600, reserved: 0, dailySales: 2, leadTime: 3, pack: 10, supplier: "BuildChem", price: 4.2 },
  { id: "p6", name: "Wall-hung WC with soft-close seat", category: "Sanitary", unit: "pcs", onHand: 12, reserved: 4, dailySales: 0.5, leadTime: 10, pack: 1, supplier: "AquaLine", price: 210 },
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
  { time: "14:10", text: "Customer return: 2 boxes wall tile back to stock", kind: "stock" },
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
