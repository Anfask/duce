import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { PageHero } from "@/components/layout/PageHero";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { TechLogo } from "@/components/visuals/TechLogo";
import { buttonVariants } from "@/components/ui/button";
import { servicesData, getServiceBySlug } from "@/content/services";

export function generateStaticParams() {
  return servicesData.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) return {};
  return {
    title: service.title,
    description: service.summary,
    alternates: { canonical: `/services/${service.slug}` },
  };
}

export default async function ServiceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const service = getServiceBySlug(slug);
  if (!service) notFound();

  const related = servicesData.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <PageHero
        eyebrow={service.category}
        title={service.title}
        description={service.description}
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.title },
        ]}
        aside={
          <Link
            href={`/contact?service=${encodeURIComponent(service.title)}`}
            className={buttonVariants({ variant: "brand", size: "lg" })}
          >
            Discuss This Service
          </Link>
        }
      />

      {/* Benefits & Deliverables — Open Split Hairline Columns */}
      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container">
          <div className="grid divide-y divide-slate-200 border-y border-slate-200 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
            <div className="py-10 lg:py-12 lg:pr-14">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                Benefits
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120] sm:text-3xl">
                Operational Advantages
              </h2>
              <ul className="mt-6 space-y-4 text-sm leading-relaxed text-[#334155]">
                {service.benefits.map((b) => (
                  <li key={b} className="flex items-start gap-3">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                    <span>{b}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="py-10 lg:py-12 lg:pl-14">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#083183]">
                Deliverables
              </p>
              <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120] sm:text-3xl">
                What Your Team Receives
              </h2>
              <div className="mt-6 divide-y divide-slate-200 border-t border-slate-200">
                {service.deliverables.map((d, i) => (
                  <div key={d} className="flex items-baseline gap-4 py-4">
                    <span className="font-mono text-xs font-semibold text-[#083183]">
                      0{i + 1}
                    </span>
                    <span className="text-sm font-medium text-[#0A1120]">{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Methodology Timeline & Open Primary Stack */}
      <section className="site-section border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="grid gap-14 lg:grid-cols-12">
            <div className="lg:col-span-7">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                Methodology
              </p>
              <h2 className="mt-2 font-display text-3xl font-semibold text-[#0A1120]">
                How We Execute {service.shortTitle}
              </h2>
              <div className="mt-8 divide-y divide-slate-200 border-y border-slate-200">
                {service.methodology.map((m, idx) => (
                  <div key={m.step} className="grid gap-3 py-6 sm:grid-cols-12">
                    <span className="font-mono text-xs font-semibold text-[#083183] sm:col-span-3">
                      Phase 0{idx + 1}
                    </span>
                    <div className="sm:col-span-9">
                      <h3 className="font-display text-xl font-semibold text-[#0A1120]">
                        {m.step}
                      </h3>
                      <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                        {m.detail}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start lg:border-l lg:border-slate-200 lg:pl-12">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                Technologies
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#0A1120]">
                Primary Engineering Stack
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                Every engagement uses proven, maintainable technologies supported
                across our engineering practice.
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-4 border-y border-slate-200 py-6">
                {service.technologies.map((tech) => (
                  <div key={tech} className="inline-flex items-center gap-2.5">
                    <TechLogo name={tech} size="md" />
                    <span className="font-display text-sm font-medium text-[#0A1120]">
                      {tech}
                    </span>
                  </div>
                ))}
              </div>
              <div className="mt-6">
                <Link
                  href="/technologies"
                  className="inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[#083183] transition-colors hover:text-[#309A5F]"
                >
                  <span>View full technology stack</span>
                  <ArrowUpRight className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Related Services — Open Three-Column Hairline Strip */}
      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container">
          <div className="mb-10 flex items-center justify-between">
            <h2 className="font-display text-2xl font-semibold text-[#0A1120]">
              Related Capabilities
            </h2>
            <Link
              href="/services"
              className="font-display text-sm font-semibold text-[#083183] hover:text-[#309A5F]"
            >
              All Services
            </Link>
          </div>
          <div className="grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
            {related.map((item) => (
              <Link
                key={item.id}
                href={`/services/${item.slug}`}
                className="group block py-8 transition-colors md:px-7 md:first:pl-0 md:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <p className="font-mono text-xs text-[#0C556D]">{item.category}</p>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#083183]" />
                </div>
                <h3 className="mt-3 font-display text-xl font-semibold text-[#0A1120] transition-colors group-hover:text-[#083183]">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  {item.summary}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA
        headline={`Ready to Scope ${service.shortTitle}?\nLet's Architect Your Solution.`}
      />
    </>
  );
}
