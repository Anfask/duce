"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { TechLogo } from "@/components/visuals/TechLogo";
import { technologyCategories } from "@/content/technologies";
import { cn } from "@/lib/utils";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function TechEcosystemSection() {
  const [activeCategory, setActiveCategory] = useState<string>("all");
  const prefersReduced = Boolean(useReducedMotion());

  const visibleCategories =
    activeCategory === "all"
      ? technologyCategories
      : technologyCategories.filter((cat) => cat.id === activeCategory);

  return (
    <section className="site-section border-b border-slate-200 bg-white">
      <div className="site-container">
        {/* Centered Header */}
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-slate-300" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0C556D]">
              Technology Ecosystem
            </p>
            <span className="h-px w-8 bg-slate-300" />
          </div>

          <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A1120] sm:text-5xl lg:leading-[1.08]">
            <MaskedLine>Proven Engineering Stack</MaskedLine>
            <MaskedLine delay={0.08} className="text-brand-gradient">
              Across Every Layer.
            </MaskedLine>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            We standardize on mature frameworks, relational and document
            databases, global cloud infrastructure, and applied AI tools.
          </p>
        </ScrollReveal>

        {/* Unboxed Hairline Underline Layer Filter */}
        <div className="no-scrollbar -mx-4 mt-10 flex items-center justify-start gap-1 overflow-x-auto border-b border-slate-200 px-4 pb-px sm:mx-0 sm:mt-12 sm:px-0 lg:justify-center">
          {[{ id: "all", name: "All Layers" }, ...technologyCategories].map(
            (cat) => {
              const active = activeCategory === cat.id;
              return (
                <button
                  key={cat.id}
                  type="button"
                  onClick={() => setActiveCategory(cat.id)}
                  className={cn(
                    "relative min-h-[44px] shrink-0 px-3.5 py-3.5 text-xs font-medium transition-colors cursor-pointer sm:px-4 sm:text-sm",
                    active
                      ? "text-[#083183]"
                      : "text-slate-600 hover:text-[#0A1120]"
                  )}
                >
                  <span>{cat.name}</span>
                  {active && (
                    <motion.span
                      layoutId="tech-ecosystem-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-brand-gradient"
                    />
                  )}
                </button>
              );
            }
          )}
        </div>

        {/* Open Unboxed Architectural Horizontal Ledger */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCategory}
            initial={prefersReduced ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
            className="divide-y divide-slate-200"
          >
            {visibleCategories.map((cat) => (
              <div
                key={cat.id}
                className="grid gap-8 py-9 lg:grid-cols-12 lg:items-center"
              >
                {/* Left Layer Identity */}
                <div className="lg:col-span-4">
                  <div className="flex items-baseline gap-3">
                    <span className="font-mono text-xs font-semibold text-[#083183]">
                      {cat.index}
                    </span>
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0A1120]">
                      {cat.name}
                    </h3>
                  </div>
                  <p className="mt-2 text-sm leading-relaxed text-[#475569] sm:pl-7">
                    {cat.summary}
                  </p>
                </div>

                {/* Right Open Standalone Brand Logo Items (Zero Boxes) */}
                <div className="grid gap-6 sm:grid-cols-2 lg:col-span-8 lg:grid-cols-3">
                  {cat.items.map((tech) => (
                    <div
                      key={tech.name}
                      className="flex items-start gap-3.5"
                    >
                      <div className="mt-0.5 shrink-0">
                        <TechLogo name={tech.name} size="lg" />
                      </div>
                      <div>
                        <p className="font-display text-base font-semibold text-[#0A1120]">
                          {tech.name}
                        </p>
                        <p className="mt-0.5 font-mono text-xs uppercase tracking-[0.1em] text-[#0C556D]">
                          {tech.focus}
                        </p>
                        {activeCategory !== "all" && (
                          <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                            {tech.usage}
                          </p>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>

        {/* Bottom Link */}
        <div className="mt-6 flex justify-center border-t border-slate-200 pt-8">
          <Link
            href="/technologies"
            className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-[#083183] transition-colors hover:text-[#309A5F]"
          >
            <span className="border-b border-[#083183]/40 pb-0.5 transition-colors group-hover:border-[#309A5F]">
              Inspect Full Infrastructure &amp; Stack Architecture
            </span>
            <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </section>
  );
}
