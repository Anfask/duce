import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ScrollReveal } from "@/components/motion/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { TechLogo } from "@/components/visuals/TechLogo";
import { industriesData } from "@/content/industries";

export const metadata: Metadata = {
  title: "Industries",
  description:
    "Discover how Cyberduce engineers domain-specific software platforms across Education, Healthcare, Retail & E-commerce, Corporate & Enterprise, Events & Hospitality, Finance, and Startups.",
  alternates: { canonical: "/industries" },
};

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Sector-Specific Digital Systems Grounded in Real Workflows."
        description="Every industry operates under distinct operational pressures, governance standards, and user expectations. We engineer solutions directly around those realities."
        breadcrumbs={[{ label: "Industries" }]}
      />

      {/* Open Alternating Full-Bleed Editorial Industry Bands */}
      {industriesData.map((ind, idx) => (
        <section
          key={ind.id}
          id={ind.id}
          className={`site-section scroll-mt-24 border-b border-slate-200 ${
            idx % 2 === 0 ? "bg-[#F6F8FB]" : "bg-white"
          }`}
        >
          <div className="site-container">
            <ScrollReveal>
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
                {/* Left Narrative Column */}
                <div className="lg:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-display text-4xl font-light tracking-[-0.04em] text-[#083183]/45">
                      {ind.index}
                    </span>
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0C556D]">
                      Sector
                    </span>
                  </div>
                  <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#0A1120]">
                    {ind.name}
                  </h2>
                  <p className="mt-3 text-base font-medium text-[#334155]">
                    {ind.headline}
                  </p>
                  <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                    {ind.summary}
                  </p>

                  {/* Unboxed Stack Line */}
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-slate-200 pt-5">
                    {ind.featuredStack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-1.5 font-mono text-xs text-[#334155]"
                      >
                        <TechLogo name={tech} size="xs" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-6">
                    <Link
                      href={`/contact?topic=${encodeURIComponent(ind.name)}`}
                      className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[#083183] transition-colors hover:text-[#309A5F]"
                    >
                      <span className="border-b border-[#083183]/40 pb-0.5">
                        Discuss {ind.name} Solutions
                      </span>
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  </div>
                </div>

                {/* Right Open Three-Column Hairline Breakdown */}
                <div className="grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0 lg:col-span-8">
                  <div className="py-6 md:px-6 md:first:pl-0">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#0A1120]">
                      Industry Challenges
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#334155]">
                      {ind.challenges.map((c) => (
                        <li key={c} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-slate-500" />
                          <span>{c}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="py-6 md:px-6">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#083183]">
                      Technology Solutions
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#334155]">
                      {ind.solutions.map((s) => (
                        <li key={s} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#083183]" />
                          <span>{s}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="py-6 md:px-6 md:last:pr-0">
                    <h3 className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#309A5F]">
                      Business Outcomes
                    </h3>
                    <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#334155]">
                      {ind.outcomes.map((o) => (
                        <li key={o} className="flex items-start gap-2.5">
                          <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                          <span>{o}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      ))}

      <FinalCTA />
    </>
  );
}
