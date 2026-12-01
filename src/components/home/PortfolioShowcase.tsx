"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { portfolioData } from "@/content/portfolio";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PortfolioShowcase() {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
      <div className="site-container">
          {/* Editorial Header */}
          <ScrollReveal className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
            <div className="lg:col-span-8">
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="h-px w-8 bg-slate-300" />
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0C556D]">
                  Selected Work &amp; Case Studies
                </p>
              </div>
              <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A1120] sm:text-5xl lg:leading-[1.06]">
                <MaskedLine>Platforms Engineered for</MaskedLine>
                <MaskedLine delay={0.08} className="text-brand-gradient">
                  Real-World Operations.
                </MaskedLine>
              </h2>
            </div>
            <div className="lg:col-span-4 lg:flex lg:justify-end">
              <Link
                href="/portfolio"
                className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-[#083183] transition-colors hover:text-[#309A5F]"
              >
                <span className="border-b border-[#083183]/40 pb-0.5 transition-colors group-hover:border-[#309A5F]">
                  View Full Portfolio
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </ScrollReveal>

          {/* Unboxed Full-Width Magazine Case Study Spreads */}
          <div className="border-t border-slate-300/80">
            {portfolioData.map((project, idx) => (
              <motion.article
                key={project.id}
                initial={prefersReduced ? false : { opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.6,
                  delay: idx * 0.06,
                  ease: EDITORIAL_EASE,
                }}
                className="group relative border-b border-slate-300/80 transition-colors duration-300 hover:bg-white/80"
              >
                {/* Animated Bottom Brand Hairline Sweep */}
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 ease-out group-hover:scale-x-100"
                />

                <Link
                  href={`/portfolio/${project.slug}`}
                  className="grid gap-8 py-10 sm:px-4 lg:grid-cols-12 lg:items-start lg:py-12"
                >
                  {/* Oversized Editorial Index & Sector */}
                  <div className="flex items-baseline justify-between lg:col-span-2 lg:block">
                    <span className="font-display text-4xl font-light tracking-[-0.04em] text-[#083183]/45 transition-colors duration-300 group-hover:text-[#083183] sm:text-5xl">
                      {project.index}
                    </span>
                    <p className="mt-2 font-mono text-xs uppercase tracking-[0.14em] text-[#0C556D]">
                      {project.industry}
                    </p>
                  </div>

                  {/* Title & Editorial Summary */}
                  <div className="lg:col-span-5">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#0A1120] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#083183] sm:text-3xl">
                      {project.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-[#334155] sm:text-base">
                      {project.summary}
                    </p>
                  </div>

                  {/* Unboxed Challenge -> Solution Editorial Columns */}
                  <div className="grid gap-5 border-t border-slate-200 pt-5 sm:grid-cols-2 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-7">
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-slate-600">
                        Challenge
                      </p>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#475569]">
                        {project.challenge}
                      </p>
                    </div>
                    <div>
                      <p className="font-mono text-xs font-semibold uppercase tracking-[0.14em] text-[#083183]">
                        Architecture
                      </p>
                      <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-[#334155]">
                        {project.solution}
                      </p>
                    </div>
                  </div>

                  {/* Arrow Action */}
                  <div className="flex items-center justify-between lg:col-span-1 lg:justify-end">
                    <span className="font-display text-xs font-semibold text-[#083183] lg:hidden">
                      Read Case Study
                    </span>
                    <span
                      aria-hidden="true"
                      className="inline-flex h-11 w-11 items-center justify-center rounded-full border border-slate-300 bg-white text-[#0A1120] transition-all duration-300 group-hover:border-[#083183] group-hover:bg-[#083183] group-hover:text-white"
                    >
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5" />
                    </span>
                  </div>
                </Link>
              </motion.article>
            ))}
          </div>
      </div>
    </section>
  );
}
