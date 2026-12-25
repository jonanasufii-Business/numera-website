import Link from "next/link";
import { APP_PREVIEWS } from "@/components/product/AppPreviews";
import { CtaBand } from "@/components/ui/CtaBand";
import { JsonLd } from "@/components/ui/JsonLd";
import { Faq } from "@/components/ui/LocaleLanding";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "@/components/ui/pages.module.css";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

const path = "/solutions/construction-materials";

export const metadata = pageMetadata({
  title: "Tile and building materials software",
  description:
    "Software for tile, sanitary and building material stores. Sell by the m², store by the box, reserve stock, split deliveries and track customer balances.",
  path,
});

const TOPICS = [
  {
    title: "Stock in square metres, boxes and pieces",
    text: "Tiles are sold by the m², stored by the box and counted by the piece. Numera converts between the three on the same product, so the quantity on the offer, in the warehouse and on the invoice agree.",
  },
  {
    title: "Reservations for building projects",
    text: "A customer chooses today and collects when the site is ready. Reserve the goods, record the advance payment and see what is physically there and what is already promised. The advance is deducted on the final invoice.",
  },
  {
    title: "Partial deliveries and dispatch notes",
    text: "Deliver half today and half later, including goods still waiting for the next shipment. Print the dispatch note, and stock and the customer's record update together.",
  },
  {
    title: "Contractor accounts",
    text: "Every offer, delivery, invoice, payment and return for a contractor in one timeline, with a running balance. You know what is still owed before the next load goes out.",
  },
  {
    title: "Supplier orders",
    text: "Record supplier invoices, partial payments and returns of damaged goods. Smart Ordering suggests what to buy and how much, from your sales, stock and reservations.",
  },
];

const FAQ: Array<[string, string]> = [
  ["Can one product be sold by the square metre and stored by the box?", "Yes. Numera converts between square metres, boxes and pieces on the same product."],
  ["Can I bring in my existing product list?", "Yes. Existing data can be imported from spreadsheets instead of typed in again."],
  ["Which languages and currencies does it support?", "Albanian, Macedonian and English, with payments and balances in EUR and MKD."],
  ["Does it replace my accountant?", "No. Numera gives you operational and financial reports, not certified accounting or tax filings. You can export to Excel for your accountant."],
];

export default function ConstructionMaterialsPage() {
  const Preview = APP_PREVIEWS.inventory;
  return (
    <>
      <JsonLd
        data={breadcrumbs([
          { name: "Solutions", path: "/solutions" },
          { name: "Construction materials, tiles and sanitary", path },
        ])}
      />
      <PageHeader
        title="Software for tile and building material stores."
        lead="Numera started as the system behind Number 1, a business selling construction materials, ceramic tiles and sanitary products. It handles the parts general invoicing software leaves to a notebook."
      />

      <section className="section">
        <div className="container">
          <Preview />
        </div>
      </section>

      <div className="container">
        <div className={styles.blocks}>
          {TOPICS.map((topic) => (
            <section key={topic.title} className={styles.block}>
              <h2 className={styles.blockTitle}>{topic.title}</h2>
              <p>{topic.text}</p>
            </section>
          ))}
        </div>
      </div>

      <section className="section">
        <div className={`container ${styles.split}`}>
          <div className="prose">
            <h2>See the rest of Numera</h2>
            <p>
              Browse <Link href="/features">all features</Link>, see <Link href="/platform">how the platform fits together</Link>, or
              read <Link href="/about">how Numera started</Link>.
            </p>
          </div>
          <Faq title="Common questions" items={FAQ} />
        </div>
      </section>

      <CtaBand />
    </>
  );
}
