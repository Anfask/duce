"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { buttonVariants } from "@/components/ui/button";
import { HeroHorizonCanvas } from "@/components/visuals/HeroHorizonCanvas";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const heroPillars = [
  {
    index: "01",
    title: "Custom Software & Web",
    detail: "Modular web applications, APIs, and cross-platform mobile systems.",
  },
  {
    index: "02",
    title: "Enterprise & Institutional ERP",
    detail: "Education, examination, registration, and multi-branch business platforms.",
  },
  {
    index: "03",
    title: "Cloud, Security & AI Automation",
    detail: "Resilient cloud architecture paired with practical OpenAI workflows.",
  },
];

export function HeroSection() {
  const prefersReduced = useReducedMotion();

  return (
    <section className="relative overflow-hidden border-b border-slate-200 bg-white pt-24 sm:pt-32 lg:pt-36">
      {/* Subtle Architectural Radial Top Illumination on Pure White */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[420px]"
        style={{
          background:
            "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(8, 49, 131, 0.055) 0%, rgba(12, 85, 109, 0.035) 45%, rgba(255, 255, 255, 0) 78%)",
        }}
      />

      {/* Horizontally Centered Editorial Typography Stage */}
      <div className="site-container relative z-10 flex flex-col items-center justify-center pb-4 text-center sm:pb-6">
        <h1 className="font-display text-4xl leading-[1.04] font-semibold tracking-[-0.045em] text-[#0A1120] sm:text-5xl lg:text-[4.25rem] xl:text-[4.75rem]">
          <span className="block overflow-hidden pb-1">
            <motion.span
              initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.06, ease: EDITORIAL_EASE }}
              className="block"
            >
              Engineering the Future.
            </motion.span>
          </span>
          <span className="block overflow-hidden pb-1.5">
            <motion.span
              initial={prefersReduced ? false : { y: "100%", opacity: 0 }}
              animate={{ y: "0%", opacity: 1 }}
              transition={{ duration: 0.8, delay: 0.16, ease: EDITORIAL_EASE }}
              className="block text-brand-gradient"
            >
              Building Digital Possibilities.
            </motion.span>
          </span>
        </h1>

        <motion.p
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.28, ease: EDITORIAL_EASE }}
          className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg"
        >
          We engineer intelligent digital experiences, enterprise platforms and
          scalable technology solutions that empower businesses to move forward.
        </motion.p>

        <motion.div
          initial={prefersReduced ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, delay: 0.36, ease: EDITORIAL_EASE }}
          className="mt-7 flex w-full max-w-xs flex-col items-stretch justify-center gap-3 sm:max-w-none sm:flex-row sm:items-center sm:gap-3.5"
        >
          <Link
            href="/services"
            className={`${buttonVariants({ variant: "brand", size: "lg" })} w-full sm:w-auto`}
          >
            Explore Our Expertise
          </Link>
          <Link
            href="/contact"
            className={`${buttonVariants({ variant: "outline", size: "lg" })} w-full sm:w-auto`}
          >
            Start a Project
          </Link>
        </motion.div>
      </div>

      {/* Panoramic Interactive 3D Perspective Wave Horizon */}
      <motion.div
        initial={prefersReduced ? false : { opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.0, delay: 0.25, ease: EDITORIAL_EASE }}
        className="relative z-10 w-full"
      >
        <HeroHorizonCanvas />
      </motion.div>

      {/* Clean Centered Unboxed Three-Column Architectural Summary */}
      <div className="relative z-10 border-t border-slate-200 bg-white">
        <div className="site-container grid divide-y divide-slate-200 md:grid-cols-3 md:divide-x md:divide-y-0">
          {heroPillars.map((pillar, idx) => (
            <motion.div
              key={pillar.index}
              initial={prefersReduced ? false : { opacity: 0, y: 14 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{
                duration: 0.6,
                delay: 0.4 + idx * 0.08,
                ease: EDITORIAL_EASE,
              }}
              className="py-6 text-center md:px-8"
            >
              <div className="inline-flex items-baseline justify-center gap-2.5">
                <span className="font-mono text-xs font-semibold text-[#083183]">
                  {pillar.index}
                </span>
                <h2 className="font-display text-sm font-semibold text-[#0A1120] sm:text-base">
                  {pillar.title}
                </h2>
              </div>
              <p className="mx-auto mt-1.5 max-w-xs text-xs leading-relaxed text-[#475569] sm:text-sm">
                {pillar.detail}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
