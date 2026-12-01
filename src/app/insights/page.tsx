import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { InsightsBrowser } from "@/components/insights/InsightsBrowser";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Insights",
  description:
    "Engineering articles, architectural blueprints, and practical technical perspectives from Cyberduce Information Technologies.",
  alternates: { canonical: "/insights" },
};

export default function InsightsPage() {
  return (
    <>
      <PageHero
        eyebrow="Insights"
        title="Practical Technical Thinking From Our Engineering Team."
        description="Articles covering software architecture, modular ERP design, practical AI workflow automation, cloud concurrency, and maintainable frontend systems."
        breadcrumbs={[{ label: "Insights" }]}
      />

      <section className="border-b border-slate-200 bg-white py-20 lg:py-24">
        <div className="site-container">
          <InsightsBrowser />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
