export interface PortfolioProject {
  id: string;
  slug: string;
  index: string;
  title: string;
  /**
   * Editable client reference slot — replace with verified approved client name via CMS.
   */
  clientName: string;
  isClientPlaceholder: boolean;
  category: "Education Systems" | "Enterprise ERP" | "Digital Platforms" | "Automation & Cloud";
  industry: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  architectureHighlights: string[];
  deliverables: string[];
  stack: string[];
  visualTheme: "education" | "examination" | "enterprise" | "event";
  galleryViews: { label: string; caption: string; viewType: "overview" | "workflow" | "mobile" }[];
}

export const portfolioCategories = [
  "All",
  "Education Systems",
  "Enterprise ERP",
  "Digital Platforms",
  "Automation & Cloud",
] as const;

export const portfolioData: PortfolioProject[] = [
  {
    id: "campus-erp-platform",
    slug: "unified-school-campus-erp",
    index: "01",
    title: "Unified School & Campus ERP Ecosystem",
    clientName: "Institutional Sector",
    isClientPlaceholder: true,
    category: "Education Systems",
    industry: "Education",
    year: "Platform Blueprint",
    summary:
      "Multi-role academic administration web platform paired with a cross-platform Flutter mobile application for admissions, attendance, fee tracking, and parent communication.",
    challenge:
      "Academic institutions frequently operate across isolated spreadsheets, paper attendance registers, and manual fee books—creating administrative bottlenecks, delayed parent notifications, and reconciliation errors across terms.",
    solution:
      "Engineered a modular Laravel and PostgreSQL backend exposing strict role-based APIs to a responsive administrative dashboard and dedicated Flutter mobile apps for faculty, parents, and students.",
    architectureHighlights: [
      "Role-based access control separating management, faculty, accounts, and parent scopes",
      "Unified student identity graph linking admissions, daily attendance, grades, and billing",
      "Offline-resilient Flutter companion app with real-time push alerts and notice feeds",
      "Automated PDF receipt, timetable, and academic transcript generation pipelines",
    ],
    deliverables: [
      "Web Administration Portal",
      "Flutter Mobile Companion Application",
      "REST API & Role-Based Security Layer",
      "Cloud Deployment & Backup Pipeline",
    ],
    stack: ["Laravel", "PHP", "React", "Flutter", "PostgreSQL", "AWS"],
    visualTheme: "education",
    galleryViews: [
      {
        label: "Academic Operations Console",
        caption: "Centralized administrative command view for enrollment, attendance, and schedules.",
        viewType: "overview",
      },
      {
        label: "Fee & Approval Ledger Flow",
        caption: "Structured invoicing, automated payment verification, and audit logging.",
        viewType: "workflow",
      },
      {
        label: "Flutter Companion Interface",
        caption: "Cross-platform mobile experience tailored for daily faculty and parent workflows.",
        viewType: "mobile",
      },
    ],
  },
  {
    id: "examination-assessment-suite",
    slug: "examination-management-platform",
    index: "02",
    title: "Digital Examination & Result Management Platform",
    clientName: "Academic Organization",
    isClientPlaceholder: true,
    category: "Education Systems",
    industry: "Education",
    year: "Platform Blueprint",
    summary:
      "End-to-end examination lifecycle architecture covering candidate registration, automated hall-ticket generation, moderated mark entry, and high-concurrency result publication.",
    challenge:
      "Examination cycles create severe seasonal spikes in registration and result lookups, while manual mark entry and grading sheets introduce delays and verification risks.",
    solution:
      "Architected a decoupled Next.js frontend and Laravel API service backed by Cloudflare edge caching and strict database transaction controls for auditable mark moderation and verifiable results.",
    architectureHighlights: [
      "Automated eligibility validation and QR-verifiable digital hall-ticket generation",
      "Multi-stage mark entry and moderation workflow with immutable reviewer logs",
      "Edge-cached result lookup portals engineered to absorb sudden peak concurrency",
      "Structured transcript exports and verification endpoints for third-party checks",
    ],
    deliverables: [
      "Candidate Registration & Hall-Ticket Portal",
      "Examiner & Moderation Workspace",
      "High-Availability Result Publication Engine",
      "Security Hardening & Edge Caching Setup",
    ],
    stack: ["Next.js", "Laravel", "PostgreSQL", "Cloudflare", "Docker"],
    visualTheme: "examination",
    galleryViews: [
      {
        label: "Exam Cycle Control Matrix",
        caption: "Real-time orchestration of schedules, venues, and verification checkpoints.",
        viewType: "overview",
      },
      {
        label: "Moderation & Verification Pipeline",
        caption: "Dual-review mark reconciliation preventing unauthorized edits prior to release.",
        viewType: "workflow",
      },
      {
        label: "Candidate Portal View",
        caption: "Mobile-first hall-ticket download and verified result lookup interface.",
        viewType: "mobile",
      },
    ],
  },
  {
    id: "enterprise-operations-erp",
    slug: "enterprise-workflow-resource-erp",
    index: "03",
    title: "Modular Enterprise Operations & Approval ERP",
    clientName: "Enterprise Sector",
    isClientPlaceholder: true,
    category: "Enterprise ERP",
    industry: "Corporate and Enterprise",
    year: "Platform Blueprint",
    summary:
      "Custom internal resource planning and multi-branch approval platform consolidating procurement, inventory visibility, finance reconciliation, and executive dashboards.",
    challenge:
      "Multi-department enterprises often struggle with slow email-based approvals, fragmented branch inventory records, and rigid commercial ERP licenses that resist custom operational rules.",
    solution:
      "Delivered a tailored modular ERP platform combining Laravel domain services, a Vue.js operational console, and containerized Docker deployments orchestrated via GitHub Actions.",
    architectureHighlights: [
      "Configurable multi-tier approval routing with complete timestamped audit logs",
      "Department-scoped reporting views and real-time inventory movement tracking",
      "Automated payment and invoice reconciliation hooks with webhook validation",
      "Containerized deployment architecture on Oracle Cloud and AWS",
    ],
    deliverables: [
      "Custom ERP Core & Permissions Engine",
      "Procurement, Inventory & Ledger Modules",
      "Executive Analytics & Export Suite",
      "CI/CD & Container Infrastructure",
    ],
    stack: ["Laravel", "Vue.js", "PostgreSQL", "Docker", "GitHub Actions", "Oracle Cloud"],
    visualTheme: "enterprise",
    galleryViews: [
      {
        label: "Multi-Branch Resource Overview",
        caption: "Unified view across departments, active purchase orders, and stock positions.",
        viewType: "overview",
      },
      {
        label: "Approval & Ledger Architecture",
        caption: "Deterministic multi-stage authorization routing with full change traceability.",
        viewType: "workflow",
      },
      {
        label: "Executive Mobile Approvals",
        caption: "Responsive approval queue engineered for decision-makers on the move.",
        viewType: "mobile",
      },
    ],
  },
  {
    id: "event-registration-automation",
    slug: "digital-event-registration-automation",
    index: "04",
    title: "Digital Registration, Ticketing & Workflow Automation",
    clientName: "Events & Hospitality Sector",
    isClientPlaceholder: true,
    category: "Automation & Cloud",
    industry: "Events and Hospitality",
    year: "Platform Blueprint",
    summary:
      "High-velocity digital registration, payment reconciliation, QR check-in, and AI-assisted participant support engineered for large multi-session programs.",
    challenge:
      "Manual delegate registration, unverified payment screenshots, and slow venue check-in desks create friction for attendees and heavy operational overhead for organizers.",
    solution:
      "Built a Next.js and Node.js registration engine with idempotent payment webhooks, instant QR pass dispatch, live organizer check-in consoles, and OpenAI-assisted participant FAQ routing.",
    architectureHighlights: [
      "Conditional multi-step registration flows with real-time capacity locks",
      "Idempotent payment gateway webhooks preventing duplicate charges or missed receipts",
      "Instant QR pass issuance and low-latency gate scanning synchronization",
      "AI-assisted organizer inbox categorization powered by OpenAI APIs",
    ],
    deliverables: [
      "Public Event & Registration Portal",
      "Automated Payment & Pass Dispatch Engine",
      "Venue QR Check-In Console",
      "AI-Assisted Support Triage Workflow",
    ],
    stack: ["Next.js", "Node.js", "MongoDB", "OpenAI APIs", "Cloudflare", "AWS"],
    visualTheme: "event",
    galleryViews: [
      {
        label: "Registration & Capacity Dashboard",
        caption: "Live session enrollment monitors, payment states, and delegate directories.",
        viewType: "overview",
      },
      {
        label: "Payment & Webhook Orchestration",
        caption: "Automated transaction validation triggering ticket issuance and ledger updates.",
        viewType: "workflow",
      },
      {
        label: "Gate Check-In Experience",
        caption: "High-contrast mobile QR validation interface built for busy entry desks.",
        viewType: "mobile",
      },
    ],
  },
];

export function getPortfolioBySlug(slug: string): PortfolioProject | undefined {
  return portfolioData.find((p) => p.slug === slug);
}
