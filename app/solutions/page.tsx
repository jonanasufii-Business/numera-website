import Link from "next/link";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "@/components/ui/pages.module.css";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Software for wholesalers, showrooms and retailers",
  description:
    "Numera for construction material suppliers, tile and sanitary showrooms, wholesalers, distributors and retailers that manage real stock.",
  path: "/solutions",
});

type Solution = {
  id: string;
  title: string;
  lead: string;
  points: string[];
  /** Page that covers this business type in depth. */
  more?: { href: string; label: string };
};

const SOLUTIONS: Solution[] = [
  {
    id: "construction-materials",
    more: { href: "/solutions/construction-materials", label: "Software for tile and building material stores" },
    title: "Construction materials, tiles and sanitary",
    lead: "Where Numera started. Products sold in m², packs and pieces; projects that run for weeks; deliveries that rarely happen in one go.",
    points: [
      "Tiles bought by the piece and stocked in m², converted for you",
      "Reservations with advance payments for building projects",
      "Partial deliveries and orders waiting for the next shipment",
      "Contractor accounts with running balances",
    ],
  },
  {
    id: "showrooms",
    title: "Showrooms",
    lead: "Customers choose today and collect later. Numera keeps every promise visible until it's delivered and paid.",
    points: [
      "Professional offers created in front of the customer",
      "Stock held for customers, so it isn't sold twice",
      "Advances deducted automatically on the final invoice",
      "Every customer's selections, deliveries and payments in one history",
    ],
  },
  {
    id: "wholesale-distribution",
    title: "Wholesale and distribution",
    lead: "More customers, bigger orders, tighter margins. Numera keeps purchasing, stock and receivables in step.",
    points: [
      "Price lists, discounts and pricing rules",
      "Delivery plans and dispatch notes for every route",
      "Supplier invoices, payments and returns per supplier",
      "Smart Ordering suggestions based on what actually sells",
    ],
  },
  {
    id: "retail",
    title: "Retail and product-based SMEs",
    lead: "If you buy, store, sell and deliver physical goods, the same connected records save you hours every week.",
    points: [
      "Accurate stock at the counter",
      "Invoices in seconds, with PDF documents and Excel exports",
      "Expenses, salaries and staff tasks alongside sales",
      "A clear view of the whole business for the owner",
    ],
  },
];

export default function SolutionsPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "Solutions", path: "/solutions" }])} />
      <PageHeader
        title="Made for businesses with real stock."
        lead="Numera is most valuable for companies that manage physical products, customers, suppliers, sales and deliveries together."
      >
        <nav aria-label="Jump to a business type" className={styles.jump}>
          {SOLUTIONS.map((s) => (
            <a key={s.id} href={`#${s.id}`}>
              {s.title}
            </a>
          ))}
        </nav>
      </PageHeader>

      <div className="container">
        <div className={styles.blocks} style={{ borderTop: 0 }}>
          {SOLUTIONS.map((s) => (
            <section key={s.id} id={s.id} className={styles.block} aria-labelledby={`${s.id}-title`}>
              <div>
                <h2 id={`${s.id}-title`} className={styles.blockTitle}>
                  {s.title}
                </h2>
                <p className={styles.blockLead}>{s.lead}</p>
                {s.more && (
                  <p className={styles.blockLead}>
                    <Link href={s.more.href}>{s.more.label}</Link>
                  </p>
                )}
              </div>
              <ul className={styles.list}>
                {s.points.map((p) => (
                  <li key={p}>{p}</li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      </div>

      <CtaBand title={"Not sure if Numera fits? Try\u00a0it, or tell us how you work."} />
    </>
  );
}
