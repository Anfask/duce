import { cn } from "@/lib/utils";
import type { InsightArticle } from "@/content/insights";

interface InsightCoverProps {
  variant: InsightArticle["coverVariant"];
  category: string;
  className?: string;
}

const accents: Record<InsightArticle["coverVariant"], string> = {
  layers: "from-[#083183]/10 via-[#0C556D]/6 to-white",
  nodes: "from-[#0C556D]/10 via-[#309A5F]/6 to-white",
  circuit: "from-[#083183]/8 via-slate-100 to-white",
  mesh: "from-[#309A5F]/10 via-[#0C556D]/6 to-white",
};

/**
 * Clean minimal editorial header panel for technical articles — no decorative logo graphics.
 */
export function InsightCover({ variant, category, className }: InsightCoverProps) {
  return (
    <div
      className={cn(
        "relative flex flex-col justify-between overflow-hidden border border-slate-200 bg-gradient-to-br p-6 sm:p-8",
        accents[variant],
        className
      )}
    >
      <div className="flex items-center justify-between">
        <span className="font-mono text-[11px] font-medium uppercase tracking-[0.18em] text-[#083183]">
          {category}
        </span>
        <span className="h-1.5 w-10 rounded-full bg-brand-gradient" />
      </div>

      <div className="mt-8 border-t border-slate-200/90 pt-4">
        <p className="font-mono text-[11px] text-slate-500">
          Cyberduce Engineering Journal
        </p>
      </div>
    </div>
  );
}
