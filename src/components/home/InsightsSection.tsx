"use client";

import Link from "next/link";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { insightsData } from "@/content/insights";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function InsightsSection() {
  const prefersReduced = Boolean(useReducedMotion());
  const featured = insightsData[0];
  const secondary = insightsData.slice(1, 4);

  return (
    <section className="site-section border-b border-slate-200 bg-white">
      <div className="site-container">
        {/* Editorial Header */}
        <ScrollReveal className="mb-14 grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-8">
            <div className="mb-4 inline-flex items-center gap-3">
              <span className="h-px w-8 bg-slate-300" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0C556D]">
                Insights &amp; Engineering Journal
              </p>
            </div>
            <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A1120] sm:text-5xl lg:leading-[1.08]">
              <MaskedLine>Technical Perspectives</MaskedLine>
              <MaskedLine delay={0.08} className="text-brand-gradient">
                From Our Engineering Desk.
              </MaskedLine>
            </h2>
          </div>

          <div className="lg:col-span-4 lg:flex lg:justify-end">
            <Link
              href="/insights"
              className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-[#083183] transition-colors hover:text-[#309A5F]"
            >
              <span className="border-b border-[#083183]/40 pb-0.5 transition-colors group-hover:border-[#309A5F]">
                All Insights
              </span>
              <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </ScrollReveal>

        {/* Unboxed Open Newspaper Broadsheet Layout */}
        <div className="grid gap-12 border-t border-slate-200 pt-10 lg:grid-cols-12 lg:gap-0">
          {/* Featured Article (Open Left Column) */}
          <motion.div
            initial={prefersReduced ? false : { opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: "some" }}
            transition={{ duration: 0.6, ease: EDITORIAL_EASE }}
            className="lg:col-span-6 lg:pr-12"
          >
            <Link href={`/insights/${featured.slug}`} className="group block">
              <div className="h-[3px] w-20 bg-brand-gradient transition-all duration-500 group-hover:w-36" />

              <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-500">
                <span className="font-mono font-semibold uppercase tracking-[0.16em] text-[#0C556D]">
                  {featured.category}
                </span>
                <span>·</span>
                <time dateTime={featured.publishedAt}>
                  {formatDate(featured.publishedAt)}
                </time>
                <span>·</span>
                <span>{featured.readingTime}</span>
              </div>

              <h3 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A1120] transition-colors duration-300 group-hover:text-[#083183] sm:text-[2.2rem] sm:leading-[1.15]">
                {featured.title}
              </h3>

              <p className="mt-5 text-base leading-relaxed text-[#475569]">
                {featured.excerpt}
              </p>

              <ul className="mt-6 space-y-2 border-t border-slate-200 pt-5 text-sm text-[#334155]">
                {featured.keyTakeaways.slice(0, 2).map((point) => (
                  <li key={point} className="flex items-start gap-2.5">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>

              <span className="mt-7 inline-flex items-center gap-2 font-display text-sm font-semibold text-[#083183] transition-colors group-hover:text-[#309A5F]">
                <span>Read Full Article</span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </span>
            </Link>
          </motion.div>

          {/* Secondary Articles (Open Right Column separated by Hairline Rules) */}
          <div className="divide-y divide-slate-200 border-t border-slate-200 pt-8 lg:col-span-6 lg:border-t-0 lg:border-l lg:border-slate-200 lg:pt-0 lg:pl-12">
            {secondary.map((article, idx) => (
              <motion.div
                key={article.slug}
                initial={prefersReduced ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: "some" }}
                transition={{
                  duration: 0.55,
                  delay: 0.08 + idx * 0.07,
                  ease: EDITORIAL_EASE,
                }}
                className="py-7 first:pt-0 last:pb-0"
              >
                <Link href={`/insights/${article.slug}`} className="group block">
                  <div className="flex items-center justify-between gap-3 text-xs">
                    <span className="font-mono font-semibold uppercase tracking-[0.14em] text-[#0C556D]">
                      {article.category}
                    </span>
                    <span className="text-slate-600">
                      {formatDate(article.publishedAt)} · {article.readingTime}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-xl font-semibold tracking-[-0.02em] text-[#0A1120] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#083183] sm:text-2xl">
                    {article.title}
                  </h3>

                  <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-[#334155]">
                    {article.excerpt}
                  </p>

                  <span className="mt-4 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-[#083183] transition-colors group-hover:text-[#309A5F]">
                    <span>Read Article</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </span>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
