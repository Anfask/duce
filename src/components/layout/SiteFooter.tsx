import Link from "next/link";
import { BrandLogo } from "@/components/brand/BrandLogo";
import { siteConfig } from "@/content/site";
import { servicesData } from "@/content/services";
import { solutionsData } from "@/content/solutions";

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-200 bg-[#F6F8FB] text-slate-700">
      <div className="site-container pt-12 pb-10 sm:pt-16 sm:pb-12">
        <div className="grid gap-10 sm:grid-cols-12 lg:gap-12">
          {/* Brand Column */}
          <div className="sm:col-span-12 lg:col-span-4">
            <BrandLogo size="sm" />
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-slate-600">
              {siteConfig.shortDescription}
            </p>
            <p className="mt-3 font-display text-sm font-medium text-[#0B1524]">
              {siteConfig.tagline}
            </p>

            <div className="mt-6 space-y-2 border-t border-slate-200 pt-5 text-sm text-slate-700">
              <p>
                <span className="font-medium text-[#0B1524]">Email: </span>
                {siteConfig.contact.email.value}
              </p>
              <p>
                <span className="font-medium text-[#0B1524]">Phone: </span>
                {siteConfig.contact.phone.value}
              </p>
              <p>
                <span className="font-medium text-[#0B1524]">Office: </span>
                {siteConfig.contact.headquarters.value}
              </p>
            </div>
          </div>

          {/* Navigation Column */}
          <div className="sm:col-span-4 lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1524]">
              Company
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {[...siteConfig.navigation.primary, ...siteConfig.navigation.secondary].map(
                (item) => (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      className="transition-colors hover:text-[#083183]"
                    >
                      {item.label}
                    </Link>
                  </li>
                )
              )}
            </ul>
          </div>

          {/* Services Column */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1524]">
              Services
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {servicesData.slice(0, 7).map((service) => (
                <li key={service.id}>
                  <Link
                    href={`/services/${service.slug}`}
                    className="transition-colors hover:text-[#083183]"
                  >
                    {service.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/services"
                  className="font-medium text-[#083183] hover:underline"
                >
                  All Services
                </Link>
              </li>
            </ul>
          </div>

          {/* Solutions & Social Column */}
          <div className="sm:col-span-4 lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1524]">
              Solutions
            </h3>
            <ul className="mt-4 space-y-2.5 text-sm">
              {solutionsData.slice(0, 6).map((sol) => (
                <li key={sol.id}>
                  <Link
                    href={`/solutions#${sol.id}`}
                    className="transition-colors hover:text-[#083183]"
                  >
                    {sol.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link
                  href="/products"
                  className="font-medium text-[#083183] hover:underline"
                >
                  Software Products
                </Link>
              </li>
            </ul>

            {siteConfig.socialLinks.some((s) => Boolean(s.href)) && (
              <div className="mt-7 border-t border-slate-200 pt-5">
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0B1524]">
                  Social
                </p>
                <div className="mt-3 flex flex-wrap gap-3 text-sm">
                  {siteConfig.socialLinks
                    .filter((s) => Boolean(s.href))
                    .map((social) => (
                      <a
                        key={social.platform}
                        href={social.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-slate-600 transition-colors hover:text-[#083183]"
                      >
                        {social.platform}
                      </a>
                    ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom Legal Bar */}
        <div className="mt-14 flex flex-col items-start justify-between gap-4 border-t border-slate-200 pt-7 text-xs text-slate-600 sm:flex-row sm:items-center">
          <p>
            © {year} {siteConfig.legalName}. All rights reserved.
          </p>
          <div className="flex flex-wrap items-center gap-6">
            {siteConfig.navigation.legal.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="transition-colors hover:text-[#0B1524]"
              >
                {item.label}
              </Link>
            ))}
            <Link href="/contact" className="transition-colors hover:text-[#083183]">
              Start a Project
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
