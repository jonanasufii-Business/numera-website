import { ModuleExplorer } from "@/components/home/ModuleExplorer";
import { CtaBand } from "@/components/ui/CtaBand";
import { DemoBoundary } from "@/components/ui/DemoBoundary";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "@/components/ui/pages.module.css";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Business management platform",
  description:
    "One platform for stock, customers, suppliers, sales, deliveries and finance. See how Numera keeps every record connected, in Albanian, Macedonian and English.",
  path: "/platform",
});

const HUB = [
  { name: "Inventory", text: "Stock, units, movements" },
  { name: "Customers", text: "Histories and balances" },
  { name: "Suppliers", text: "Purchases and obligations" },
  { name: "Sales", text: "Offers, reservations, invoices" },
  { name: "Deliveries", text: "Plans and dispatch notes" },
  { name: "Finance", text: "Payments, expenses, reports" },
  { name: "Returns", text: "Back to stock and balances" },
  { name: "Smart Ordering", text: "What to buy next" },
];

const CAPABILITIES = [
  { name: "Global search", text: "Find any product, customer, supplier or document from one search box." },
  { name: "Notifications and reminders", text: "Operational reminders come to you, so nothing slips." },
  { name: "Internal notes", text: "Keep context on customers, orders and products where everyone can see it." },
  { name: "Data imports", text: "Bring your existing data in from spreadsheets instead of retyping it." },
  { name: "PDF documents", text: "Offers, invoices, proformas and dispatch notes ready to print or send." },
  { name: "Excel exports", text: "Hand your accountant clean exports whenever they're needed." },
  { name: "Multiple users", text: "Give each person in the team their own account." },
  { name: "Role-based access", text: "Give each role access to what it needs, and nothing more." },
  { name: "Three languages", text: "Albanian, Macedonian and English in the same company." },
  { name: "EUR and MKD", text: "Record payments and balances in the currencies you actually use." },
];

export default function PlatformPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Platform", path: "/platform" }])} />
      <PageHeader
        title="One platform. One version of the truth."
        lead="Numera isn't an invoicing app with stock bolted on, or a CRM that doesn't know your warehouse. Every module works from the same records, so every number agrees with every other number."
      />

      <section className="section">
        <div className={`container ${styles.split}`}>
          <div className={`${styles.aside} ${styles.stickyAside}`}>
            <h2 className="display-2">One record, many uses.</h2>
            <p>
              A product is entered once. Its stock, price, reservations, deliveries, invoices and purchase history all point back
              to it. The same is true for every customer, supplier and payment.
            </p>
            <p>
              That&apos;s why a delivery can update stock and the customer&apos;s account in one step, and why Smart Ordering
              can see sales, stock and reservations together.
            </p>
          </div>
          <div className={styles.hub} aria-label="Numera modules sharing one set of records">
            <div className={styles.hubCore}>
              <strong>Shared business records</strong>
              <span>Products · Customers · Suppliers · Documents · Payments</span>
            </div>
            {HUB.map((h) => (
              <div key={h.name} className={styles.hubItem}>
                <strong>{h.name}</strong>
                {h.text}
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="modules-title">
        <div className="container">
          <div className="section-head">
            <h2 id="modules-title" className="display-2">
              The modules, up close.
            </h2>
          </div>
          <DemoBoundary>
            <ModuleExplorer />
          </DemoBoundary>
        </div>
      </section>

      <section className="section" aria-labelledby="everyday-title">
        <div className="container">
          <div className="section-head section-head--split">
            <h2 id="everyday-title" className="display-2">
              The everyday essentials, included.
            </h2>
            <p className="lead">The small things that decide whether a system gets used every day or abandoned after a month.</p>
          </div>
          <ul className={styles.capGrid}>
            {CAPABILITIES.map((c) => (
              <li key={c.name}>
                <strong>{c.name}</strong>
                <span>{c.text}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="access-title">
        <div className={`container ${styles.split}`}>
          <div className={styles.aside}>
            <h2 id="access-title" className="display-2">
              How access works.
            </h2>
            <p>
              Numera is opening to more businesses step by step. Each company is set up properly rather than left to figure it out
              alone.
            </p>
          </div>
          <ol className={styles.blocks} style={{ listStyle: "none" }}>
            <li className={styles.block} style={{ gridTemplateColumns: "1fr" }}>
              <h3 className="heading-3">1. Apply or book a walkthrough</h3>
              <p className={styles.blockLead}>Tell us about your company and how you work today.</p>
            </li>
            <li className={styles.block} style={{ gridTemplateColumns: "1fr" }}>
              <h3 className="heading-3">2. We review and talk</h3>
              <p className={styles.blockLead}>Our team reviews every application and walks you through Numera with your kind of products.</p>
            </li>
            <li className={styles.block} style={{ gridTemplateColumns: "1fr" }}>
              <h3 className="heading-3">3. Your company is activated</h3>
              <p className={styles.blockLead}>Once approved, your team signs in at the Numera app and starts with your own data.</p>
            </li>
          </ol>
        </div>
      </section>

      <section className="section" aria-labelledby="next-title">
        <div className={`container ${styles.split}`}>
          <div className={styles.aside}>
            <h2 id="next-title" className="display-2">
              In preparation.
            </h2>
            <p>We&apos;d rather tell you what&apos;s coming than pretend it&apos;s already here.</p>
          </div>
          <ul className={styles.capGrid} style={{ gridTemplateColumns: "1fr" }}>
            <li>
              <strong>
                Separate company workspaces <span className={styles.statusTag}>In preparation</span>
              </strong>
              <span>Each business's data fully isolated within the platform.</span>
            </li>
            <li>
              <strong>
                Company branding on documents <span className={styles.statusTag}>In preparation</span>
              </strong>
              <span>Your logo and details on offers, invoices and dispatch notes.</span>
            </li>
            <li>
              <strong>
                Guided company onboarding <span className={styles.statusTag}>In preparation</span>
              </strong>
              <span>A smoother path from approved application to a working account.</span>
            </li>
          </ul>
        </div>
      </section>

      <CtaBand />
    </>
  );
}
