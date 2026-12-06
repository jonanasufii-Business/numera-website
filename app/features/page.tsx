import type { Metadata } from "next";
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
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "@/components/ui/pages.module.css";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  title: "Features",
  description:
    "Inventory, customers, suppliers, offers, reservations, deliveries, invoicing, payments, returns, expenses, reports and Smart Ordering in Numera.",
  alternates: { canonical: "/features" },
};

type Feature = {
  id: string;
  title: string;
  lead: string;
  points: Array<[string, string]>;
  Preview: () => React.ReactNode;
};

const FEATURES: Feature[] = [
  {
    id: "overview",
    title: "Business overview",
    lead: "Dashboards that show what's happening across the company today, and what needs your attention.",
    Preview: DashboardPreview,
    points: [
      ["Sales and payments", "See what was sold, invoiced and paid, today and this month."],
      ["Outstanding balances", "Know who owes you and what you owe, without adding it up yourself."],
      ["Operational priorities", "Stock warnings, partial deliveries and overdue invoices surface on their own."],
    ],
  },
  {
    id: "inventory",
    title: "Inventory",
    lead: "Products, prices and stock you can trust, in the units your business actually uses.",
    Preview: InventoryPreview,
    points: [
      ["Pieces, square metres and conversions", "Sell by the m², store by the box, count by the piece. Numera converts between them."],
      ["Reserved and available stock", "See what's physically there and what's already promised to customers."],
      ["Movements and history", "Every receipt, delivery, return and correction is recorded against the product."],
      ["Specifications and purchasing data", "Keep dimensions, finishes, suppliers and purchase prices with each product."],
    ],
  },
  {
    id: "customers",
    title: "Customers",
    lead: "Every customer's full story in one place: what they asked for, received, paid and returned.",
    Preview: CustomerPreview,
    points: [
      ["Connected history", "Offers, reservations, deliveries, invoices, payments and returns in one timeline."],
      ["Balances and credits", "Outstanding amounts, advances and credits are always current."],
    ],
  },
  {
    id: "suppliers",
    title: "Suppliers",
    lead: "Purchases, supplier invoices, payments and returns, so your obligations are never a surprise.",
    Preview: SupplierPreview,
    points: [
      ["Purchasing history", "What you bought, when, and at what price."],
      ["Supplier invoices and payments", "Record invoices and partial payments, and see what's still due."],
      ["Supplier returns", "Send damaged goods back and keep stock and balances right."],
    ],
  },
  {
    id: "sales",
    title: "Offers, pricing and invoicing",
    lead: "From the first quotation to the final invoice without retyping a line.",
    Preview: SalesPreview,
    points: [
      ["Professional offers", "Create quotations as clean PDFs with your products, prices and discounts."],
      ["Pricing rules and discounts", "Manage price lists, customer discounts and pricing rules in one place."],
      ["Reservations", "Turn accepted offers into reservations, record advances and track remaining quantities."],
      ["Invoices and proformas", "Generate invoices, proforma invoices and other documents from the work already done."],
    ],
  },
  {
    id: "deliveries",
    title: "Deliveries and dispatch notes",
    lead: "Plan the day's deliveries and let delivered goods update stock and the customer's record.",
    Preview: DeliveriesPreview,
    points: [
      ["Delivery plans", "Organise what goes out, to whom and when."],
      ["Dispatch documents", "Print dispatch notes for drivers and customers."],
      ["Partial deliveries", "Deliver part of an order now and the rest later, including goods waiting for stock."],
    ],
  },
  {
    id: "finance",
    title: "Payments, expenses and reports",
    lead: "Where the money is, where it's going, and what's still outstanding.",
    Preview: FinancePreview,
    points: [
      ["Customer and supplier payments", "Record full and partial payments and credits against the right documents."],
      ["Expenses and workforce", "Operational expenses, employee records, salaries, recurring salaries and worker tasks."],
      ["Returns", "Customer and supplier returns connected to stock and financial records."],
      ["Financial and operational reports", "Reports that bring the business together. They aren't certified accounting, tax or audited statements."],
    ],
  },
  {
    id: "smart-ordering",
    title: "Smart Ordering",
    lead: siteConfig.smartOrderingIsAI
      ? "AI-powered purchasing recommendations that show what's missing, what to order and how much."
      : "Data-driven purchasing suggestions that show what's missing, what to order and how much.",
    Preview: SmartOrderingPreview,
    points: [
      ["Built on your own data", "Uses historical sales, current stock and reservations."],
      ["Your planning rules", "Set delivery times and how many days of stock you want to keep."],
      ["Explained, not dictated", "Each suggestion shows how it was calculated. You decide what to order."],
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <PageHeader
        title="Everything a product business runs on."
        lead="Each feature is useful on its own. Together they remove the copying, checking and guessing between them."
      >
        <nav aria-label="Jump to a feature" className={styles.jump}>
          {FEATURES.map((f) => (
            <a key={f.id} href={`#${f.id}`}>
              {f.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="container">
        <div className={styles.blocks} style={{ borderTop: 0 }}>
          {FEATURES.map((f) => (
            <section key={f.id} id={f.id} className={styles.block} aria-labelledby={`${f.id}-title`}>
              <div>
                <h2 id={`${f.id}-title`} className={styles.blockTitle}>
                  {f.title}
                </h2>
                <p className={styles.blockLead}>{f.lead}</p>
                <div className={styles.details} style={{ marginTop: "1.5rem" }}>
                  {f.points.map(([title, text], i) => (
                    <details key={title} open={i === 0}>
                      <summary>{title}</summary>
                      <p>{text}</p>
                    </details>
                  ))}
                </div>
              </div>
              <AppFrame title={f.title}>
                <f.Preview />
              </AppFrame>
            </section>
          ))}
        </div>
      </div>

      <CtaBand />
    </>
  );
}
