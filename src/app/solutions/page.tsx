import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { SolutionMockup } from "@/components/visuals/SolutionMockup";
import { ScrollReveal } from "@/components/motion/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { buttonVariants } from "@/components/ui/button";
import { solutionsData } from "@/content/solutions";

export const metadata: Metadata = {
  title: "Solutions",
  description:
    "Explore Cyberduce software solutions: Education Management Systems, Examination Platforms, Event Management, Enterprise ERP, Business Suites, Custom SaaS, Digital Registration, and Payment & Workflow Automation.",
  alternates: { canonical: "/solutions" },
};

export default function SolutionsPage() {
  return (
    <>
      <PageHero
        eyebrow="Software Solutions"
        title="Business-Oriented Platforms Engineered for Operational Clarity."
        description="Modular digital systems addressing real institutional and enterprise challenges—complete with workflow governance, security controls, and cloud readiness."
        breadcrumbs={[{ label: "Solutions" }]}
      />

      {/* Sticky Hairline Anchor Rail */}
      <div className="sticky top-[68px] z-30 border-b border-slate-200 bg-white/95 backdrop-blur-md lg:top-[69px]">
        <div className="site-container">
          <div className="no-scrollbar -mx-4 flex items-center gap-5 overflow-x-auto px-4 py-1 sm:mx-0 sm:gap-6 sm:px-0">
            {solutionsData.map((sol) => (
              <a
                key={sol.id}
                href={`#${sol.id}`}
                className="inline-flex min-h-[44px] shrink-0 items-center font-display text-xs font-medium text-slate-600 transition-colors hover:text-[#083183] sm:text-sm"
              >
                <span className="mr-1.5 font-mono text-xs text-slate-500">
                  {sol.index}
                </span>
                {sol.shortTitle}
              </a>
            ))}
          </div>
        </div>
      </div>

      {/* Detailed Open Editorial Solution Bands */}
      <div className="divide-y divide-slate-200">
        {solutionsData.map((sol, idx) => {
          const isAlt = idx % 2 === 1;
          return (
            <section
              key={sol.id}
              id={sol.id}
              className={`site-section scroll-mt-32 ${
                isAlt ? "bg-[#F6F8FB]" : "bg-white"
              }`}
            >
              <div className="site-container">
                <ScrollReveal>
                  <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
                    <div
                      className={
                        isAlt
                          ? "lg:order-2 lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-12"
                          : "lg:col-span-6 lg:border-r lg:border-slate-200 lg:pr-12"
                      }
                    >
                      <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                        {sol.index} · {sol.category}
                      </p>
                      <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A1120] sm:text-4xl">
                        {sol.title}
                      </h2>
                      <p className="mt-4 text-base leading-relaxed text-[#475569]">
                        {sol.overview}
                      </p>

                      {/* Open Challenges & Capabilities Split */}
                      <div className="mt-8 grid gap-8 border-t border-slate-200 pt-7 sm:grid-cols-2">
                        <div>
                          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0A1120]">
                            Challenges Addressed
                          </h3>
                          <ul className="mt-4 space-y-2.5 text-sm text-[#475569]">
                            {sol.challenges.map((c) => (
                              <li key={c} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#083183]" />
                                <span>{c}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        <div>
                          <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#309A5F]">
                            Platform Capabilities
                          </h3>
                          <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
                            {sol.features.map((f) => (
                              <li key={f} className="flex items-start gap-2.5">
                                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                                <span>{f}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>

                      <div className="mt-8">
                        <Link
                          href={`/contact?topic=${encodeURIComponent(sol.title)}`}
                          className={`${buttonVariants({ variant: "brand", size: "md" })} w-full sm:w-auto`}
                        >
                          Request Solution Walkthrough
                        </Link>
                      </div>
                    </div>

                    <div className={isAlt ? "lg:order-1 lg:col-span-6" : "lg:col-span-6"}>
                      <SolutionMockup type={sol.mockupType} title={sol.title} />

                      {/* Open Operational Workflow Rail */}
                      <div className="mt-8 pt-2">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.16em] text-[#0A1120]">
                          Operational Workflow
                        </p>
                        <div className="mt-4 grid divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-3 sm:divide-x sm:divide-y-0">
                          {sol.workflowSteps.map((ws, i) => (
                            <div
                              key={ws.phase}
                              className="py-4 sm:px-4 sm:first:pl-0 sm:last:pr-0"
                            >
                              <span className="font-mono text-xs font-semibold text-[#083183]">
                                0{i + 1} · {ws.phase}
                              </span>
                              <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                                {ws.description}
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>
                  </div>
                </ScrollReveal>
              </div>
            </section>
          );
        })}
      </div>

      <FinalCTA />
    </>
  );
}
