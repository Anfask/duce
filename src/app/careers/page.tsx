import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { CareersExperience } from "@/components/careers/CareersExperience";
import { ScrollReveal, StaggerItem } from "@/components/motion/Reveal";
import { careersData } from "@/content/careers";

export const metadata: Metadata = {
  title: "Careers",
  description:
    "Explore engineering, design, and cloud opportunities at Cyberduce Information Technologies.",
  alternates: { canonical: "/careers" },
};

export default function CareersPage() {
  return (
    <>
      <PageHero
        eyebrow="Careers"
        title="Build Meaningful Software With People Who Care About the Craft."
        description="We welcome thoughtful engineers, product designers, and cloud specialists who value clean architecture, honest technical dialogue, and lasting impact."
        breadcrumbs={[{ label: "Careers" }]}
      />

      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0C556D]">
              Culture
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold tracking-[-0.025em] text-[#0A1120] sm:text-4xl">
              How We Work Together.
            </h2>
          </div>

          <ScrollReveal
            staggerChildren
            className="grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x"
          >
            {careersData.culturePillars.map((pillar, idx) => (
              <StaggerItem
                key={pillar.index}
                className={`py-8 md:py-9 ${
                  idx >= 2 ? "md:border-t md:border-slate-200 lg:border-t-0" : ""
                } ${
                  idx % 2 === 0 ? "md:pr-8" : "md:pl-8"
                } lg:px-7 lg:first:pl-0 lg:last:pr-0`}
              >
                <div className="flex h-full flex-col">
                  <span className="font-mono text-sm font-semibold text-[#083183]">
                    {pillar.index}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.015em] text-[#0A1120]">
                    {pillar.title}
                  </h3>
                  <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                    {pillar.description}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </ScrollReveal>
        </div>
      </section>

      <section className="site-section bg-white">
        <div className="site-container">
          <CareersExperience />
        </div>
      </section>
    </>
  );
}
