"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { industriesData } from "@/content/industries";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function IndustriesSection() {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
      <div className="site-container">
        {/* Split Header */}
        <ScrollReveal className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-slate-300" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0C556D]">
                Industries Served
              </p>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A1120] sm:text-5xl lg:leading-[1.08]">
              <MaskedLine>Domain-Aware Engineering</MaskedLine>
              <MaskedLine delay={0.08} className="text-brand-gradient">
                Across Key Sectors.
              </MaskedLine>
            </h2>
          </div>

          <div className="lg:col-span-5 lg:text-right">
            <p className="max-w-md text-base leading-relaxed text-[#475569] lg:ml-auto">
              Architectural patterns, governance controls, and digital workflows
              shaped around each sector&apos;s operational realities.
            </p>
            <div className="mt-5">
              <Link
                href="/industries"
                className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-[#083183] transition-colors hover:text-[#309A5F]"
              >
                <span className="border-b border-[#083183]/40 pb-0.5 transition-colors group-hover:border-[#309A5F]">
                  Explore All Industries
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </ScrollReveal>

        {/* Unboxed Open Kinetic Typographic Directory */}
        <div className="border-t border-slate-300/80">
          {industriesData.map((industry, idx) => (
            <motion.div
              key={industry.id}
              initial={prefersReduced ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: "some" }}
              transition={{
                duration: 0.5,
                delay: Math.min(idx * 0.05, 0.28),
                ease: EDITORIAL_EASE,
              }}
              className="group relative border-b border-slate-300/80 transition-colors duration-300 hover:bg-white/80"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-brand-gradient transition-transform duration-400 ease-out group-hover:scale-y-100"
              />

              <Link
                href={`/industries#${industry.id}`}
                className="grid gap-4 py-7 sm:px-5 lg:grid-cols-12 lg:items-center"
              >
                <div className="flex items-baseline gap-4 lg:col-span-4">
                  <span className="font-mono text-xs font-semibold text-[#083183]">
                    {industry.index}
                  </span>
                  <h3 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#0A1120] transition-all duration-300 group-hover:translate-x-1.5 group-hover:text-[#083183] sm:text-[1.75rem]">
                    {industry.name}
                  </h3>
                </div>

                <p className="text-sm leading-relaxed text-[#334155] lg:col-span-5 sm:text-base">
                  {industry.summary}
                </p>

                <div className="flex items-center justify-between gap-4 lg:col-span-3 lg:justify-end">
                  <span className="font-mono text-xs font-medium text-[#0C556D]">
                    {industry.solutions[0].split(" ").slice(0, 4).join(" ")}
                  </span>
                  <ArrowRight className="h-4 w-4 shrink-0 text-slate-500 transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#083183]" />
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
