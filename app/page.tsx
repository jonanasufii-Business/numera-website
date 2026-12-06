import type { Metadata } from "next";
import { AskNumera } from "@/components/home/AskNumera";
import { Hero } from "@/components/home/Hero";
import { Audiences, ClosingCta, Origins } from "@/components/home/HomeSections";
import homeStyles from "@/components/home/home.module.css";
import { LocalByDefault } from "@/components/home/LocalByDefault";
import { ModuleExplorer } from "@/components/home/ModuleExplorer";
import { OrderFlow } from "@/components/home/OrderFlow";
import { SmartOrdering } from "@/components/home/SmartOrdering";
import { DemoBoundary } from "@/components/ui/DemoBoundary";
import { siteConfig } from "@/lib/config";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

export default function HomePage() {
  const ai = siteConfig.smartOrderingIsAI;
  return (
    <>
      <Hero />

      <section className="section section--sand" id="how-it-works" aria-labelledby="flow-title">
        <div className="container">
          <div className="section-head section-head--split">
            <h2 id="flow-title" className="display-2">
              Follow one order through your business.
            </h2>
            <p className="lead">
              In Numera, one action updates everything it touches. Step through a real-world order and watch stock, the
              customer&apos;s account and your cash move together, without anyone typing the same thing twice.
            </p>
          </div>
          <DemoBoundary>
            <OrderFlow />
          </DemoBoundary>
        </div>
      </section>

      <section className="section" id="explore" aria-labelledby="explore-title">
        <div className="container">
          <div className="section-head section-head--split">
            <h2 id="explore-title" className="display-2">
              Explore the platform without signing up.
            </h2>
            <p className="lead">
              Eight connected modules, one set of records. Select a module to see what it looks like and what it does for
              you.
            </p>
          </div>
          <DemoBoundary>
            <ModuleExplorer />
          </DemoBoundary>
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="ask-title">
        <div className="container">
          <div className="section-head section-head--split">
            <h2 id="ask-title" className="display-2">
              The questions you ask every day, answered in seconds.
            </h2>
            <p className="lead">
              No more calling the warehouse or digging through spreadsheets. Numera keeps the answers one search away.
            </p>
          </div>
          <DemoBoundary>
            <AskNumera />
          </DemoBoundary>
        </div>
      </section>

      <section className="section" id="smart-ordering" aria-labelledby="ordering-title">
        <div className="container">
          <div className="section-head section-head--split">
            <h2 id="ordering-title" className="display-2">
              Know what to order before you run out.
            </h2>
            <div style={{ display: "grid", gap: "1rem" }}>
              <p className="lead">
                {ai ? "Smart Ordering uses AI-powered recommendations built on " : "Smart Ordering looks at "}
                recent sales, what&apos;s in stock, what&apos;s reserved for customers and how long each supplier takes to
                deliver. It tells you what&apos;s missing, what to order and how much.
              </p>
              <p className="lead">Every suggestion shows its reasoning, and the decision stays yours.</p>
            </div>
          </div>
          <DemoBoundary>
            <SmartOrdering />
          </DemoBoundary>
        </div>
      </section>

      <Origins />

      <section className="section" aria-labelledby="local-title">
        <div className={`container ${homeStyles.localWrap}`}>
          <div>
            <h2 id="local-title" className="display-2">
              Speaks your language. Counts in your currency.
            </h2>
            <ul className={homeStyles.localPoints}>
              <li>Work in Albanian, Macedonian or English, and switch whenever you like.</li>
              <li>Invoices, payments and balances in EUR and MKD.</li>
              <li>PDF documents ready to print or send, and Excel exports for your accountant.</li>
            </ul>
          </div>
          <DemoBoundary>
            <LocalByDefault />
          </DemoBoundary>
        </div>
      </section>

      <Audiences />
      <ClosingCta />
    </>
  );
}
