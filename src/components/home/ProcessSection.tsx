"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useSpring,
} from "framer-motion";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { processStages } from "@/content/about";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function ProcessSection() {
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReduced = Boolean(useReducedMotion());
  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start 78%", "end 62%"],
  });
  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
  });

  return (
    <section className="site-section border-b border-slate-200 bg-white">
      <div className="site-container">
        {/* Centered Editorial Header */}
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-slate-300" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0C556D]">
              Development Process
            </p>
            <span className="h-px w-8 bg-slate-300" />
          </div>

          <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A1120] sm:text-5xl lg:leading-[1.08]">
            <MaskedLine>Five Disciplined Stages</MaskedLine>
            <MaskedLine delay={0.08} className="text-brand-gradient">
              From Discovery to Production.
            </MaskedLine>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Transparent engineering milestones that reduce ambiguity, validate
            architecture early, and ship dependable software.
          </p>
        </ScrollReveal>

        {/* Unboxed Open Continuous Horizontal Timeline */}
        <div ref={trackRef} className="relative mt-16 lg:mt-20">
          {/* Scroll-Scrubbed Continuous Brand Spine (Desktop) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-[18px] right-0 left-0 hidden h-[2px] bg-slate-200 lg:block"
          >
            <motion.div
              style={prefersReduced ? { scaleX: 1 } : { scaleX: smoothProgress }}
              className="h-full w-full origin-left bg-brand-gradient"
            />
          </div>

          <div className="grid gap-10 divide-y divide-slate-200 lg:grid-cols-5 lg:gap-0 lg:divide-x lg:divide-y-0">
            {processStages.map((stage, idx) => (
              <motion.div
                key={stage.number}
                initial={prefersReduced ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: idx * 0.08,
                  ease: EDITORIAL_EASE,
                }}
                className="relative pt-8 first:pt-0 lg:px-6 lg:pt-0 lg:first:pl-0 lg:last:pr-0"
              >
                {/* Node Marker Sitting Directly on the Timeline */}
                <div className="relative z-10 inline-flex h-9 w-9 items-center justify-center rounded-full border-2 border-[#083183] bg-white font-mono text-xs font-semibold text-[#083183]">
                  {stage.number}
                </div>

                <h3 className="mt-6 font-display text-2xl font-semibold tracking-[-0.02em] text-[#0A1120]">
                  {stage.title}
                </h3>
                <p className="mt-1 font-mono text-xs font-medium uppercase tracking-[0.14em] text-[#0C556D]">
                  {stage.subtitle}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-[#334155]">
                  {stage.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-slate-200 pt-4 text-sm text-[#334155]">
                  {stage.artifacts.map((artifact) => (
                    <li key={artifact} className="flex items-center gap-2.5">
                      <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                      <span>{artifact}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
