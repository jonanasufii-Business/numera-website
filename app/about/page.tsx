import Image from "next/image";
import { CtaBand } from "@/components/ui/CtaBand";
import { PageHeader } from "@/components/ui/PageHeader";
import styles from "@/components/ui/pages.module.css";
import { JsonLd } from "@/components/ui/JsonLd";
import { breadcrumbs, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "About: software built inside a real business",
  description:
    "Numera grew out of the daily work of Number 1, a business selling construction materials, ceramic tiles and sanitary products. Read how it started.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={breadcrumbs([{ name: "About", path: "/about" }])} />
      <PageHeader
        title="Developed where the work happens."
        lead="Numera wasn't designed from a list of hypothetical requirements. It grew out of the daily operations of a real business, one problem at a time."
      />

      <section className="section">
        <div className={`container ${styles.split}`}>
          <div className={`${styles.aside} ${styles.stickyAside}`}>
            <Image src="/brand/numera-mark.png" alt="" width={160} height={160} />
            <p>
              The N in our logo folds into a 1: a quiet reference to Number 1, the business where Numera began.
            </p>
          </div>
          <div className="prose">
            <h2>Where it started</h2>
            <p>
              Number 1 is an established business selling construction materials, ceramic tiles, sanitary products and related
              goods. Like many growing companies, it ran on a mix of spreadsheets, handwritten notes, separate applications and
              manual calculations.
            </p>
            <p>
              Stock lived in one place, invoices in another and customer payments in a notebook. Supplier balances were worked out
              separately. Answering a simple question, like how much a customer still owes or whether an order can be delivered
              tomorrow, meant checking several sources and hoping they agreed.
            </p>
            <h2>What we built</h2>
            <p>
              Numera connects those activities in one system. When products are delivered, stock and the customer&apos;s record
              update together. When a payment comes in, it becomes part of the customer&apos;s history. When goods are purchased,
              purchasing and inventory stay linked.
            </p>
            <p>
              Every feature exists because the business needed it: buying tiles by the piece and selling them by the square metre,
              reservations with advance payments, partial deliveries, returns that update both stock and balances.
            </p>
            <h2>Where it&apos;s going</h2>
            <p>
              Numera is now being prepared to serve other independent businesses that work the same way. We&apos;re opening access
              step by step, reviewing each application, so every company gets a proper start.
            </p>
            <h2>What we believe</h2>
            <ul>
              <li>Software should follow how the business actually works, not the other way round.</li>
              <li>Information is most valuable when it&apos;s connected.</li>
              <li>Business owners deserve clarity without enterprise complexity.</li>
              <li>Suggestions should explain themselves. Decisions belong to people.</li>
            </ul>
            <h2>What Numera is not</h2>
            <p>
              Numera provides operational and financial reports for running your business. It doesn&apos;t produce certified
              accounting, tax filings or audited financial statements; your accountant remains essential.
            </p>
          </div>
        </div>
      </section>

      <CtaBand title="Want to see if Numera fits your business?" />
    </>
  );
}
