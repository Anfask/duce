import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { SolutionMockup } from "@/components/visuals/SolutionMockup";
import { TechLogo } from "@/components/visuals/TechLogo";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { portfolioData, getPortfolioBySlug } from "@/content/portfolio";

const themeToMockup = {
  education: "education",
  examination: "examination",
  enterprise: "erp",
  event: "event",
} as const;

export function generateStaticParams() {
  return portfolioData.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) return {};
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/portfolio/${project.slug}` },
  };
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getPortfolioBySlug(slug);
  if (!project) notFound();

  const others = portfolioData.filter((p) => p.slug !== project.slug).slice(0, 2);

  return (
    <>
      <PageHero
        eyebrow={project.industry}
        title={project.title}
        description={project.summary}
        breadcrumbs={[
          { label: "Portfolio", href: "/portfolio" },
          { label: project.title },
        ]}
        aside={
          <div className="border-l-2 border-[#083183] pl-5 text-xs">
            <p className="font-mono uppercase tracking-[0.16em] text-[#0C556D]">
              Sector
            </p>
            <p className="mt-1.5 font-medium text-[#0A1120]">
              {project.clientName}
            </p>
            <p className="mt-1 text-slate-500">{project.category}</p>
          </div>
        }
      />

      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container">
          <SolutionMockup
            type={themeToMockup[project.visualTheme]}
            title={project.title}
          />

          {/* Open Challenge & Solution Split */}
          <div className="mt-14 grid divide-y divide-slate-200 border-y border-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <div className="py-10 lg:pr-12">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                The Challenge
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120]">
                Operational Context &amp; Bottlenecks
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                {project.challenge}
              </p>
            </div>

            <div className="py-10 lg:pl-12">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#083183]">
                The Solution
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120]">
                Engineered Architecture
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-[#334155] sm:text-base">
                {project.solution}
              </p>
            </div>
          </div>

          {/* Open Architecture Highlights + Deliverables + Unboxed Stack */}
          <div className="mt-12 grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                Architecture Highlights
              </p>
              <ul className="mt-5 divide-y divide-slate-200 border-y border-slate-200 text-sm leading-relaxed text-[#334155]">
                {project.architectureHighlights.map((hl, idx) => (
                  <li key={hl} className="flex items-start gap-4 py-4">
                    <span className="font-mono text-xs font-semibold text-[#083183]">
                      0{idx + 1}
                    </span>
                    <span>{hl}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-8 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10">
              <div>
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A1120]">
                  Deliverables
                </p>
                <ul className="mt-4 space-y-2.5 text-sm text-[#334155]">
                  {project.deliverables.map((d) => (
                    <li key={d} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 rounded-full bg-[#309A5F]" />
                      {d}
                    </li>
                  ))}
                </ul>
              </div>

              <div className="border-t border-slate-200 pt-7">
                <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#0A1120]">
                  Technology Stack
                </p>
                <div className="mt-4 flex flex-wrap items-center gap-x-6 gap-y-3">
                  {project.stack.map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-2 font-display text-sm font-medium text-[#0A1120]"
                    >
                      <TechLogo name={tech} size="sm" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Open Three-Column Key Platform Views */}
          <div className="mt-16">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
              Key Platform Views
            </p>
            <div className="mt-6 grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
              {project.galleryViews.map((view, idx) => (
                <div
                  key={view.label}
                  className="py-7 md:px-7 md:first:pl-0 md:last:pr-0"
                >
                  <span className="font-display text-3xl font-light tracking-[-0.04em] text-[#083183]">
                    0{idx + 1}
                  </span>
                  <h3 className="mt-3 font-display text-lg font-semibold text-[#0A1120]">
                    {view.label}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                    {view.caption}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* More Case Studies — Open Hairline Split */}
      <section className="site-section border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#0A1120]">
              Additional Case Studies
            </h2>
            <Link
              href="/portfolio"
              className="font-display text-sm font-semibold text-[#083183] hover:text-[#309A5F]"
            >
              All Portfolio
            </Link>
          </div>
          <div className="grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-2 md:divide-x md:divide-y-0">
            {others.map((o) => (
              <Link
                key={o.slug}
                href={`/portfolio/${o.slug}`}
                className="group block py-8 transition-colors md:px-8 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs text-[#0C556D]">{o.industry}</p>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#083183]" />
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#0A1120] group-hover:text-[#083183]">
                  {o.title}
                </h3>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
