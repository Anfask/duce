import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeader } from "@/components/ui/section-header";
import { ScrollReveal, StaggerItem } from "@/components/motion/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { buttonVariants } from "@/components/ui/button";
import { aboutData } from "@/content/about";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Cyberduce Information Technologies — our mission, vision, engineering philosophy, values, and journey building resilient digital platforms.",
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow={aboutData.eyebrow}
        title={aboutData.headline}
        description={aboutData.intro}
        breadcrumbs={[{ label: "About Us" }]}
      />

      {/* Mission & Vision — Open Split Spread */}
      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container">
          <div className="grid divide-y divide-slate-200 border-y border-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <ScrollReveal className="py-10 lg:py-12 lg:pr-14">
              <div className="mb-4 h-[2px] w-12 bg-[#083183]" />
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                Purpose
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120] sm:text-3xl">
                {aboutData.mission.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                {aboutData.mission.body}
              </p>
            </ScrollReveal>

            <ScrollReveal delay={0.06} className="py-10 lg:py-12 lg:pl-14">
              <div className="mb-4 h-[2px] w-12 bg-[#309A5F]" />
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#309A5F]">
                Horizon
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120] sm:text-3xl">
                {aboutData.vision.title}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                {aboutData.vision.body}
              </p>
            </ScrollReveal>
          </div>
        </div>
      </section>

      {/* Core Values — Open Four-Column Hairline Strip */}
      <section className="site-section border-b border-slate-200 bg-white">
        <div className="site-container">
          <SectionHeader
            eyebrow="Core Values"
            title="Principles That Guide Every Engagement."
            description="Our culture prioritizes engineering honesty, user clarity, security hygiene, and lasting technical partnerships."
          />

          <ScrollReveal
            staggerChildren
            className="grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x"
          >
            {aboutData.values.map((val, idx) => (
              <StaggerItem
                key={val.index}
                className={`py-8 md:py-9 ${
                  idx >= 2 ? "md:border-t md:border-slate-200 lg:border-t-0" : ""
                } ${
                  idx % 2 === 0 ? "md:pr-8" : "md:pl-8"
                } lg:px-7 lg:first:pl-0 lg:last:pr-0`}
              >
                <div className="group flex h-full flex-col justify-between">
                  <div>
                    <span className="font-display text-4xl font-light tracking-[-0.04em] text-[#083183]/45 transition-colors duration-300 group-hover:text-[#083183]">
                      {val.index}
                    </span>
                    <h3 className="mt-4 font-display text-xl font-semibold text-[#0A1120]">
                      {val.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                      {val.description}
                    </p>
                  </div>
                </div>
              </StaggerItem>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Engineering Philosophy — Open Sticky Split Ledger */}
      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container">
          <div className="grid gap-12 lg:grid-cols-12">
            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                Engineering Philosophy
              </p>
              <h2 className="mt-3 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A1120] sm:text-4xl">
                Designed to Endure Beyond Launch Day.
              </h2>
              <p className="mt-4 text-base leading-relaxed text-[#475569]">
                Software becomes valuable when teams rely on it every day and can
                adapt it cleanly as requirements grow.
              </p>
            </div>
            <div className="divide-y divide-slate-300/80 border-y border-slate-300/80 lg:col-span-7">
              {aboutData.philosophy.map((item, i) => (
                <div key={item.label} className="grid gap-3 py-7 sm:grid-cols-12">
                  <span className="font-mono text-xs font-semibold text-[#083183] sm:col-span-2">
                    0{i + 1}
                  </span>
                  <div className="sm:col-span-10">
                    <h3 className="font-display text-xl font-semibold text-[#0A1120]">
                      {item.label}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                      {item.detail}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Team Structure — Open Two-Column Architectural Index */}
      <section className="site-section border-b border-slate-200 bg-white">
        <div className="site-container">
          <SectionHeader
            eyebrow="Our Team"
            title="Multidisciplinary Practice Leads & Engineers."
            description="Structured across four specialized delivery practices working closely from discovery through production support."
            action={
              <Link
                href="/careers"
                className={buttonVariants({ variant: "outline", size: "md" })}
              >
                Explore Careers
              </Link>
            }
          />

          <ScrollReveal staggerChildren className="grid gap-x-14 md:grid-cols-2">
            {aboutData.teamRoles.map((team, idx) => (
              <StaggerItem key={team.role}>
                <div className="group relative border-t border-slate-200 py-8">
                  <span
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-x-0 top-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100"
                  />
                  <span className="font-mono text-xs font-semibold text-[#0C556D]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-2.5 font-display text-xl font-semibold text-[#0A1120]">
                    {team.role}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {team.focus}
                  </p>
                </div>
              </StaggerItem>
            ))}
          </ScrollReveal>
        </div>
      </section>

      {/* Company Journey — Open Horizontal Timeline */}
      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container">
          <SectionHeader
            eyebrow="Company Journey"
            title="Steady Evolution Driven by Real Technical Problems."
          />

          <div className="relative">
            <div
              aria-hidden="true"
              className="hidden h-[2px] w-full bg-brand-gradient lg:block"
            />
            <ScrollReveal
              staggerChildren
              className="grid gap-10 md:grid-cols-2 lg:grid-cols-4 lg:gap-8"
            >
              {aboutData.journey.map((step, i) => (
                <StaggerItem key={step.phase}>
                  <div className="border-t border-slate-300 pt-6 lg:border-t-0 lg:pt-8">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#083183]">
                      0{i + 1} · {step.phase}
                    </span>
                    <h3 className="mt-3 font-display text-xl font-semibold text-[#0A1120]">
                      {step.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {step.description}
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
