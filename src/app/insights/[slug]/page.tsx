import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { insightsData, getInsightBySlug } from "@/content/insights";

export function generateStaticParams() {
  return insightsData.map((a) => ({ slug: a.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) return {};
  return {
    title: article.title,
    description: article.excerpt,
    alternates: { canonical: `/insights/${article.slug}` },
  };
}

function formatDate(dateStr: string) {
  return new Date(dateStr).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
}

export default async function InsightArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const article = getInsightBySlug(slug);
  if (!article) notFound();

  const related = insightsData.filter((a) => a.slug !== article.slug).slice(0, 2);

  return (
    <>
      <article className="border-b border-slate-200 bg-white pt-26 pb-16 sm:pt-32 sm:pb-20 lg:pt-36">
        <div className="site-container max-w-4xl">
          <Link
            href="/insights"
            className="text-xs font-medium text-[#083183] hover:underline"
          >
            Back to Insights
          </Link>

          <div className="mt-6 flex flex-wrap items-center gap-3 text-xs text-slate-500">
            <span className="font-mono font-medium uppercase tracking-[0.16em] text-[#0C556D]">
              {article.category}
            </span>
            <span>·</span>
            <time dateTime={article.publishedAt}>
              {formatDate(article.publishedAt)}
            </time>
            <span>·</span>
            <span>{article.readingTime}</span>
          </div>

          <h1 className="mt-4 font-display text-3xl font-semibold tracking-[-0.03em] text-[#0A1120] sm:text-5xl sm:leading-[1.08]">
            {article.title}
          </h1>

          <p className="mt-5 text-lg leading-relaxed text-[#475569]">
            {article.excerpt}
          </p>

          <p className="mt-3 text-xs text-slate-500">By {article.author}</p>

          {/* Clean Accent Rule */}
          <div className="mt-8 h-[2px] w-full bg-brand-gradient" />

          {/* Open Left-Accented Key Takeaways */}
          <div className="mt-10 border-l-2 border-[#083183] pl-6 sm:pl-8">
            <p className="font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#083183]">
              Key Takeaways
            </p>
            <ul className="mt-4 space-y-3 text-sm leading-relaxed text-[#334155]">
              {article.keyTakeaways.map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Article Body */}
          <div className="mt-12 space-y-10">
            {article.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="font-display text-2xl font-semibold tracking-[-0.02em] text-[#0A1120] sm:text-3xl">
                  {section.heading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-[1.8] text-[#334155]">
                  {section.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </article>

      {/* Related Articles — Open Hairline Split */}
      <section className="site-section border-b border-slate-200 bg-[#F6F8FB]">
        <div className="site-container max-w-4xl">
          <h2 className="font-display text-2xl font-semibold text-[#0A1120]">
            Continue Reading
          </h2>
          <div className="mt-8 grid divide-y divide-slate-200 border-y border-slate-200 sm:grid-cols-2 sm:divide-x sm:divide-y-0">
            {related.map((item) => (
              <Link
                key={item.slug}
                href={`/insights/${item.slug}`}
                className="group block py-7 transition-colors sm:px-7 sm:first:pl-0 sm:last:pr-0"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#0C556D]">
                    {item.category}
                  </span>
                  <ArrowUpRight className="h-4 w-4 text-slate-400 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#083183]" />
                </div>
                <h3 className="mt-3 font-display text-lg font-semibold text-[#0A1120] group-hover:text-[#083183]">
                  {item.title}
                </h3>
                <span className="mt-4 inline-block text-xs font-semibold text-[#083183]">
                  Read article
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <FinalCTA />
    </>
  );
}
