export interface ServiceItem {
  id: string;
  index: string;
  slug: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  summary: string;
  description: string;
  iconName:
    | "Code2"
    | "Globe"
    | "Smartphone"
    | "Layers"
    | "Compass"
    | "Sparkles"
    | "Cloud"
    | "ShieldCheck"
    | "Cpu"
    | "GitBranch";
  accent: string;
  benefits: string[];
  deliverables: string[];
  technologies: string[];
  methodology: { step: string; detail: string }[];
}

export const servicesData: ServiceItem[] = [
  {
    id: "custom-software",
    index: "01",
    slug: "custom-software-development",
    title: "Custom Software Development",
    shortTitle: "Custom Software",
    category: "Core Engineering",
    tagline: "Purpose-built software engineered around your exact operational architecture.",
    summary:
      "Bespoke web, API, and distributed business systems engineered for maintainability, longevity, and high throughput.",
    description:
      "Off-the-shelf software forces organizations to bend their operations around rigid constraints. We architect and engineer bespoke software platforms tailored to your domain rules, data governance requirements, and long-term roadmap—built with clean modular codebases ready to evolve.",
    iconName: "Code2",
    accent: "#39A360",
    benefits: [
      "Full ownership of source code, architecture, and intellectual property",
      "Domain-driven modular design engineered for multi-year scalability",
      "Seamless API integration with existing internal databases and third-party systems",
      "Automated testing, CI/CD pipelines, and comprehensive technical documentation",
    ],
    deliverables: [
      "System Architecture & Technical Blueprint",
      "Modular Backend API & Database Schema",
      "Production Frontend Application",
      "Automated QA Suite & Deployment Runbooks",
    ],
    technologies: ["Laravel", "PHP", "Node.js", "TypeScript", "Next.js", "PostgreSQL", "MySQL", "Docker"],
    methodology: [
      { step: "Domain Modeling", detail: "Map workflows, entities, permissions, and failure modes before writing code." },
      { step: "Iterative Engineering", detail: "Deliver verifiable vertical slices across structured sprint cycles." },
      { step: "Hardening & Handover", detail: "Load validation, security checks, observability setup, and team enablement." },
    ],
  },
  {
    id: "web-development",
    index: "02",
    slug: "web-development",
    title: "Web Development",
    shortTitle: "Web Engineering",
    category: "Digital Platforms",
    tagline: "High-performance web applications, portals, and enterprise interfaces.",
    summary:
      "Modern React, Next.js, Vue.js, and Laravel web platforms engineered for speed, accessibility, and search visibility.",
    description:
      "We build responsive, resilient web applications—from high-traffic customer portals and SaaS dashboards to complex administrative workspaces. Every interface balances visual clarity with disciplined Core Web Vitals optimization and semantic accessibility.",
    iconName: "Globe",
    accent: "#25977C",
    benefits: [
      "Server-rendered and statically optimized delivery for rapid first paint",
      "WCAG-conscious accessible component systems across all viewports",
      "Clean API-first separation ready for headless CMS and multi-channel backends",
      "Built-in technical SEO, structured metadata, and analytics readiness",
    ],
    deliverables: [
      "Responsive Design System & Component Library",
      "Production Web Application (SSR / SSG / SPA)",
      "API & CMS Integration Layer",
      "Performance, SEO & Accessibility Verification",
    ],
    technologies: ["Next.js", "React", "Vue.js", "TypeScript", "Laravel", "Cloudflare"],
    methodology: [
      { step: "Information Architecture", detail: "Define user journeys, routing hierarchies, and performance budgets." },
      { step: "Component Engineering", detail: "Build reusable, strictly typed UI primitives and layout templates." },
      { step: "Optimization & Launch", detail: "Bundle profiling, asset compression, caching rules, and zero-downtime release." },
    ],
  },
  {
    id: "mobile-development",
    index: "03",
    slug: "mobile-application-development",
    title: "Mobile Application Development",
    shortTitle: "Mobile Apps",
    category: "Cross-Platform",
    tagline: "Fluid iOS and Android applications engineered for daily reliability.",
    summary:
      "Cross-platform Flutter and React Native applications connected seamlessly to cloud backends and enterprise workflows.",
    description:
      "From institutional companion apps and field-service workflows to customer-facing mobile platforms, we engineer responsive mobile experiences with native-grade performance, offline resilience, and secure synchronization.",
    iconName: "Smartphone",
    accent: "#0C556D",
    benefits: [
      "Unified cross-platform codebases for iOS and Android without sacrificing responsiveness",
      "Offline-aware local state persistence and reliable background sync",
      "Secure token authentication, role-based views, and real-time notifications",
      "Streamlined App Store and Google Play release management",
    ],
    deliverables: [
      "Mobile UX Prototypes & Navigation Architecture",
      "iOS & Android Production Builds",
      "REST / Real-Time Backend API Integration",
      "Store Submission Assets & Release Pipeline",
    ],
    technologies: ["Flutter", "React Native", "Node.js", "Laravel", "PostgreSQL", "AWS"],
    methodology: [
      { step: "Device & Flow Mapping", detail: "Design thumb-friendly ergonomics, offline edge cases, and push workflows." },
      { step: "Cross-Platform Build", detail: "Implement smooth 60fps UI transitions with modular state management." },
      { step: "Device QA & Release", detail: "Verify across screen sizes, OS versions, and network conditions before publishing." },
    ],
  },
  {
    id: "enterprise-erp-crm",
    index: "04",
    slug: "enterprise-erp-crm",
    title: "Enterprise ERP & CRM",
    shortTitle: "ERP & CRM",
    category: "Business Systems",
    tagline: "Unified operational backbones connecting teams, finance, and workflows.",
    summary:
      "Custom ERP and CRM architectures designed to eliminate spreadsheet silos and unify organizational operations.",
    description:
      "Growing organizations outgrow fragmented spreadsheets and disconnected point tools. We design and engineer modular ERP and CRM platforms—covering resource planning, institutional administration, approvals, billing, and customer lifecycles—with strict role-based access control and full audit trails.",
    iconName: "Layers",
    accent: "#2C636F",
    benefits: [
      "Single source of truth across departments, branches, and operational units",
      "Granular role-based access control (RBAC) and traceable audit logging",
      "Custom reporting views, document generation, and automated approval routing",
      "Flexible module expansion as business rules and team sizes evolve",
    ],
    deliverables: [
      "Operational Workflow & Data Model Specification",
      "Multi-Role Web & Mobile Management Portals",
      "Financial, Reporting & Notification Modules",
      "Legacy Data Migration & Staff Onboarding Guides",
    ],
    technologies: ["Laravel", "PHP", "React", "Vue.js", "PostgreSQL", "MySQL", "Flutter"],
    methodology: [
      { step: "Process Audit", detail: "Shadow existing administrative workflows to uncover bottlenecks and duplication." },
      { step: "Modular Core Build", detail: "Ship high-impact operational modules first to accelerate organizational adoption." },
      { step: "Migration & Training", detail: "Validate historical records, onboard departments, and provide ongoing support." },
    ],
  },
  {
    id: "ui-ux-product-design",
    index: "05",
    slug: "ui-ux-product-design",
    title: "UI/UX & Product Design",
    shortTitle: "UI/UX Design",
    category: "Product Craft",
    tagline: "Research-led interfaces and scalable design systems built for clarity.",
    summary:
      "User research, information architecture, interactive prototyping, and tokenized design systems for complex digital products.",
    description:
      "Great software feels effortless even when orchestrating complex enterprise workflows. Our design team translates dense operational requirements into intuitive interfaces, coherent visual hierarchies, and developer-ready design systems.",
    iconName: "Compass",
    accent: "#309A5F",
    benefits: [
      "Reduced user onboarding friction and fewer operational input errors",
      "Tokenized design systems that maintain visual consistency across web and mobile",
      "Interactive prototypes validated before heavy engineering investment",
      "Close designer-engineer collaboration eliminating handoff translation loss",
    ],
    deliverables: [
      "User Flows, Wireframes & Information Architecture",
      "High-Fidelity Interactive Prototypes",
      "Design Tokens & Component System Documentation",
      "Usability Review & Accessibility Audit",
    ],
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    methodology: [
      { step: "Discovery & Research", detail: "Clarify user roles, tasks, accessibility requirements, and brand language." },
      { step: "Systems & Prototyping", detail: "Establish grids, typography scales, states, and clickable flows." },
      { step: "Design-to-Code Parity", detail: "Review live builds alongside frontend engineers to preserve interaction fidelity." },
    ],
  },
  {
    id: "ai-business-automation",
    index: "06",
    slug: "ai-business-automation",
    title: "AI & Business Automation",
    shortTitle: "AI & Automation",
    category: "Intelligent Systems",
    tagline: "Practical AI workflows and process automation embedded directly into operations.",
    summary:
      "OpenAI API integrations, intelligent document processing, knowledge assistants, and event-driven workflow automation.",
    description:
      "We move beyond AI hype to engineer dependable, measurable automation—integrating OpenAI APIs, structured extraction pipelines, internal knowledge retrieval, and rule-based workflow orchestration directly into your business platforms with human-in-the-loop governance.",
    iconName: "Sparkles",
    accent: "#42C27A",
    benefits: [
      "Eliminate repetitive manual triage, categorization, and document drafting",
      "Grounded retrieval workflows connected safely to your structured business data",
      "Guardrails, validation schemas, and auditability for enterprise reliability",
      "Event-driven triggers connecting forms, CRMs, payments, and communications",
    ],
    deliverables: [
      "Automation Opportunity & Feasibility Assessment",
      "AI Pipeline & Prompt / Evaluation Harness",
      "API Orchestration & Workflow Engine Integration",
      "Usage Monitoring & Governance Controls",
    ],
    technologies: ["OpenAI APIs", "Node.js", "Laravel", "PostgreSQL", "MongoDB", "Docker"],
    methodology: [
      { step: "Use-Case Scoping", detail: "Identify high-friction workflows where AI adds verifiable speed and accuracy." },
      { step: "Grounded Architecture", detail: "Combine deterministic validation with LLM capabilities and strict access bounds." },
      { step: "Evaluation & Monitoring", detail: "Test edge cases, track latency/cost, and refine continuously in production." },
    ],
  },
  {
    id: "cloud-devops",
    index: "07",
    slug: "cloud-devops",
    title: "Cloud & DevOps",
    shortTitle: "Cloud & DevOps",
    category: "Infrastructure",
    tagline: "Resilient cloud architecture, containerization, and automated delivery.",
    summary:
      "AWS, Oracle Cloud, Cloudflare, Docker, and GitHub Actions pipelines engineered for uptime and predictable scaling.",
    description:
      "Modern software demands infrastructure that deploys reliably and absorbs demand spikes without drama. We architect cloud environments across AWS, Oracle Cloud, and Cloudflare, pairing containerized workloads with automated CI/CD pipelines, backup verification, and proactive observability.",
    iconName: "Cloud",
    accent: "#083183",
    benefits: [
      "Reproducible containerized environments eliminating environment drift",
      "Automated build, test, and zero-downtime deployment pipelines",
      "Edge caching, DDoS mitigation, and global content acceleration via Cloudflare",
      "Cost-aware cloud sizing with automated backups and disaster recovery drills",
    ],
    deliverables: [
      "Cloud Network & Infrastructure Architecture",
      "Dockerized Application & Environment Configurations",
      "GitHub Actions CI/CD Workflows",
      "Monitoring, Alerting & Backup Strategy",
    ],
    technologies: ["AWS", "Oracle Cloud", "Cloudflare", "Docker", "GitHub Actions", "PostgreSQL"],
    methodology: [
      { step: "Infrastructure Audit", detail: "Review workloads, availability targets, compliance needs, and spend." },
      { step: "Automation & Hardening", detail: "Codify environments, isolate networks, and automate deployments." },
      { step: "Observability", detail: "Instrument logs, uptime probes, and incident response playbooks." },
    ],
  },
  {
    id: "cybersecurity",
    index: "08",
    slug: "cybersecurity",
    title: "Cybersecurity",
    shortTitle: "Cybersecurity",
    category: "Trust & Resilience",
    tagline: "Security-first application engineering, hardening, and risk reduction.",
    summary:
      "Secure architecture reviews, application hardening, access control design, and edge protection built into every layer.",
    description:
      "Security is not an afterthought bolted on before launch—it is an engineering discipline embedded from schema design to edge routing. We help organizations harden web applications, APIs, cloud configurations, and authentication architectures against modern threat vectors.",
    iconName: "ShieldCheck",
    accent: "#1D1980",
    benefits: [
      "Defense-in-depth across application code, API boundaries, databases, and edge",
      "OWASP-aligned input validation, session security, and least-privilege IAM",
      "Edge WAF rules, rate limiting, and TLS enforcement via Cloudflare",
      "Actionable remediation roadmaps prioritized by real operational risk",
    ],
    deliverables: [
      "Application & API Security Architecture Review",
      "Authentication, Authorization & Session Hardening",
      "Cloud & Edge WAF Configuration Blueprint",
      "Remediation Checklist & Secure Coding Standards",
    ],
    technologies: ["Cloudflare", "AWS", "Oracle Cloud", "Docker", "Laravel", "Node.js"],
    methodology: [
      { step: "Threat Modeling", detail: "Identify critical assets, trust boundaries, and realistic attack surfaces." },
      { step: "Layered Hardening", detail: "Remediate vulnerabilities across code, dependencies, and cloud controls." },
      { step: "Continuous Hygiene", detail: "Integrate dependency scanning, audit logs, and key rotation policies." },
    ],
  },
  {
    id: "it-consulting",
    index: "09",
    slug: "it-consulting",
    title: "IT Consulting",
    shortTitle: "IT Consulting",
    category: "Advisory",
    tagline: "Pragmatic technical strategy and architecture advisory for leadership teams.",
    summary:
      "Technology roadmaps, build-vs-buy evaluations, system audits, and architecture guidance without vendor lock-in.",
    description:
      "High-stakes technology choices shape an organization's agility for years. Our senior architects partner with founders and operational leaders to evaluate legacy systems, define realistic modernization roadmaps, select sustainable tech stacks, and de-risk technical execution.",
    iconName: "Cpu",
    accent: "#25977C",
    benefits: [
      "Vendor-neutral recommendations anchored in long-term maintainability and total cost",
      "Clear technical due diligence for legacy codebases and scaling bottlenecks",
      "Phased delivery roadmaps aligned with organizational budget and priorities",
      "Executive-ready documentation bridging business goals and engineering reality",
    ],
    deliverables: [
      "Technical Discovery & Systems Audit Report",
      "Target Architecture & Stack Recommendation",
      "Phased Modernization & Delivery Roadmap",
      "Risk Register & Governance Framework",
    ],
    technologies: ["AWS", "Oracle Cloud", "Laravel", "Next.js", "PostgreSQL", "Docker"],
    methodology: [
      { step: "Stakeholder Alignment", detail: "Understand strategic objectives, operational constraints, and timelines." },
      { step: "Technical Assessment", detail: "Audit existing platforms, data flows, security posture, and bottlenecks." },
      { step: "Actionable Blueprint", detail: "Deliver prioritized, budget-conscious engineering recommendations." },
    ],
  },
  {
    id: "digital-transformation",
    index: "10",
    slug: "digital-transformation",
    title: "Digital Transformation",
    shortTitle: "Digital Transformation",
    category: "Enterprise Modernization",
    tagline: "End-to-end modernization of legacy processes into connected digital ecosystems.",
    summary:
      "Structured transition from paper-bound or fragmented legacy systems to unified, cloud-native digital operations.",
    description:
      "Digital transformation succeeds when software, workflows, and teams move together. We guide institutions and enterprises through legacy modernization—re-architecting outdated systems, digitizing registration and approval cycles, unifying data reporting, and enabling teams for sustained adoption.",
    iconName: "GitBranch",
    accent: "#39A360",
    benefits: [
      "Replace manual paper trails and disconnected spreadsheets with live workflows",
      "Incremental migration paths that protect day-to-day business continuity",
      "Real-time operational visibility across leadership, staff, and end users",
      "Long-term technical partnership supporting evolution beyond initial launch",
    ],
    deliverables: [
      "Digital Maturity & Process Mapping Study",
      "Phased Legacy Modernization Architecture",
      "Integrated Web, Mobile & Automation Rollout",
      "Change Enablement & Continuous Enhancement Plan",
    ],
    technologies: ["Next.js", "Laravel", "Flutter", "PostgreSQL", "AWS", "Cloudflare", "OpenAI APIs"],
    methodology: [
      { step: "Baseline & Vision", detail: "Document legacy dependencies and define measurable modernization stages." },
      { step: "Incremental Rollout", detail: "Deploy high-value workflows in phases to minimize operational disruption." },
      { step: "Continuous Evolution", detail: "Monitor adoption, refine workflows, and expand automation systematically." },
    ],
  },
];

export function getServiceBySlug(slug: string): ServiceItem | undefined {
  return servicesData.find((s) => s.slug === slug);
}
