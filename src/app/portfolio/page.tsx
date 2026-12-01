import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { PortfolioFilterGrid } from "@/components/portfolio/PortfolioFilterGrid";
import { FinalCTA } from "@/components/sections/FinalCTA";

export const metadata: Metadata = {
  title: "Portfolio",
  description:
    "Explore Cyberduce's architectural case studies and software platforms across education systems, enterprise ERP, digital registration, and cloud automation.",
  alternates: { canonical: "/portfolio" },
};

export default function PortfolioPage() {
  return (
    <>
      <PageHero
        eyebrow="Portfolio"
        title="Engineered Platforms Built for Real-World Operations."
        description="Browse our platform architectures and case studies by domain across institutional, enterprise, and digital operations."
        breadcrumbs={[{ label: "Portfolio" }]}
      />

      <section className="site-section border-b border-slate-200 bg-white">
        <div className="site-container">
          <PortfolioFilterGrid />
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
