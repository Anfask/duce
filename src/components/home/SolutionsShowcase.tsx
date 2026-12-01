"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { solutionsData, type SolutionItem } from "@/content/solutions";
import { cn } from "@/lib/utils";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const stageFlowMap: Record<SolutionItem["mockupType"], string[]> = {
  education: ["Admission", "Enrollment", "Daily Operations", "Reporting"],
  examination: ["Schedule", "Hall Tickets", "Evaluation", "Publication"],
  event: ["Registration", "Confirmation", "Check-In", "Reporting"],
  erp: ["Requisition", "Approval", "Fulfillment", "Ledger"],
  business: ["Intake", "Planning", "Execution", "Billing"],
  saas: ["Onboarding", "Workspaces", "API & Roles", "Scale"],
  registration: ["Application", "Verification", "Decision", "Confirmation"],
  automation: ["Capture", "Validate", "Reconcile", "Audit"],
};

export function SolutionsShowcase() {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const prefersReduced = Boolean(useReducedMotion());
  const current = solutionsData[selectedIndex] || solutionsData[0];
  const stages = stageFlowMap[current.mockupType];

  const handlePrev = () => {
    setSelectedIndex((prev) =>
      prev === 0 ? solutionsData.length - 1 : prev - 1
    );
  };

  const handleNext = () => {
    setSelectedIndex((prev) =>
      prev === solutionsData.length - 1 ? 0 : prev + 1
    );
  };

  return (
    <section className="site-section relative border-b border-slate-200 bg-white">
      <div className="site-container">
        {/* Centered Editorial Header */}
        <ScrollReveal className="mx-auto max-w-3xl text-center">
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-slate-300" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0C556D]">
              Software Solutions
            </p>
            <span className="h-px w-8 bg-slate-300" />
          </div>

          <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A1120] sm:text-5xl lg:leading-[1.08]">
            <MaskedLine>Purpose-Built Platforms</MaskedLine>
            <MaskedLine delay={0.08} className="text-brand-gradient">
              For Real Operations.
            </MaskedLine>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            Modular software ecosystems engineered for education, examinations,
            events, enterprise resource planning, and automated digital
            workflows.
          </p>
        </ScrollReveal>

        {/* Clean Hairline Underline Tab Navigation */}
        <div
          role="tablist"
          aria-label="Cyberduce Software Solutions"
          className="no-scrollbar -mx-4 mt-10 flex items-center justify-start gap-1 overflow-x-auto border-b border-slate-200 px-4 pb-px sm:mx-0 sm:mt-12 sm:px-0 lg:justify-center"
        >
          {solutionsData.map((sol, idx) => {
            const active = idx === selectedIndex;
            return (
              <button
                key={sol.id}
                role="tab"
                type="button"
                aria-selected={active}
                onClick={() => setSelectedIndex(idx)}
                className={cn(
                  "relative min-h-[44px] shrink-0 px-3.5 py-3.5 text-xs font-medium transition-colors cursor-pointer sm:px-4 sm:text-sm",
                  active
                    ? "text-[#083183]"
                    : "text-slate-600 hover:text-[#0A1120]"
                )}
              >
                <span className="mr-1.5 font-mono text-[10px] opacity-65">
                  {sol.index}
                </span>
                <span>{sol.shortTitle}</span>
                {active && (
                  <motion.span
                    layoutId="solutions-underline"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                    className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-brand-gradient"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Open Unboxed Editorial Split Stage (No Outer Card Box) */}
        <div className="mt-10">
          <AnimatePresence mode="wait">
            <motion.div
              key={current.id}
              initial={prefersReduced ? false : { opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
              transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
              className="grid gap-12 lg:grid-cols-12 lg:gap-0"
            >
              {/* Left Narrative & Workflow Pane */}
              <div className="flex flex-col justify-between lg:col-span-5 lg:border-r lg:border-slate-200 lg:pr-12">
                <div>
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0C556D]">
                      {current.index} · {current.category}
                    </span>
                    <span className="font-mono text-xs text-slate-500">
                      {current.index} / 0{solutionsData.length}
                    </span>
                  </div>

                  <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.025em] text-[#0A1120] sm:text-3xl">
                    {current.title}
                  </h3>

                  <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                    {current.overview}
                  </p>

                  {/* Structured 3-Step Workflow */}
                  <div className="mt-8 border-t border-slate-200 pt-6">
                    <p className="font-mono text-[11px] font-medium uppercase tracking-[0.16em] text-slate-500">
                      How It Operates
                    </p>
                    <ol className="mt-4 space-y-4">
                      {current.workflowSteps.map((step, i) => (
                        <li
                          key={step.phase}
                          className="grid grid-cols-12 items-baseline gap-2"
                        >
                          <span className="col-span-2 font-mono text-xs font-semibold text-[#083183]">
                            0{i + 1}
                          </span>
                          <div className="col-span-10">
                            <p className="font-display text-sm font-semibold text-[#0A1120]">
                              {step.phase}
                            </p>
                            <p className="mt-0.5 text-xs leading-relaxed text-[#475569]">
                              {step.description}
                            </p>
                          </div>
                        </li>
                      ))}
                    </ol>
                  </div>
                </div>

                <div className="mt-8 flex flex-wrap gap-3 border-t border-slate-200 pt-6">
                  <Link
                    href={`/solutions#${current.id}`}
                    className={buttonVariants({ variant: "brand", size: "md" })}
                  >
                    Inspect Solution
                  </Link>
                  <Link
                    href={`/contact?topic=${encodeURIComponent(current.title)}`}
                    className={buttonVariants({ variant: "outline", size: "md" })}
                  >
                    Request Walkthrough
                  </Link>
                </div>
              </div>

              {/* Right Open Architectural Flow & Capabilities Pane */}
              <div className="flex flex-col justify-between lg:col-span-7 lg:pl-12">
                <div>
                  <p className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#0C556D]">
                    Operational Pipeline
                  </p>

                  {/* Animated 4-Stage Signal Track */}
                  <div className="mt-5">
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 600 14"
                      fill="none"
                      className="pointer-events-none mb-2.5 hidden h-3.5 w-full sm:block"
                      preserveAspectRatio="none"
                    >
                      <line
                        x1="40"
                        y1="7"
                        x2="560"
                        y2="7"
                        stroke="#CBD5E1"
                        strokeWidth="1.5"
                        strokeDasharray="4 4"
                      />
                      {!prefersReduced && (
                        <motion.line
                          x1="40"
                          y1="7"
                          x2="560"
                          y2="7"
                          stroke="url(#solutions-stage-grad)"
                          strokeWidth="2.5"
                          strokeLinecap="round"
                          initial={{ pathLength: 0.25, pathOffset: 0 }}
                          animate={{ pathOffset: [0, 1] }}
                          transition={{
                            duration: 2.8,
                            repeat: Infinity,
                            ease: "linear",
                          }}
                        />
                      )}
                      {[75, 225, 375, 525].map((cx, i) => (
                        <circle
                          key={cx}
                          cx={cx}
                          cy="7"
                          r="4"
                          fill={
                            i === 0
                              ? "#083183"
                              : i === 3
                                ? "#309A5F"
                                : "#0C556D"
                          }
                        />
                      ))}
                      <defs>
                        <linearGradient
                          id="solutions-stage-grad"
                          x1="40"
                          y1="0"
                          x2="560"
                          y2="0"
                          gradientUnits="userSpaceOnUse"
                        >
                          <stop offset="0%" stopColor="#083183" />
                          <stop offset="50%" stopColor="#0C556D" />
                          <stop offset="100%" stopColor="#309A5F" />
                        </linearGradient>
                      </defs>
                    </svg>

                    <div className="grid grid-cols-2 gap-x-6 gap-y-5 border-y border-slate-200 py-5 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-slate-200 sm:py-0">
                      {stages.map((stage, idx) => (
                        <motion.div
                          key={stage}
                          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: idx * 0.05,
                            ease: EDITORIAL_EASE,
                          }}
                          className="sm:px-4 sm:py-4 sm:first:pl-0 sm:last:pr-0"
                        >
                          <span className="font-mono text-xs font-semibold text-[#083183]">
                            0{idx + 1}
                          </span>
                          <p className="mt-1 font-display text-sm font-semibold text-[#0A1120]">
                            {stage}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Open Hairline Capabilities List */}
                  <div className="mt-8">
                    <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-slate-600">
                      Core Platform Capabilities
                    </p>
                    <div className="mt-4 divide-y divide-slate-200 border-t border-slate-200">
                      {current.features.map((feat, idx) => (
                        <motion.div
                          key={feat}
                          initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{
                            duration: 0.35,
                            delay: 0.06 + idx * 0.05,
                            ease: EDITORIAL_EASE,
                          }}
                          className="flex items-baseline gap-4 py-4"
                        >
                          <span className="font-mono text-xs font-semibold text-[#309A5F]">
                            0{idx + 1}
                          </span>
                          <p className="text-sm leading-relaxed text-[#0A1120] sm:text-base">
                            {feat}
                          </p>
                        </motion.div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Key Challenge Addressed Summary */}
                <div className="mt-6 border-t border-slate-200 pt-5">
                  <p className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#083183]">
                    Operational Challenge Solved
                  </p>
                  <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                    {current.challenges[0]}
                  </p>
                </div>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>

        {/* Bottom Prev/Next Controls + Archive Links */}
        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-slate-200 pt-6">
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrev}
              aria-label="Previous solution"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0A1120] transition-colors hover:border-[#083183] hover:text-[#083183] cursor-pointer"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={handleNext}
              aria-label="Next solution"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-slate-200 bg-white text-[#0A1120] transition-colors hover:border-[#083183] hover:text-[#083183] cursor-pointer"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
            <span className="ml-2 font-mono text-xs text-slate-500">
              {current.index} / 0{solutionsData.length} · {current.shortTitle}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-6 text-sm">
            <Link
              href="/solutions"
              className="font-display font-semibold text-[#083183] transition-colors hover:text-[#309A5F]"
            >
              Explore All Solutions
            </Link>
            <Link
              href="/products"
              className="font-display font-medium text-slate-600 transition-colors hover:text-[#0A1120]"
            >
              Flagship Products
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
