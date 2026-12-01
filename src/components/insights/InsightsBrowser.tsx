"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowUpRight, Search } from "lucide-react";
import { insightCategories, insightsData } from "@/content/insights";
import { cn } from "@/lib/utils";

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}

export function InsightsBrowser() {
  const [category, setCategory] = useState<string>("All");
  const [query, setQuery] = useState("");

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    return insightsData.filter((article) => {
      const matchesCat = category === "All" || article.category === category;
      const matchesQuery =
        !q ||
        article.title.toLowerCase().includes(q) ||
        article.excerpt.toLowerCase().includes(q) ||
        article.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [category, query]);

  return (
    <div>
      {/* Unboxed Hairline Filter Bar + Minimal Underline Search */}
      <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-4 lg:flex-row lg:items-end">
        <div className="no-scrollbar -mx-4 flex items-center gap-1 overflow-x-auto px-4 sm:mx-0 sm:flex-wrap sm:px-0">
          {insightCategories.map((cat) => {
            const active = category === cat;
            return (
              <button
                key={cat}
                type="button"
                onClick={() => setCategory(cat)}
                className={cn(
                  "relative min-h-[44px] shrink-0 px-3.5 py-2 text-xs font-medium transition-colors cursor-pointer sm:text-sm",
                  active
                    ? "text-[#083183]"
                    : "text-slate-600 hover:text-[#0A1120]"
                )}
              >
                {cat}
                {active && (
                  <span className="absolute inset-x-2 bottom-0 h-[2px] bg-brand-gradient" />
                )}
              </button>
            );
          })}
        </div>

        <div className="relative w-full lg:max-w-xs">
          <Search className="pointer-events-none absolute top-1/2 left-0 h-4 w-4 -translate-y-1/2 text-slate-500" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search technical articles..."
            aria-label="Search insights articles"
            className="h-10 w-full border-b border-slate-300 bg-transparent pr-2 pl-7 text-sm text-[#0A1120] placeholder:text-slate-500 focus:border-[#083183] focus:outline-none"
          />
        </div>
      </div>

      {/* Results — Open Editorial Publication Index */}
      {filtered.length === 0 ? (
        <div className="border-b border-slate-200 py-16 text-center">
          <p className="font-display text-lg font-medium text-[#0A1120]">
            No articles match your current filter.
          </p>
          <button
            type="button"
            onClick={() => {
              setCategory("All");
              setQuery("");
            }}
            className="mt-3 text-sm font-semibold text-[#083183] hover:underline cursor-pointer"
          >
            Reset search and filters
          </button>
        </div>
      ) : (
        <div className="divide-y divide-slate-200">
          {filtered.map((article, idx) => (
            <Link
              key={article.slug}
              href={`/insights/${article.slug}`}
              className="group relative grid gap-6 py-10 transition-colors duration-300 hover:bg-[#F6F8FB]/70 sm:px-4 lg:grid-cols-12 lg:items-start"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 group-hover:scale-x-100"
              />

              {/* Index & Metadata */}
              <div className="flex items-baseline justify-between lg:col-span-3 lg:block">
                <span className="font-mono text-xs font-semibold uppercase tracking-[0.18em] text-[#0C556D]">
                  0{idx + 1} · {article.category}
                </span>
                <div className="mt-2 flex items-center gap-2 text-xs text-slate-500">
                  <time dateTime={article.publishedAt}>
                    {formatDate(article.publishedAt)}
                  </time>
                  <span>·</span>
                  <span>{article.readingTime}</span>
                </div>
              </div>

              {/* Title & Excerpt */}
              <div className="lg:col-span-7">
                <h2 className="font-display text-2xl font-semibold tracking-[-0.025em] text-[#0A1120] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#083183] sm:text-3xl">
                  {article.title}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:text-base">
                  {article.excerpt}
                </p>
                <p className="mt-4 text-xs text-slate-500">{article.author}</p>
              </div>

              {/* Read Action */}
              <div className="flex items-center lg:col-span-2 lg:justify-end">
                <span className="inline-flex items-center gap-1.5 font-display text-xs font-semibold text-[#083183] transition-colors group-hover:text-[#309A5F]">
                  <span>Read Article</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}
