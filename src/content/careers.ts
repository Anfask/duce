export interface CareerOpening {
  id: string;
  title: string;
  department: string;
  type: string;
  location: string;
  summary: string;
  responsibilities: string[];
  requirements: string[];
  isEditableListing?: boolean;
}

export const careersData = {
  culturePillars: [
    {
      index: "01",
      title: "Craft Over Noise",
      description:
        "We care deeply about clean architecture, thoughtful interfaces, and writing code your future teammates are glad to inherit.",
    },
    {
      index: "02",
      title: "High Ownership",
      description:
        "Engineers and designers participate directly in architecture discussions, product trade-offs, and client outcomes.",
    },
    {
      index: "03",
      title: "Continuous Learning",
      description:
        "From modern React/Next.js and Laravel ecosystems to cloud infrastructure and practical AI automation, curiosity is part of the craft.",
    },
    {
      index: "04",
      title: "Respectful Collaboration",
      description:
        "Clear written communication, constructive code reviews, and calm, sustainable engineering execution.",
    },
  ],
  /**
   * Editable career tracks — update live open roles directly here or bind to Laravel CMS.
   */
  openings: [
    {
      id: "full-stack-engineer",
      title: "Full-Stack Software Engineer (Laravel / Next.js)",
      department: "Core Engineering",
      type: "Full-Time",
      location: "Hybrid / On-Site",
      summary:
        "Architect and deliver modular enterprise web applications, REST APIs, and responsive TypeScript frontends across client and internal platforms.",
      responsibilities: [
        "Design clean relational database schemas and Laravel API services",
        "Build responsive, accessible React and Next.js interfaces with TypeScript",
        "Collaborate directly with product designers and cloud engineers through sprint cycles",
        "Write maintainable code supported by automated tests and peer reviews",
      ],
      requirements: [
        "Strong production experience with Laravel/PHP or Node.js and relational databases",
        "Proficiency with React, Next.js, TypeScript, and modern CSS architectures",
        "Solid understanding of authentication, RBAC, and web security fundamentals",
      ],
      isEditableListing: true,
    },
    {
      id: "mobile-engineer",
      title: "Cross-Platform Mobile Engineer (Flutter / React Native)",
      department: "Mobile Engineering",
      type: "Full-Time",
      location: "Hybrid / On-Site",
      summary:
        "Build reliable, fluid iOS and Android companion applications for Cyberduce ERP, institutional, and enterprise platforms.",
      responsibilities: [
        "Develop responsive Flutter or React Native interfaces aligned with design systems",
        "Implement offline caching, push notifications, and resilient REST API synchronization",
        "Manage build pipelines and App Store / Google Play release verification",
      ],
      requirements: [
        "Demonstrated experience shipping Flutter or React Native production apps",
        "Strong grasp of state management, asynchronous data flows, and mobile ergonomics",
        "Familiarity with secure token storage and performance profiling",
      ],
      isEditableListing: true,
    },
    {
      id: "ui-ux-product-designer",
      title: "UI/UX & Product Designer",
      department: "Design Studio",
      type: "Full-Time",
      location: "Hybrid / On-Site",
      summary:
        "Translate complex enterprise workflows into clear information architectures, interactive prototypes, and tokenized design systems.",
      responsibilities: [
        "Map end-to-end user journeys for web portals, ERPs, and mobile apps",
        "Create high-fidelity prototypes and maintain scalable component libraries",
        "Partner closely with frontend engineers to ensure design-to-code fidelity and WCAG accessibility",
      ],
      requirements: [
        "Portfolio demonstrating structured thinking across complex web or SaaS products",
        "Strong command of typography, layout grids, and design token systems",
        "Comfort collaborating with engineers on responsive and interactive behaviors",
      ],
      isEditableListing: true,
    },
    {
      id: "cloud-devops-engineer",
      title: "Cloud & DevOps Engineer",
      department: "Infrastructure & Security",
      type: "Full-Time",
      location: "Hybrid / On-Site",
      summary:
        "Automate containerized deployments, strengthen cloud security posture, and optimize application reliability across AWS, Oracle Cloud, and Cloudflare.",
      responsibilities: [
        "Build reproducible Docker workflows and GitHub Actions CI/CD pipelines",
        "Configure Cloudflare edge caching, WAF rules, and TLS policies",
        "Maintain automated backups, observability dashboards, and incident runbooks",
      ],
      requirements: [
        "Hands-on experience with Docker, Linux administration, and CI/CD automation",
        "Practical knowledge of AWS, Oracle Cloud, and Cloudflare networking/security",
        "Strong focus on reliability, least-privilege IAM, and clear documentation",
      ],
      isEditableListing: true,
    },
  ] as CareerOpening[],
};
