import type { Metadata } from "next";
import { PageHero } from "@/components/layout/PageHero";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description:
    "Privacy Policy for Cyberduce Information Technologies describing how website enquiry and application data is handled.",
  alternates: { canonical: "/privacy-policy" },
};

const policySections = [
  {
    id: "overview",
    title: "1. Overview & Commitment",
    paragraphs: [
      `${siteConfig.legalName} ("Cyberduce", "we", "our") respects the privacy of visitors, prospective clients, partners, and job applicants interacting with our corporate website.`,
      "This policy outlines what information you may voluntarily provide through our website forms, how that information is used, how it is protected, and how you can request updates or deletion.",
    ],
  },
  {
    id: "information-collected",
    title: "2. Information You Provide",
    paragraphs: [
      "When you submit a project enquiry or career application through our website, we collect only the details you actively enter—such as your name, email address, organization name, telephone number (if provided), service selection, project overview, or portfolio links.",
      "We do not sell, rent, or trade personal information to third-party data brokers.",
    ],
  },
  {
    id: "how-we-use",
    title: "3. How We Use Information",
    paragraphs: [
      "Information submitted via our Contact form is used strictly to evaluate your project requirements, prepare technical proposals, and communicate regarding your enquiry.",
      "Information submitted via our Careers form is used strictly to assess candidacy for engineering, design, or operational roles at Cyberduce.",
    ],
  },
  {
    id: "security",
    title: "4. Security & Data Retention",
    paragraphs: [
      "We apply industry-standard technical and organizational safeguards—including encrypted HTTPS/TLS transport, least-privilege administrative access, and edge protection—to prevent unauthorized access or disclosure.",
      "Submitted enquiry records are retained only for as long as necessary to fulfill business communication, legal compliance, or active engagement needs.",
    ],
  },
  {
    id: "your-rights",
    title: "5. Your Privacy Rights",
    paragraphs: [
      "Depending on your jurisdiction, you may request access to, correction of, or deletion of personal information you have submitted to Cyberduce.",
    ],
  },
  {
    id: "contact",
    title: "6. Privacy Contact",
    paragraphs: [
      `Data Controller: ${siteConfig.legalName}`,
      `Contact Email: ${siteConfig.contact.email.value}`,
      `Office: ${siteConfig.contact.headquarters.value}`,
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="How Cyberduce Information Technologies collects, safeguards, and handles information shared through our corporate website."
        breadcrumbs={[{ label: "Privacy Policy" }]}
      />

      <section className="bg-white py-20 lg:py-24">
        <div className="site-container max-w-4xl">
          <div className="space-y-10">
            {policySections.map((sec) => (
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
