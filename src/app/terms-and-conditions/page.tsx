import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description:
    "Terms and Conditions governing access to the Cyberduce Information Technologies corporate website.",
  alternates: { canonical: "/terms-and-conditions" },
};

const termsSections = [
  {
    id: "acceptance",
    title: "1. Acceptance of Terms",
    paragraphs: [
      `By accessing or using this website operated by ${siteConfig.legalName} ("Cyberduce"), you agree to comply with these Terms and Conditions and all applicable laws and regulations.`,
      "If you do not agree with any part of these terms, please refrain from using this website.",
    ],
  },
  {
    id: "intellectual-property",
    title: "2. Intellectual Property Rights",
    paragraphs: [
      "The Cyberduce brand name, supplied logo symbol, wordmark, visual identity, technical copy, and source code presented on this website are the intellectual property of Cyberduce Information Technologies unless otherwise attributed.",
      "You may not copy, reproduce, redistribute, modify, or exploit brand assets or website materials for commercial purposes without prior written authorization from Cyberduce.",
    ],
  },
  {
    id: "engagements",
    title: "3. Project Engagements & Proposals",
    paragraphs: [
      "Information published on this website—including service descriptions and solution overviews—is provided for general informational purposes and does not constitute a binding commercial offer.",
      "All software engineering, consulting, design, and cloud engagements are governed exclusively by separately executed agreements and statements of work.",
    ],
  },
  {
    id: "acceptable-use",
    title: "4. Acceptable Website Use",
    paragraphs: [
      "You agree not to attempt unauthorized access to website infrastructure, submit automated spam through enquiry forms, probe security controls without explicit written permission, or disrupt service availability.",
    ],
  },
  {
    id: "limitation",
    title: "5. Disclaimer & Limitation of Liability",
    paragraphs: [
      "While we maintain this website with care, content is provided on an 'as-is' and 'as-available' basis. To the fullest extent permitted by law, Cyberduce shall not be liable for indirect or consequential damages arising from website access or temporary unavailability.",
    ],
  },
  {
    id: "governing-contact",
    title: "6. Revisions & Contact",
    paragraphs: [
      "Cyberduce may update these Terms and Conditions periodically to reflect operational or regulatory changes. Continued use of the website constitutes acceptance of the current version.",
      `Official Contact: ${siteConfig.contact.email.value}`,
    ],
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms and Conditions"
        description="Terms governing the use of the Cyberduce Information Technologies website, brand assets, and informational materials."
        breadcrumbs={[{ label: "Terms and Conditions" }]}
      />

      <section className="site-section bg-white">
        <div className="site-container max-w-4xl">
          <div className="space-y-10">
            {termsSections.map((sec) => (
              <section
                key={sec.id}
                id={sec.id}
                className="border-b border-slate-200 pb-8 last:border-b-0"
              >
                <h2 className="font-display text-2xl font-semibold text-[#0B1524]">
                  {sec.title}
                </h2>
                <div className="mt-3 space-y-3 text-sm leading-[1.85] text-[#475569] sm:text-base">
                  {sec.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
              </section>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
