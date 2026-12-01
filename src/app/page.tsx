import type { Metadata } from "next";
import { HeroSection } from "@/components/home/HeroSection";
import { TechVelocityStrip } from "@/components/home/TechVelocityStrip";
import { BrandIntroSection } from "@/components/home/BrandIntroSection";
import { ServicesShowcase } from "@/components/home/ServicesShowcase";
import { SolutionsShowcase } from "@/components/home/SolutionsShowcase";
import { PortfolioShowcase } from "@/components/home/PortfolioShowcase";
import { TechEcosystemSection } from "@/components/home/TechEcosystemSection";
import { IndustriesSection } from "@/components/home/IndustriesSection";
import { ProcessSection } from "@/components/home/ProcessSection";
import { WhyCyberduceSection } from "@/components/home/WhyCyberduceSection";
import { InsightsSection } from "@/components/home/InsightsSection";
import { FinalCTA } from "@/components/sections/FinalCTA";
import { siteConfig } from "@/content/site";

export const metadata: Metadata = {
  title: `${siteConfig.legalName} — ${siteConfig.tagline}`,
  description: siteConfig.shortDescription,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage() {
  return (
    <>
      <HeroSection />
      <TechVelocityStrip />
      <BrandIntroSection />
      <ServicesShowcase />
      <SolutionsShowcase />
      <PortfolioShowcase />
      <TechEcosystemSection />
      <IndustriesSection />
      <ProcessSection />
      <WhyCyberduceSection />
      <InsightsSection />
      <FinalCTA />
    </>
  );
}
