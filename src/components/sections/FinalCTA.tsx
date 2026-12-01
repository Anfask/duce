import Link from "next/link";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

interface FinalCTAProps {
  headline?: string;
  subcopy?: string;
  className?: string;
}

export function FinalCTA({
  headline = "Have an Ambitious Idea?\nLet's Engineer It Together.",
  subcopy = "Whether modernizing legacy enterprise systems or architecting a new digital platform from first principles, our engineering team is ready to map the way forward.",
  className,
}: FinalCTAProps) {
  const lines = headline.split("\n");

  return (
    <section
      className={cn(
        "site-section relative overflow-hidden border-t border-slate-200 bg-[#F6F8FB]",
        className
      )}
    >
      {/* Full-bleed subtle brand hairline across top */}
      <div
        aria-hidden="true"
        className="absolute inset-x-0 top-0 h-[3px] bg-brand-gradient"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 60% 70% at 50% 100%, rgba(8, 49, 131, 0.06) 0%, rgba(48, 154, 95, 0.04) 48%, rgba(246, 248, 251, 0) 78%)",
        }}
      />

      <div className="site-container relative z-10 text-center">
        <ScrollReveal>
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-slate-300" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-[#0C556D]">
              Start a Project
            </p>
            <span className="h-px w-8 bg-slate-300" />
          </div>

          <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.04em] text-[#0A1120] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
            {lines.map((line, i) => (
              <MaskedLine
                key={i}
                delay={i * 0.08}
                className={i === lines.length - 1 ? "text-brand-gradient" : ""}
              >
                {line}
              </MaskedLine>
            ))}
          </h2>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
            {subcopy}
          </p>

          <div className="mt-8 flex flex-col items-stretch justify-center gap-3 sm:mt-10 sm:flex-row sm:items-center sm:gap-3.5">
            <Link
              href="/contact"
              className={cn(
                buttonVariants({ variant: "brand", size: "lg" }),
                "w-full sm:w-auto"
              )}
            >
              Start a Project
            </Link>
            <Link
              href="/contact#consultation"
              className={cn(
                buttonVariants({ variant: "outline", size: "lg" }),
                "w-full sm:w-auto"
              )}
            >
              Talk to Our Team
            </Link>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
