"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { whyCyberducePillars } from "@/content/about";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function WhyCyberduceSection() {
  const prefersReduced = Boolean(useReducedMotion());

  return (
    <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
      <div className="site-container">
        <div className="grid gap-14 lg:grid-cols-12 lg:items-start">
          {/* Left Sticky Editorial Manifesto */}
          <div className="lg:sticky lg:top-28 lg:col-span-5">
            <ScrollReveal>
              <div className="mb-4 inline-flex items-center gap-3">
                <span className="h-px w-8 bg-slate-300" />
                <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0C556D]">
                  Why Cyberduce
                </p>
              </div>

              <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A1120] sm:text-5xl lg:leading-[1.06]">
                <MaskedLine>Built as an Engineering</MaskedLine>
                <MaskedLine delay={0.08} className="text-brand-gradient">
                  Practice, Not a Template Agency.
                </MaskedLine>
              </h2>

              <p className="mt-6 text-base leading-relaxed text-[#475569]">
                Organizations choose Cyberduce when software is foundational to
                how they operate—when architecture, security, performance, and
                long-term maintainability matter.
              </p>

              <div className="mt-8">
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-[#083183] transition-colors hover:text-[#309A5F]"
                >
                  <span className="border-b border-[#083183]/40 pb-0.5 transition-colors group-hover:border-[#309A5F]">
                    About our standards and team
                  </span>
                  <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
                </Link>
              </div>
            </ScrollReveal>
          </div>

          {/* Right Open Unboxed Hairline-Ruled Principles Ledger */}
          <div className="border-t border-slate-300/80 lg:col-span-7">
            {whyCyberducePillars.map((pillar, idx) => (
              <motion.div
                key={pillar.index}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: Math.min(idx * 0.06, 0.28),
                  ease: EDITORIAL_EASE,
                }}
                className="group relative grid gap-3 border-b border-slate-300/80 py-8 transition-colors duration-300 hover:bg-white/75 sm:grid-cols-12 sm:px-4"
              >
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-y-0 left-0 w-[3px] origin-top scale-y-0 bg-brand-gradient transition-transform duration-400 ease-out group-hover:scale-y-100"
                />
                <div className="sm:col-span-2">
                  <span className="font-display text-2xl font-light text-[#083183]/50 transition-colors duration-300 group-hover:text-[#083183]">
                    {pillar.index}
                  </span>
                </div>
                <div className="sm:col-span-10">
                  <h3 className="font-display text-xl font-semibold tracking-[-0.02em] text-[#0A1120] transition-colors group-hover:text-[#083183] sm:text-2xl">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#334155] sm:text-base">
                    {pillar.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
