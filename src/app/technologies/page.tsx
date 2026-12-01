import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { ScrollReveal } from "@/components/motion/Reveal";
import { TechLogo } from "@/components/visuals/TechLogo";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { technologyCategories } from "@/content/technologies";

export const metadata: Metadata = {
  title: "Technologies",
  description:
    "Explore Cyberduce's engineering stack across Frontend (React, Next.js, Vue.js), Backend (Laravel, PHP, Node.js), Mobile (Flutter, React Native), Databases, Cloud, DevOps, and AI.",
  alternates: { canonical: "/technologies" },
};

const infrastructureCapabilities = [
  {
    title: "Containerized Parity",
    detail:
      "Dockerized runtime definitions ensure consistent behavior from development environments through staging and cloud production.",
  },
  {
    title: "Automated CI/CD Verification",
    detail:
      "GitHub Actions workflows enforce strict typechecks, automated tests, linting, and predictable production releases.",
  },
  {
    title: "Edge Protection & Caching",
    detail:
      "Cloudflare WAF rules, TLS enforcement, DDoS mitigation, and global caching keep mission-critical portals fast and resilient.",
  },
  {
    title: "Multi-Cloud Flexibility",
    detail:
      "Workloads engineered cleanly for AWS and Oracle Cloud without unnecessary proprietary lock-in.",
  },
];

export default function TechnologiesPage() {
  return (
    <>
      <PageHero
        eyebrow="Technology Ecosystem"
        title="Disciplined Stack Choices Built for Speed, Longevity & Scale."
        description="We standardize on mature, actively supported technologies across web, backend, mobile, databases, cloud, DevOps, and applied AI."
        breadcrumbs={[{ label: "Technologies" }]}
      />

      {/* Open Hairline-Divided Technology Stack Bands */}
      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container">
          <div className="divide-y divide-slate-300/80 border-y border-slate-300/80">
            {technologyCategories.map((cat, cIdx) => (
              <ScrollReveal key={cat.id}>
                <div className="grid gap-10 py-12 lg:grid-cols-12 lg:items-start lg:py-14">
                  <div className="lg:col-span-4">
                    <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0C556D]">
                      0{cIdx + 1} · {cat.role}
                    </p>
                    <h2 className="mt-2 font-display text-3xl font-semibold text-[#0A1120]">
                      {cat.name}
                    </h2>
                    <p className="mt-3 text-sm leading-relaxed text-[#475569]">
                      {cat.summary}
                    </p>
                  </div>

                  <div className="grid gap-x-8 gap-y-8 sm:grid-cols-2 lg:col-span-8 lg:border-l lg:border-slate-200 lg:pl-10 xl:grid-cols-3">
                    {cat.items.map((item) => (
                      <div key={item.name} className="group">
                        <div className="flex items-center gap-3">
                          <TechLogo name={item.name} size="lg" />
                          <div>
                            <h3 className="font-display text-lg font-semibold text-[#0A1120] transition-colors group-hover:text-[#083183]">
                              {item.name}
                            </h3>
                            <p className="font-mono text-xs text-[#083183]">
                              {item.focus}
                            </p>
                          </div>
                        </div>
                        <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                          {item.usage}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </section>

      {/* Open Four-Column Operational Standards Strip */}
      <section className="site-section border-b border-slate-200 bg-white">
        <div className="site-container">
          <div className="mb-12 max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#0C556D]">
              Infrastructure &amp; Reliability
            </p>
            <h2 className="mt-2 font-display text-3xl font-semibold text-[#0A1120] sm:text-4xl">
              Operational Standards Behind Every Deployment.
            </h2>
          </div>

          <div className="grid divide-y divide-slate-200 border-y border-slate-200 md:grid-cols-2 md:divide-y-0 lg:grid-cols-4 lg:divide-x">
            {infrastructureCapabilities.map((cap, idx) => (
              <div
                key={cap.title}
                className={`py-8 md:py-9 ${
                  idx >= 2 ? "md:border-t md:border-slate-200 lg:border-t-0" : ""
                } ${
                  idx % 2 === 0 ? "md:pr-8" : "md:pl-8"
                } lg:px-7 lg:first:pl-0 lg:last:pr-0`}
              >
                <span className="font-display text-3xl font-light tracking-[-0.04em] text-[#083183]">
                  0{idx + 1}
                </span>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0A1120]">
                  {cap.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-[#334155]">
                  {cap.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
