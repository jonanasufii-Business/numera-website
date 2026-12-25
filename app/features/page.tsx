import { APP_PREVIEWS } from "@/components/product/AppPreviews";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "@/components/ui/pages.module.css";
import { siteConfig } from "@/lib/config";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Inventory, invoicing and delivery features",
  description:
    "Stock in m², pieces and packs, offers, reservations, invoices, dispatch notes, payments, supplier records and Smart Ordering. See what Numera does.",
  path: "/features",
});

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
    Preview: APP_PREVIEWS.dashboard,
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
    Preview: APP_PREVIEWS.inventory,
    points: [
      ["Pieces, square metres and conversions", "Keep each product in the unit you sell it in. Tiles bought by the piece are converted to m²."],
      ["Reserved and available stock", "See what's physically there and what's already promised to customers."],
      ["Movements and history", "Every receipt, delivery, return and correction is recorded against the product."],
      ["Specifications and purchasing data", "Keep dimensions, finishes, suppliers and purchase prices with each product."],
    ],
  },
  {
    id: "customers",
    title: "Customers",
    lead: "Every customer's full story in one place: what they asked for, received, paid and returned.",
    Preview: APP_PREVIEWS.customers,
    points: [
      ["Connected history", "Offers, reservations, deliveries, invoices, payments and returns in one timeline."],
      ["Balances and credits", "Outstanding amounts, advances and credits are always current."],
    ],
  },
  {
    id: "suppliers",
    title: "Suppliers",
    lead: "Purchases, supplier invoices, payments and returns, so your obligations are never a surprise.",
    Preview: APP_PREVIEWS.suppliers,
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
    Preview: APP_PREVIEWS.sales,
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
    Preview: APP_PREVIEWS.deliveries,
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
    Preview: APP_PREVIEWS.finance,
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
    Preview: APP_PREVIEWS["smart-ordering"],
    points: [
      ["Built on your own data", "Uses recent sales, current stock and reservations to find what's missing."],
      ["Your planning rules", "Choose the sales period to analyse, how many days the order should cover, and a minimum threshold per product."],
      ["Explained, not dictated", "Each suggestion shows how it was calculated. You decide what to order."],
    ],
  },
];

export default function FeaturesPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Features", path: "/features" }])} />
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
              <div style={{ minWidth: 0 }}>
                <f.Preview />
              </div>
            </section>
          ))}
        </div>
      </div>

      <CtaBand />
    </>
  );
}
