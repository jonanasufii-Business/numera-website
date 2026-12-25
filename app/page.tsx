import { Coins, FileDown, Languages } from "lucide-react";
import Link from "next/link";
import { AskNumera } from "@/components/home/AskNumera";
import { Hero } from "@/components/home/Hero";
import { Audiences, ClosingCta, LiveDemoCta, Origins, WhyNumera } from "@/components/home/HomeSections";
import homeStyles from "@/components/home/home.module.css";
import { LocalByDefault } from "@/components/home/LocalByDefault";
import { ModuleExplorer } from "@/components/home/ModuleExplorer";
import { ModuleStrip } from "@/components/home/ModuleStrip";
import { OrderFlow } from "@/components/home/OrderFlow";
import { ScatteredToSynced } from "@/components/home/ScatteredToSynced";
import { SmartOrdering } from "@/components/home/SmartOrdering";
import { DemoBoundary } from "@/components/ui/DemoBoundary";
import { siteConfig } from "@/lib/config";
import { homeLanguages, pageMetadata } from "@/lib/seo";

export const metadata = pageMetadata({
  title: "Inventory, sales and invoicing software",
  description:
    "Business management software for companies with real stock. Numera connects inventory, sales, deliveries, invoices, payments and purchasing in one place.",
  path: "/",
  languages: homeLanguages,
});

function Head({ id, title, lead }: { id: string; title: string; lead?: string }) {
  return (
    <div className="section-head section-head--split">
      <h2 id={id} className="display-2">
        {title}
      </h2>
      {lead && <p className="lead">{lead}</p>}
    </div>
  );
}

export default function HomePage() {
  const ai = siteConfig.smartOrderingIsAI;
  return (
    <>
      <Hero />
      <ModuleStrip />

      <section className="section" aria-labelledby="sync-title">
        <div className="container">
          <Head id="sync-title" title="Stop juggling. Start knowing." lead="Spreadsheets, notebooks and chats become one connected system." />
          <DemoBoundary>
            <ScatteredToSynced />
          </DemoBoundary>
        </div>
      </section>

      <section className="section section--sand" id="how-it-works" aria-labelledby="flow-title">
        <div className="container">
          <Head id="flow-title" title="Follow one order through your business." lead="One action updates stock, the customer and your cash." />
          <DemoBoundary>
            <OrderFlow />
          </DemoBoundary>
        </div>
      </section>

      <section className="section" id="explore" aria-labelledby="explore-title">
        <div className="container">
          <Head id="explore-title" title="Explore the platform." lead="Pick a module. No sign-up needed." />
          <DemoBoundary>
            <ModuleExplorer />
          </DemoBoundary>
          <LiveDemoCta />
        </div>
      </section>

      <section className="section section--sand" aria-labelledby="ask-title">
        <div className="container">
          <Head id="ask-title" title="Your daily questions, answered in seconds." />
          <DemoBoundary>
            <AskNumera />
          </DemoBoundary>
        </div>
      </section>

      <section className="section" id="smart-ordering" aria-labelledby="ordering-title">
        <div className="container">
          <Head
            id="ordering-title"
            title="Know what to order before you run out."
            lead={
              ai
                ? "AI-powered suggestions from your sales, stock, reservations and thresholds. Every number explains itself."
                : "Suggestions from your sales, stock, reservations and thresholds. Every number explains itself."
            }
          />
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
              Your language. Your currency.
            </h2>
            <ul className={homeStyles.localIcons}>
              <li>
                <Languages size={22} strokeWidth={1.6} aria-hidden="true" />
                <span>
                  <Link href="/sq" hrefLang="sq" lang="sq">Shqip</Link>, <Link href="/mk" hrefLang="mk" lang="mk">Македонски</Link>, English
                </span>
              </li>
              <li>
                <Coins size={22} strokeWidth={1.6} aria-hidden="true" />
                EUR and MKD
              </li>
              <li>
                <FileDown size={22} strokeWidth={1.6} aria-hidden="true" />
                PDF documents and Excel exports
              </li>
            </ul>
          </div>
          <DemoBoundary>
            <LocalByDefault />
          </DemoBoundary>
        </div>
      </section>

      <WhyNumera />
      <Audiences />
      <ClosingCta />
    </>
  );
}
