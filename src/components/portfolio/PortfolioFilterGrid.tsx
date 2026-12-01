"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { SolutionMockup } from "@/components/visuals/SolutionMockup";
import { TechLogo } from "@/components/visuals/TechLogo";
import {
  portfolioCategories,
  portfolioData,
  type PortfolioProject,
} from "@/content/portfolio";
import { cn } from "@/lib/utils";

const themeToMockup = {
  education: "education",
  examination: "examination",
  enterprise: "erp",
  event: "event",
} as const;

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

export function PortfolioFilterGrid() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filtered: PortfolioProject[] =
    selectedCategory === "All"
      ? portfolioData
      : portfolioData.filter((p) => p.category === selectedCategory);

  return (
    <div>
      {/* Unboxed Hairline Underline Category Bar */}
      <div className="no-scrollbar -mx-4 flex items-center gap-1 overflow-x-auto border-b border-slate-200 px-4 pb-px sm:mx-0 sm:px-0">
        {portfolioCategories.map((cat) => {
          const active = selectedCategory === cat;
          return (
            <button
              key={cat}
              type="button"
              onClick={() => setSelectedCategory(cat)}
              className={cn(
                "relative min-h-[44px] shrink-0 px-3.5 py-3 text-xs font-medium transition-colors cursor-pointer sm:px-4 sm:text-sm",
                active ? "text-[#083183]" : "text-slate-600 hover:text-[#0A1120]"
              )}
            >
              <span>{cat}</span>
              {active && (
                <motion.span
                  layoutId="active-portfolio-underline"
                  transition={{ type: "spring", stiffness: 360, damping: 32 }}
                  className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-brand-gradient"
                />
              )}
            </button>
          );
        })}
      </div>

      {/* Open Full-Width Editorial Case Study Spreads */}
      <AnimatePresence mode="wait">
        <motion.div
          key={selectedCategory}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.25, ease: EDITORIAL_EASE }}
          className="divide-y divide-slate-200"
        >
          {filtered.map((project, idx) => (
            <article
              key={project.id}
              className="group grid gap-10 py-10 sm:py-14 lg:grid-cols-12 lg:items-start lg:gap-12 lg:py-16"
            >
              <div
                className={
                  idx % 2 === 1 ? "lg:order-2 lg:col-span-7" : "lg:col-span-7"
                }
              >
                <Link href={`/portfolio/${project.slug}`} className="block">
                  <SolutionMockup
                    type={themeToMockup[project.visualTheme]}
                    title={project.title}
                  />
                </Link>
              </div>

              <div
                className={
                  idx % 2 === 1
                    ? "lg:order-1 lg:col-span-5 lg:border-r lg:border-slate-200 lg:pr-10"
                    : "lg:col-span-5 lg:border-l lg:border-slate-200 lg:pl-10"
                }
              >
                <p className="font-mono text-xs uppercase tracking-[0.16em] text-[#0C556D]">
                  {project.index} · {project.industry} · {project.category}
                </p>

                <h2 className="mt-3 font-display text-2xl font-semibold tracking-[-0.025em] text-[#0A1120] transition-colors group-hover:text-[#083183] sm:text-3xl">
                  <Link href={`/portfolio/${project.slug}`}>
                    {project.title}
                  </Link>
                </h2>

                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {project.summary}
                </p>

                <div className="mt-6 grid gap-5 border-t border-slate-200 pt-5 sm:grid-cols-2">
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

                {/* Unboxed Stack Line */}
                <div className="mt-6 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-slate-200 pt-5">
                  {project.stack.slice(0, 4).map((tech) => (
                    <span
                      key={tech}
                      className="inline-flex items-center gap-1.5 font-mono text-xs text-[#334155]"
                    >
                      <TechLogo name={tech} size="xs" />
                      <span>{tech}</span>
                    </span>
                  ))}
                </div>

                <div className="mt-7">
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="inline-flex items-center gap-2 font-display text-sm font-semibold text-[#083183] transition-colors group-hover:text-[#309A5F]"
                  >
                    <span className="border-b border-[#083183]/40 pb-0.5 transition-colors group-hover:border-[#309A5F]">
                      Read Case Study
                    </span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </motion.div>
      </AnimatePresence>
    </div>
  );
}
