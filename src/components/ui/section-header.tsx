import { cn } from "@/lib/utils";
import type { ReactNode } from "react";

interface SectionHeaderProps {
  index?: string;
  eyebrow: string;
  title: string;
  description?: string;
  action?: ReactNode;
  align?: "left" | "split";
  className?: string;
}

export function SectionHeader({
  eyebrow,
  title,
  description,
  action,
  align = "split",
  className,
}: SectionHeaderProps) {
  return (
    <div
      className={cn(
        "mb-12 lg:mb-14",
        align === "split" && "grid gap-6 lg:grid-cols-12 lg:items-end",
        className
      )}
    >
      <div className={cn(align === "split" ? "lg:col-span-7" : "max-w-3xl")}>
        <p className="mb-3 font-mono text-xs font-medium uppercase tracking-[0.18em] text-[#0C556D]">
          {eyebrow}
        </p>
        <h2 className="font-display text-3xl font-semibold tracking-[-0.03em] text-[#0B1524] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.1]">
          {title}
        </h2>
      </div>

      {(description || action) && (
        <div
          className={cn(
            align === "split"
              ? "lg:col-span-5 lg:flex lg:flex-col lg:items-end lg:text-right"
              : "mt-4 max-w-2xl"
          )}
        >
          {description && (
            <p className="max-w-lg text-base leading-relaxed text-[#475569]">
              {description}
            </p>
          )}
          {action && <div className="mt-5">{action}</div>}
        </div>
      )}
    </div>
  );
}
