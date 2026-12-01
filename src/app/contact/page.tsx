import type { Metadata } from "next";
import { Suspense } from "react";
import { PageHero } from "@/components/layout/PageHero";
import { ContactForm } from "@/components/contact/ContactForm";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Start a project or request a technical consultation with Cyberduce Information Technologies.",
  alternates: { canonical: "/contact" },
};

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's Scope Your Next Digital Platform."
        description="Share your operational goals, technical constraints, or modernization roadmap. Our engineering team responds with structured next steps."
        breadcrumbs={[{ label: "Contact Us" }]}
      />

      <section className="site-section bg-white">
        <div className="site-container">
          <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
            {/* Project Enquiry Form (Open) */}
            <div className="lg:col-span-7 xl:col-span-8">
              <Suspense fallback={<div className="h-[520px] bg-[#F6F8FB]" />}>
                <ContactForm />
              </Suspense>
            </div>

            {/* Right Open Contact Details & Consultation Column */}
            <aside className="space-y-10 lg:sticky lg:top-28 lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-12 xl:col-span-4">
              <div>
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
                  Contact Details
                </p>

                <dl className="mt-5 divide-y divide-slate-200 border-y border-slate-200 text-sm">
                  <div className="py-4">
                    <dt className="text-xs font-medium text-slate-500">
                      {siteConfig.contact.email.label}
                    </dt>
                    <dd className="mt-1 font-medium text-[#0A1120]">
                      {siteConfig.contact.email.value}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-xs font-medium text-slate-500">
                      {siteConfig.contact.phone.label}
                    </dt>
                    <dd className="mt-1 font-medium text-[#0A1120]">
                      {siteConfig.contact.phone.value}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-xs font-medium text-slate-500">
                      {siteConfig.contact.headquarters.label}
                    </dt>
                    <dd className="mt-1 font-medium text-[#0A1120]">
                      {siteConfig.contact.headquarters.value}
                    </dd>
                  </div>

                  <div className="py-4">
                    <dt className="text-xs font-medium text-slate-500">
                      {siteConfig.contact.hours.label}
                    </dt>
                    <dd className="mt-1 font-medium text-[#0A1120]">
                      {siteConfig.contact.hours.value}
                    </dd>
                  </div>
                </dl>
              </div>

              <div id="consultation" className="scroll-mt-28">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#083183]">
                  Technical Consultation
                </p>
                <h3 className="mt-2 font-display text-xl font-semibold text-[#0A1120]">
                  Discovery &amp; Architecture Review
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                  Not ready with a complete specification? Begin with a structured
                  discovery discussion with our software architects to map scope,
                  feasibility, security requirements, and delivery milestones.
                </p>
                <ul className="mt-5 space-y-2.5 border-t border-slate-200 pt-5 text-xs text-slate-600">
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#309A5F]" />
                    <span>Architecture and stack feasibility review</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#309A5F]" />
                    <span>Legacy migration and integration scoping</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <span className="h-1.5 w-1.5 rounded-full bg-[#309A5F]" />
                    <span>Phased delivery roadmap proposal</span>
                  </li>
                </ul>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
