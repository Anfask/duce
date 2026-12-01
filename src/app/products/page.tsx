import type { Metadata } from "next";
import Link from "next/link";
import { PageHero } from "@/components/layout/PageHero";
import { SolutionMockup } from "@/components/visuals/SolutionMockup";
import { TechLogo } from "@/components/visuals/TechLogo";
import { ScrollReveal } from "@/components/motion/Reveal";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { buttonVariants } from "@/components/ui/button";
import { cms } from "@/lib/cms";

export const metadata: Metadata = {
  title: "Products",
  description:
    "Explore Cyberduce's modular software platforms — Education ERP, Examination Management Suite, Event Platforms, and Enterprise ERP.",
  alternates: { canonical: "/products" },
};

export default function ProductsPage() {
  const products = cms.getFlagshipProducts();

  return (
    <>
      <PageHero
        eyebrow="Software Products"
        title="Modular Platforms Engineered for Institutional & Enterprise Operations."
        description="Cyberduce's core software suites combine proven architectural foundations with flexible customization—deployable on dedicated cloud infrastructure."
        breadcrumbs={[{ label: "Products" }]}
      />

      {/* Alternating Open Full-Bleed Product Spreads */}
      {products.map((product, idx) => (
        <section
          key={product.id}
          className={`site-section border-b border-slate-200 ${
            idx % 2 === 0 ? "bg-[#F6F8FB]" : "bg-white"
          }`}
        >
          <div className="site-container">
            <ScrollReveal>
              <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
                <div
                  className={
                    idx % 2 === 1 ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"
                  }
                >
                  <SolutionMockup type={product.mockupType} title={product.title} />
                </div>

                <div
                  className={
                    idx % 2 === 1
                      ? "lg:order-1 lg:col-span-5 lg:border-r lg:border-slate-200 lg:pr-10"
                      : "lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10"
                  }
                >
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                    {product.index} · {product.category}
                  </p>
                  <h2 className="mt-2 font-display text-2xl font-semibold text-[#0A1120] sm:text-3xl">
                    {product.title}
                  </h2>
                  <p className="mt-4 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {product.overview}
                  </p>

                  <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-6 text-sm text-[#334155]">
                    {product.features.map((f) => (
                      <li key={f} className="flex items-start gap-2.5">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                        <span>{f}</span>
                      </li>
                    ))}
                  </ul>

                  {/* Unboxed Standalone Stack Strip */}
                  <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2.5 border-t border-slate-200 pt-5">
                    {product.stack.map((tech) => (
                      <span
                        key={tech}
                        className="inline-flex items-center gap-2 font-mono text-xs text-[#334155]"
                      >
                        <TechLogo name={tech} size="xs" />
                        <span>{tech}</span>
                      </span>
                    ))}
                  </div>

                  <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <Link
                      href={`/contact?topic=${encodeURIComponent(product.title)}`}
                      className={`${buttonVariants({ variant: "brand", size: "md" })} w-full sm:w-auto`}
                    >
                      Schedule Product Demo
                    </Link>
                    <Link
                      href={`/solutions#${product.id}`}
                      className={`${buttonVariants({ variant: "outline", size: "md" })} w-full sm:w-auto`}
                    >
                      Architecture Details
                    </Link>
                  </div>
                </div>
              </div>
            </ScrollReveal>
          </div>
        </section>
      ))}

      <FinalCTA
        headline={
          "Need a Tailored Platform Deployment?\nLet's Configure It Around Your Operations."
        }
      />
    </>
  );
}
