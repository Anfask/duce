"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { ScrollProgressBar } from "@/components/layout/ScrollProgressBar";
import { buttonVariants } from "@/components/ui/button";
import { siteConfig } from "@/content/site";
import { servicesData } from "@/content/services";
import { solutionsData } from "@/content/solutions";
import { cn } from "@/lib/utils";

type MegaMenuKey = "services" | "solutions" | null;

export function SiteHeader() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [megaState, setMegaState] = useState<{ key: MegaMenuKey; path: string }>({
    key: null,
    path: "",
  });
  const [mobileOpenPath, setMobileOpenPath] = useState<string | null>(null);
  const closeTimeout = useRef<ReturnType<typeof setTimeout> | null>(null);

  const activeMega: MegaMenuKey = megaState.path === pathname ? megaState.key : null;
  const mobileOpen = mobileOpenPath === pathname;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMegaState({ key: null, path: "" });
        setMobileOpenPath(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  const openMega = (key: MegaMenuKey) => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setMegaState({ key, path: pathname });
  };

  const closeMegaImmediate = () => {
    if (closeTimeout.current) clearTimeout(closeTimeout.current);
    setMegaState({ key: null, path: "" });
  };

  const scheduleCloseMega = () => {
    closeTimeout.current = setTimeout(() => setMegaState({ key: null, path: "" }), 150);
  };

  return (
    <>
      <header
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b transition-all duration-300",
          scrolled || activeMega
            ? "border-slate-200 bg-white/95 backdrop-blur-md py-3.5 shadow-[0_1px_12px_rgba(11,21,36,0.05)]"
            : "border-slate-200/70 bg-white py-4"
        )}
        onMouseLeave={scheduleCloseMega}
      >
        <div className="site-container flex items-center justify-between">
          <BrandLogo size="sm" priority />

          {/* Desktop Navigation */}
          <nav
            aria-label="Primary Navigation"
            className="hidden items-center gap-1 lg:flex"
          >
            {siteConfig.navigation.primary.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(item.href);

              if ("hasMegaMenu" in item && item.hasMegaMenu) {
                const menuKey = item.hasMegaMenu;
                const isOpen = activeMega === menuKey;
                return (
                  <div
                    key={item.href}
                    className="relative"
                    onMouseEnter={() => openMega(menuKey)}
                  >
                    <Link
                      href={item.href}
                      aria-expanded={isOpen}
                      className={cn(
                        "inline-flex items-center gap-1 rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                        isActive || isOpen
                          ? "text-[#083183] bg-slate-100/80"
                          : "text-slate-600 hover:text-[#0B1524]"
                      )}
                    >
                      {item.label}
                      <ChevronDown
                        className={cn(
                          "h-3.5 w-3.5 transition-transform duration-200",
                          isOpen && "rotate-180 text-[#083183]"
                        )}
                      />
                    </Link>
                  </div>
                );
              }

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onMouseEnter={closeMegaImmediate}
                  className={cn(
                    "rounded-md px-3.5 py-2 text-sm font-medium transition-colors",
                    isActive
                      ? "text-[#083183] bg-slate-100/80"
                      : "text-slate-600 hover:text-[#0B1524]"
                  )}
                >
                  {item.label}
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden items-center lg:flex">
            <Link
              href="/contact"
              className={buttonVariants({ variant: "brand", size: "sm" })}
            >
              Start a Project
            </Link>
          </div>

          {/* Mobile Trigger (44x44 accessible tap target) */}
          <button
            type="button"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpenPath(mobileOpen ? null : pathname)}
            className="inline-flex h-11 w-11 items-center justify-center rounded-md border border-slate-200 bg-white text-[#0B1524] transition-colors hover:border-slate-300 lg:hidden"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>

        <ScrollProgressBar />

        {/* Desktop Mega Menu */}
        <AnimatePresence>
          {activeMega && (
            <motion.div
              key={activeMega}
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.18 }}
              onMouseEnter={() => openMega(activeMega)}
              onMouseLeave={scheduleCloseMega}
              className="hidden border-t border-slate-200 bg-white shadow-[0_20px_40px_rgba(11,21,36,0.08)] lg:block"
            >
              <div className="site-container py-8">
                {activeMega === "services" ? (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-3 flex flex-col justify-between border-r border-slate-200 pr-8">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0C556D]">
                          Services
                        </p>
                        <h3 className="mt-2 font-display text-xl font-semibold text-[#0B1524]">
                          Engineering Capabilities
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          Custom software, enterprise ERP platforms, web and mobile systems, cloud infrastructure, and automation.
                        </p>
                      </div>
                      <div className="mt-6 flex flex-col gap-2">
                        <Link
                          href="/services"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#083183] hover:underline"
                        >
                          View all services
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href="/technologies"
                          className="text-xs text-slate-600 hover:text-[#0B1524]"
                        >
                          Technology stack
                        </Link>
                      </div>
                    </div>

                    <div className="col-span-9 grid grid-cols-2 gap-x-6 gap-y-2 xl:grid-cols-3">
                      {servicesData.map((service) => (
                        <Link
                          key={service.id}
                          href={`/services/${service.slug}`}
                          className="group rounded-lg p-3 transition-colors hover:bg-slate-50"
                        >
                          <p className="font-display text-sm font-semibold text-[#0B1524] group-hover:text-[#083183]">
                            {service.title}
                          </p>
                          <p className="mt-1 line-clamp-1 text-xs text-slate-500">
                            {service.tagline}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                ) : (
                  <div className="grid grid-cols-12 gap-8">
                    <div className="col-span-3 flex flex-col justify-between border-r border-slate-200 pr-8">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-[#0C556D]">
                          Solutions
                        </p>
                        <h3 className="mt-2 font-display text-xl font-semibold text-[#0B1524]">
                          Business Software Platforms
                        </h3>
                        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                          Modular operational systems tailored for institutions, enterprises, events, and SaaS organizations.
                        </p>
                      </div>
                      <div className="mt-6 flex flex-col gap-2">
                        <Link
                          href="/solutions"
                          className="inline-flex items-center gap-1.5 text-sm font-medium text-[#083183] hover:underline"
                        >
                          Explore all solutions
                          <ArrowRight className="h-3.5 w-3.5" />
                        </Link>
                        <Link
                          href="/products"
                          className="text-xs text-slate-600 hover:text-[#0B1524]"
                        >
                          Software products
                        </Link>
                        <Link
                          href="/industries"
                          className="text-xs text-slate-600 hover:text-[#0B1524]"
                        >
                          Industries served
                        </Link>
                      </div>
                    </div>

                    <div className="col-span-9 grid grid-cols-2 gap-x-6 gap-y-2 xl:grid-cols-4">
                      {solutionsData.map((sol) => (
                        <Link
                          key={sol.id}
                          href={`/solutions#${sol.id}`}
                          className="group rounded-lg p-3 transition-colors hover:bg-slate-50"
                        >
                          <p className="font-display text-sm font-semibold text-[#0B1524] group-hover:text-[#083183]">
                            {sol.title}
                          </p>
                          <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
                            {sol.tagline}
                          </p>
                        </Link>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Fullscreen Navigation */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-40 flex flex-col overflow-y-auto bg-white pt-24 pb-10 lg:hidden"
          >
            <div className="site-container flex flex-1 flex-col justify-between gap-8">
              <div>
                <p className="mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0C556D]">
                  Navigation
                </p>
                <nav
                  aria-label="Mobile Primary Navigation"
                  className="flex flex-col divide-y divide-slate-200 border-y border-slate-200"
                >
                  {siteConfig.navigation.primary.map((item) => {
                    const isActive =
                      item.href === "/"
                        ? pathname === "/"
                        : pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpenPath(null)}
                        className={cn(
                          "flex min-h-[48px] items-center justify-between py-3.5 font-display text-lg font-medium transition-colors sm:text-xl",
                          isActive
                            ? "text-[#083183]"
                            : "text-[#0A1120] hover:text-[#083183]"
                        )}
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4 text-slate-400" />
                      </Link>
                    );
                  })}
                </nav>

                <p className="mt-7 mb-2 font-mono text-[11px] font-semibold uppercase tracking-[0.18em] text-[#0C556D]">
                  Explore More
                </p>
                <nav
                  aria-label="Mobile Secondary Navigation"
                  className="grid grid-cols-2 gap-x-6 gap-y-1 border-t border-slate-200 pt-3"
                >
                  {siteConfig.navigation.secondary.map((item) => {
                    const isActive = pathname.startsWith(item.href);
                    return (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpenPath(null)}
                        className={cn(
                          "flex min-h-[44px] items-center font-display text-base font-medium transition-colors",
                          isActive
                            ? "text-[#083183]"
                            : "text-slate-700 hover:text-[#083183]"
                        )}
                      >
                        {item.label}
                      </Link>
                    );
                  })}
                </nav>
              </div>

              <div className="space-y-4 border-t border-slate-200 pt-6">
                <Link
                  href="/contact"
                  onClick={() => setMobileOpenPath(null)}
                  className={cn(buttonVariants({ variant: "brand", size: "lg" }), "w-full")}
                >
                  Start a Project
                </Link>
                <div className="flex flex-wrap items-center justify-between gap-4 text-xs text-slate-600">
                  <Link href="/privacy-policy" onClick={() => setMobileOpenPath(null)}>
                    Privacy Policy
                  </Link>
                  <Link href="/terms-and-conditions" onClick={() => setMobileOpenPath(null)}>
                    Terms &amp; Conditions
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
