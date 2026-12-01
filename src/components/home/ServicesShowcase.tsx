"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { useLenis } from "@/components/providers/SmoothScrollProvider";
import { buttonVariants } from "@/components/ui/button";
import { servicesData, type ServiceItem } from "@/content/services";
import { cn } from "@/lib/utils";

gsap.registerPlugin(ScrollTrigger);

type FilterGroup = "all" | "engineering" | "design-ai" | "cloud-strategy";

const filterTabs: { id: FilterGroup; label: string }[] = [
  { id: "all", label: "All Practices" },
  { id: "engineering", label: "Software & Platforms" },
  { id: "design-ai", label: "Design & AI" },
  { id: "cloud-strategy", label: "Cloud, Security & Strategy" },
];

const groupMap: Record<Exclude<FilterGroup, "all">, string[]> = {
  engineering: [
    "custom-software",
    "web-development",
    "mobile-development",
    "enterprise-erp-crm",
  ],
  "design-ai": ["ui-ux-product-design", "ai-business-automation"],
  "cloud-strategy": [
    "cloud-devops",
    "cybersecurity",
    "it-consulting",
    "digital-transformation",
  ],
};

export function ServicesShowcase() {
  const [activeGroup, setActiveGroup] = useState<FilterGroup>("all");
  const prefersReduced = Boolean(useReducedMotion());
  const { getLenis, onReady } = useLenis();

  const sectionRef = useRef<HTMLElement>(null);
  const headerRef = useRef<HTMLDivElement>(null);
  const listRef = useRef<HTMLDivElement>(null);
  const progressBarRef = useRef<HTMLSpanElement>(null);
  const progressCountRef = useRef<HTMLSpanElement>(null);
  const hasInteractedFilterRef = useRef(false);

  const visibleServices: ServiceItem[] =
    activeGroup === "all"
      ? servicesData
      : servicesData.filter((s) => groupMap[activeGroup].includes(s.id));

  // GSAP ScrollTrigger choreography synchronized with Lenis smooth scroll
  useEffect(() => {
    if (prefersReduced) return;
    const section = sectionRef.current;
    const list = listRef.current;
    if (!section || !list) return;

    const mm = gsap.matchMedia();

    const ctx = gsap.context(() => {
      const items = gsap.utils.toArray<HTMLElement>("[data-service-item]", list);
      const inners = gsap.utils.toArray<HTMLElement>("[data-service-inner]", list);
      const rules = gsap.utils.toArray<HTMLElement>("[data-service-rule]", list);
      const indexes = gsap.utils.toArray<HTMLElement>("[data-service-index]", list);
      const total = items.length;

      // 1. Scroll-scrubbed progress rail & live active practice counter
      if (progressBarRef.current) {
        gsap.fromTo(
          progressBarRef.current,
          { scaleX: 0 },
          {
            scaleX: 1,
            ease: "none",
            scrollTrigger: {
              trigger: list,
              start: "top 80%",
              end: "bottom 42%",
              scrub: 0.4,
              invalidateOnRefresh: true,
              onUpdate: (self) => {
                if (!progressCountRef.current || total === 0) return;
                const current = Math.min(
                  total,
                  Math.max(1, Math.round(self.progress * (total - 1)) + 1)
                );
                progressCountRef.current.textContent = `${String(current).padStart(
                  2,
                  "0"
                )} / ${String(total).padStart(2, "0")}`;
              },
            },
          }
        );
      }

      // 2. Gentle header parallax as the section enters the viewport
      if (headerRef.current) {
        gsap.fromTo(
          headerRef.current,
          { y: 18 },
          {
            y: -10,
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top bottom",
              end: "top 15%",
              scrub: 0.65,
              invalidateOnRefresh: true,
            },
          }
        );
      }

      // 3. Per-practice GSAP ScrollTrigger scrubbed entrance (non-zero starting opacity)
      items.forEach((item, idx) => {
        const liftY = idx % 2 === 0 ? 32 : 44;
        gsap.fromTo(
          item,
          { y: liftY, opacity: 0.32 },
          {
            y: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: item,
              start: "top 95%",
              end: "top 70%",
              scrub: 0.55,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // 4. Scrubbed hairline rule sweep across each practice
      rules.forEach((rule) => {
        gsap.fromTo(
          rule,
          { scaleX: 0.15, opacity: 0.35 },
          {
            scaleX: 1,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: rule,
              start: "top 94%",
              end: "top 72%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // 5. Desktop differential column depth parallax on inner wrappers
      mm.add("(min-width: 1024px)", () => {
        inners.forEach((inner, idx) => {
          const shift = idx % 2 === 0 ? -8 : 10;
          gsap.fromTo(
            inner,
            { y: -shift * 0.4 },
            {
              y: shift,
              ease: "none",
              scrollTrigger: {
                trigger: inner,
                start: "top bottom",
                end: "bottom top",
                scrub: 0.85,
                invalidateOnRefresh: true,
              },
            }
          );
        });
      });

      // 6. Scrubbed horizontal glide on index numerals
      indexes.forEach((num) => {
        gsap.fromTo(
          num,
          { x: -12, opacity: 0.45 },
          {
            x: 0,
            opacity: 1,
            ease: "power2.out",
            scrollTrigger: {
              trigger: num,
              start: "top 92%",
              end: "top 72%",
              scrub: 0.5,
              invalidateOnRefresh: true,
            },
          }
        );
      });

      // 7. Crisp stagger animation when switching filter tabs
      if (hasInteractedFilterRef.current && inners.length > 0) {
        gsap.fromTo(
          inners,
          { opacity: 0.25, y: 16 },
          {
            opacity: 1,
            y: 0,
            duration: 0.45,
            stagger: 0.045,
            ease: "power3.out",
          }
        );
      }
    }, section);

    const rafId = requestAnimationFrame(() => {
      getLenis()?.resize();
      ScrollTrigger.refresh();
    });

    return () => {
      cancelAnimationFrame(rafId);
      mm.revert();
      ctx.revert();
    };
  }, [activeGroup, prefersReduced, getLenis]);

  // Lenis scroll-velocity momentum skew
  useEffect(() => {
    if (prefersReduced) return;
    const list = listRef.current;
    if (!list) return;

    const skewTo = gsap.quickTo(list, "skewY", {
      duration: 0.45,
      ease: "power3.out",
    });

    let cleanupScroll: (() => void) | null = null;

    const unsubscribeReady = onReady((lenis) => {
      const handleScroll = () => {
        const clamped = gsap.utils.clamp(-1.05, 1.05, lenis.velocity * 0.04);
        skewTo(clamped);
      };
      lenis.on("scroll", handleScroll);
      cleanupScroll = () => {
        lenis.off("scroll", handleScroll);
      };
    });

    return () => {
      unsubscribeReady();
      if (cleanupScroll) cleanupScroll();
      gsap.set(list, { clearProps: "skewY" });
    };
  }, [prefersReduced, onReady]);

  const handleFilterChange = (groupId: FilterGroup) => {
    if (groupId === activeGroup) return;
    hasInteractedFilterRef.current = true;
    setActiveGroup(groupId);

    const section = sectionRef.current;
    const lenis = getLenis();
    if (section && lenis) {
      const rect = section.getBoundingClientRect();
      if (rect.top < -160) {
        lenis.scrollTo(section, {
          offset: -72,
          duration: 0.85,
        });
      }
    }
  };

  return (
    <section
      ref={sectionRef}
      className="site-section relative border-b border-slate-200 bg-[#F6F8FB]"
    >
      <div className="site-container">
        {/* Centered Editorial Header */}
        <div ref={headerRef}>
          <ScrollReveal className="mx-auto max-w-3xl text-center">
            <div className="inline-flex items-center gap-3">
              <span className="h-px w-8 bg-slate-300" />
              <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0C556D]">
                Services &amp; Capabilities
              </p>
              <span className="h-px w-8 bg-slate-300" />
            </div>

            <h2 className="mt-5 font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A1120] sm:text-5xl lg:leading-[1.08]">
              <MaskedLine>Ten Specialized Practices.</MaskedLine>
              <MaskedLine delay={0.08} className="text-brand-gradient">
                One Engineering Standard.
              </MaskedLine>
            </h2>

            <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#475569] sm:text-lg">
              End-to-end software, design, cloud, cybersecurity, and AI automation
              practices engineered to operate seamlessly together.
            </p>
          </ScrollReveal>
        </div>

        {/* Unboxed Hairline Underline Filter Bar + GSAP Scroll Progress Rail */}
        <div className="mt-10 flex flex-col gap-5 border-b border-slate-300/80 pb-px sm:mt-12 lg:flex-row lg:items-end lg:justify-between">
          <div
            role="tablist"
            aria-label="Service practice filters"
            className="no-scrollbar -mx-4 flex items-center gap-1 overflow-x-auto px-4 sm:mx-0 sm:px-0"
          >
            {filterTabs.map((tab) => {
              const isActive = activeGroup === tab.id;
              return (
                <button
                  key={tab.id}
                  role="tab"
                  aria-selected={isActive}
                  type="button"
                  onClick={() => handleFilterChange(tab.id)}
                  className={cn(
                    "relative min-h-[44px] shrink-0 px-3.5 py-3 text-xs font-medium transition-colors cursor-pointer sm:px-4 sm:text-sm",
                    isActive
                      ? "text-[#083183]"
                      : "text-slate-600 hover:text-[#0A1120]"
                  )}
                >
                  <span>{tab.label}</span>
                  {isActive && (
                    <motion.span
                      layoutId="services-filter-underline"
                      transition={{ type: "spring", stiffness: 380, damping: 32 }}
                      className="absolute inset-x-2 bottom-0 h-[2.5px] rounded-full bg-brand-gradient"
                    />
                  )}
                </button>
              );
            })}
          </div>

          {/* Scroll-Scrubbed Practice Progress Bar */}
          <div className="flex w-full items-center gap-3 pb-3 lg:max-w-xs">
            <span className="font-mono text-xs uppercase tracking-[0.16em] text-slate-600">
              Index
            </span>
            <div className="relative h-[2px] flex-1 overflow-hidden bg-slate-300/80">
              <span
                ref={progressBarRef}
                className="block h-full w-full origin-left bg-brand-gradient will-change-transform"
                style={{ transform: prefersReduced ? "scaleX(1)" : "scaleX(0)" }}
              />
            </div>
            <span
              ref={progressCountRef}
              className="font-mono text-xs font-semibold tabular-nums text-[#083183]"
            >
              01 / {String(visibleServices.length).padStart(2, "0")}
            </span>
          </div>
        </div>

        {/* Open Unboxed Two-Column Editorial Practice Ledger (Zero Card Boxes) */}
        <div
          ref={listRef}
          className="mt-4 grid gap-x-14 will-change-transform lg:grid-cols-2"
        >
          {visibleServices.map((service) => (
            <div
              key={`${activeGroup}-${service.id}`}
              data-service-item
              className="group relative will-change-transform"
            >
              <div
                data-service-inner
                className="relative flex h-full flex-col justify-between py-9 transition-colors duration-300 sm:py-11 will-change-transform"
              >
                <Link
                  href={`/services/${service.slug}`}
                  className="flex h-full flex-col justify-between"
                >
                  <div>
                    {/* Open Typographic Top Bar */}
                    <div className="flex items-baseline justify-between gap-4">
                      <div
                        data-service-index
                        className="flex items-baseline gap-4"
                      >
                        <span className="font-display text-3xl font-light tracking-[-0.04em] text-[#083183]/45 transition-colors duration-300 group-hover:text-[#083183] sm:text-4xl">
                          {service.index}
                        </span>
                        <span className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0C556D]">
                          {service.category}
                        </span>
                      </div>

                      <ArrowUpRight
                        aria-hidden="true"
                        className="h-5 w-5 shrink-0 text-slate-500 transition-all duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#083183]"
                      />
                    </div>

                    {/* Title & Narrative */}
                    <h3 className="mt-4 font-display text-2xl font-semibold tracking-[-0.025em] text-[#0A1120] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#083183] sm:text-[1.7rem]">
                      {service.title}
                    </h3>

                    <p className="mt-2.5 max-w-xl text-sm leading-relaxed text-[#334155] sm:text-base">
                      {service.summary}
                    </p>

                    {/* Open Deliverables Strip */}
                    <ul className="mt-5 grid gap-x-6 gap-y-2.5 text-sm text-[#334155] sm:grid-cols-2">
                      {service.deliverables.slice(0, 4).map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#309A5F]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* Clean Text Action Link */}
                  <div className="mt-6 inline-flex items-center gap-2 font-display text-sm font-semibold text-[#083183] transition-colors group-hover:text-[#309A5F]">
                    <span className="border-b border-[#083183]/35 pb-0.5 transition-colors group-hover:border-[#309A5F]">
                      Explore Practice
                    </span>
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </div>
                </Link>

                {/* Scroll-Scrubbed Bottom Hairline + Hover Brand Sweep */}
                <span
                  data-service-rule
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-px origin-left bg-slate-300/80"
                />
                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-x-0 bottom-0 h-[2px] origin-left scale-x-0 bg-brand-gradient transition-transform duration-500 ease-out group-hover:scale-x-100"
                />
              </div>
            </div>
          ))}
        </div>

        {/* Clean Bottom Actions */}
        <ScrollReveal className="mt-12 flex flex-col items-stretch justify-center gap-3 sm:mt-14 sm:flex-row sm:items-center sm:gap-4">
          <Link
            href="/services"
            className={cn(
              buttonVariants({ variant: "brand", size: "lg" }),
              "w-full sm:w-auto"
            )}
          >
            Explore All Services
          </Link>
          <Link
            href="/contact"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "w-full sm:w-auto"
            )}
          >
            Discuss Your Requirements
          </Link>
        </ScrollReveal>
      </div>
    </section>
  );
}
