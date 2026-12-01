import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { ScrollReveal, StaggerItem } from "@/components/motion/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { servicesData } from "@/content/services";
import { processStages } from "@/content/about";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore Cyberduce's ten core technology services: Custom Software, Web, Mobile, Enterprise ERP & CRM, UI/UX Design, AI Automation, Cloud & DevOps, Cybersecurity, IT Consulting, and Digital Transformation.",
  alternates: { canonical: "/services" },
};

export default function ServicesPage() {
  return (
    <>
      <PageHero
        eyebrow="Engineering Services"
        title="Full-Lifecycle Software, Design, Cloud & AI Capabilities."
        description="Ten specialized engineering practices designed to work independently or together—delivering resilient, custom technology tailored to your organization."
        breadcrumbs={[{ label: "Services" }]}
      />

      {/* Open Unboxed Editorial Service Spreads */}
      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container">
          <div className="border-t border-slate-300/80">
            {servicesData.map((service) => (
              <ScrollReveal key={service.id}>
                <article className="group relative border-b border-slate-300/80 py-10 transition-colors duration-300 hover:bg-white/70 sm:px-4 lg:py-12">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 ease-out group-hover:scale-x-100"
                  />

                  <div className="grid gap-8 lg:grid-cols-12 lg:items-start">
                    {/* Index & Category */}
                    <div className="flex items-baseline justify-between lg:col-span-2 lg:block">
                      <span className="font-display text-4xl font-light tracking-[-0.04em] text-[#083183]/45 transition-colors duration-300 group-hover:text-[#083183] sm:text-5xl">
                        {service.index}
                      </span>
                      <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#0C556D]">
                        {service.category}
                      </p>
                    </div>

                    {/* Title, Tagline & Narrative */}
                    <div className="lg:col-span-5">
                      <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#0A1120] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#083183] sm:text-3xl">
                        <Link href={`/services/${service.slug}`}>
                          {service.title}
                        </Link>
                      </h2>
                      <p className="mt-2 text-sm font-medium text-[#0C556D]">
                        {service.tagline}
                      </p>
                      <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                        {service.description}
                      </p>
                    </div>

                    {/* Open Deliverables Column */}
                    <div className="border-t border-slate-200 pt-5 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
                        Key Deliverables
                      </p>
                      <ul className="mt-3 space-y-2.5 text-sm text-[#334155]">
                        {service.deliverables.map((d) => (
                          <li key={d} className="flex items-start gap-2.5">
                            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                            <span>{d}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    {/* Action Link */}
                    <div className="flex items-center justify-start lg:col-span-1 lg:justify-end">
                      <Link
                        href={`/services/${service.slug}`}
                        aria-label={`Explore ${service.title}`}
                        className="inline-flex items-center gap-2 font-display text-xs font-semibold text-[#083183] transition-colors group-hover:text-[#309A5F]"
                      >
                        <span className="lg:hidden">Explore Service</span>
                        <ArrowUpRight className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                      </Link>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Five-Stage Horizontal Governance Rail */}
      <section className="site-section border-b border-slate-200 bg-white">
        <div className="site-container">
          <ScrollReveal className="mb-12 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
              Delivery Methodology
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0A1120] sm:text-4xl">
              Consistent Five-Stage Engineering Governance.
            </h2>
          </ScrollReveal>

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden h-[2px] w-full bg-brand-gradient lg:block"
            />
            <ScrollReveal
              staggerChildren
              className="grid gap-8 md:grid-cols-3 lg:grid-cols-5"
            >
              {processStages.map((stage) => (
                <StaggerItem key={stage.number}>
                  <div className="border-t border-slate-200 pt-6 lg:border-t-0 lg:pt-8">
                    <span className="font-display text-3xl font-light tracking-[-0.04em] text-[#083183]">
                      {stage.number}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-semibold text-[#0A1120]">
                      {stage.title}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#334155]">
                      {stage.description}
                    </p>
                  </div>
                </StaggerItem>
              ))}
            </ScrollReveal>
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
