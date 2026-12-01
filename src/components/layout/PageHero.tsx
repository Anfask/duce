import Link from "next/link";
import type { ReactNode } from "react";

interface PageHeroProps {
  eyebrow: string;
  title: string;
  description: string;
  breadcrumbs?: { label: string; href?: string }[];
  aside?: ReactNode;
}

export function PageHero({
  eyebrow,
  title,
  description,
  breadcrumbs,
  aside,
}: PageHeroProps) {
  return (
    <section className="border-b border-slate-200 bg-white pt-24 pb-12 sm:pt-30 sm:pb-16 lg:pt-34 lg:pb-18">
      <div className="site-container">
        {breadcrumbs && breadcrumbs.length > 0 && (
          <nav
            aria-label="Breadcrumb"
            className="mb-5 flex flex-wrap items-center gap-2 text-xs text-slate-600 sm:mb-6"
          >
            <Link href="/" className="transition-colors hover:text-[#0B1524]">
              Home
            </Link>
            {breadcrumbs.map((crumb, idx) => (
              <span key={crumb.label} className="inline-flex items-center gap-2">
                <span className="text-slate-400">/</span>
                {crumb.href && idx < breadcrumbs.length - 1 ? (
                  <Link
                    href={crumb.href}
                    className="transition-colors hover:text-[#0B1524]"
                  >
                    {crumb.label}
                  </Link>
                ) : (
                  <span className="text-slate-700">{crumb.label}</span>
                )}
              </span>
            ))}
          </nav>
        )}

        <div className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className={aside ? "lg:col-span-8" : "max-w-4xl lg:col-span-10"}>
            <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#0C556D]">
              {eyebrow}
            </p>
            <h1 className="font-display text-3xl leading-[1.1] font-semibold tracking-[-0.03em] text-[#0B1524] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
              {title}
            </h1>
            <p className="mt-4 max-w-2xl text-sm leading-relaxed text-[#475569] sm:mt-5 sm:text-lg">
              {description}
            </p>
          </div>
          {aside && (
            <div className="lg:col-span-4 lg:flex lg:justify-end">{aside}</div>
          )}
        </div>
      </div>
    </section>
  );
}
