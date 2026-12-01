/**
 * CMS & API Adapter Layer
 * --------------------------------------------------------------------------
 * Separates content retrieval from presentation components.
 * Currently backed by strictly typed local content modules (`src/content/*`).
 * Ready to connect to a Laravel REST API / headless CMS by configuring
 * `NEXT_PUBLIC_LARAVEL_API_URL` and enabling remote fetchers below.
 */

import { siteConfig } from "@/content/site";
import { servicesData, getServiceBySlug, type ServiceItem } from "@/content/services";
import { solutionsData, type SolutionItem } from "@/content/solutions";
import { portfolioData, getPortfolioBySlug, type PortfolioProject } from "@/content/portfolio";
import { technologyCategories, type TechnologyCategory } from "@/content/technologies";
import { industriesData, type IndustryItem } from "@/content/industries";
import { insightsData, getInsightBySlug, type InsightArticle } from "@/content/insights";
import { aboutData, processStages, whyCyberducePillars } from "@/content/about";
import { careersData, type CareerOpening } from "@/content/careers";

export const cms = {
  getSiteConfig: () => siteConfig,
  getServices: (): ServiceItem[] => servicesData,
  getServiceBySlug: (slug: string): ServiceItem | undefined => getServiceBySlug(slug),
  getSolutions: (): SolutionItem[] => solutionsData,
  getFlagshipProducts: (): SolutionItem[] =>
    solutionsData.filter((item) => item.isFlagshipProduct),
  getPortfolio: (): PortfolioProject[] => portfolioData,
  getPortfolioBySlug: (slug: string): PortfolioProject | undefined => getPortfolioBySlug(slug),
  getTechnologies: (): TechnologyCategory[] => technologyCategories,
  getIndustries: (): IndustryItem[] => industriesData,
  getInsights: (): InsightArticle[] => insightsData,
  getInsightBySlug: (slug: string): InsightArticle | undefined => getInsightBySlug(slug),
  getAbout: () => aboutData,
  getProcessStages: () => processStages,
  getWhyCyberduce: () => whyCyberducePillars,
  getCareers: (): { culturePillars: typeof careersData.culturePillars; openings: CareerOpening[] } =>
    careersData,
};
