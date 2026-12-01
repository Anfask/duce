/**
 * Central Site Configuration & Editable Company Profile
 * Update contact details and official social URLs below or bind to a Laravel CMS in `src/lib/cms.ts`.
 */

export interface EditableField {
  label: string;
  value: string;
  isEditablePlaceholder?: boolean;
}

export const siteConfig = {
  brandName: "Cyberduce",
  legalName: "Cyberduce Information Technologies",
  tagline: "Engineering the Future. Building Digital Possibilities.",
  shortDescription:
    "A modern technology engineering and digital transformation company building enterprise platforms, intelligent automation, and scalable software systems.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://cyberduce.online",
  assets: {
    symbol: "/brand/cyberduce-symbol.png",
    logoWhite: "/brand/cyberduce-logo-white.png",
    logoColor: "/brand/cyberduce-logo-color.png",
  },
  contact: {
    email: {
      label: "Business Enquiries",
      value: "Available upon request",
      isEditablePlaceholder: true,
    } as EditableField,
    phone: {
      label: "Telephone",
      value: "Available upon request",
      isEditablePlaceholder: true,
    } as EditableField,
    headquarters: {
      label: "Office",
      value: "Contact via project enquiry form",
      isEditablePlaceholder: true,
    } as EditableField,
    hours: {
      label: "Business Hours",
      value: "Monday – Friday",
      isEditablePlaceholder: true,
    } as EditableField,
  },
  socialLinks: [
    { platform: "LinkedIn", href: "" },
    { platform: "GitHub", href: "" },
    { platform: "X", href: "" },
    { platform: "Instagram", href: "" },
  ],
  navigation: {
    primary: [
      { label: "Home", href: "/" },
      { label: "About", href: "/about" },
      { label: "Services", href: "/services", hasMegaMenu: "services" as const },
      { label: "Solutions", href: "/solutions", hasMegaMenu: "solutions" as const },
      { label: "Portfolio", href: "/portfolio" },
      { label: "Insights", href: "/insights" },
      { label: "Contact", href: "/contact" },
    ],
    secondary: [
      { label: "Products", href: "/products" },
      { label: "Industries", href: "/industries" },
      { label: "Technologies", href: "/technologies" },
      { label: "Careers", href: "/careers" },
    ],
    legal: [
      { label: "Privacy Policy", href: "/privacy-policy" },
      { label: "Terms & Conditions", href: "/terms-and-conditions" },
    ],
  },
} as const;
