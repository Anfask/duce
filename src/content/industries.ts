export interface IndustryItem {
  id: string;
  index: string;
  name: string;
  headline: string;
  summary: string;
  iconName:
    | "GraduationCap"
    | "HeartPulse"
    | "ShoppingBag"
    | "Building2"
    | "CalendarRange"
    | "Landmark"
    | "Rocket";
  challenges: string[];
  solutions: string[];
  outcomes: string[];
  featuredStack: string[];
}

export const industriesData: IndustryItem[] = [
  {
    id: "education",
    index: "01",
    name: "Education",
    headline: "Digital infrastructure for modern schools, colleges, and academic bodies.",
    summary:
      "Unifying campus administration, examination lifecycles, fee management, and parent-faculty mobile connectivity.",
    iconName: "GraduationCap",
    challenges: [
      "Manual admissions, attendance registers, and fragmented student records",
      "Peak concurrency surges during online registrations and exam result releases",
      "Disconnected communication between administration, teachers, and parents",
    ],
    solutions: [
      "Role-based Education Management Systems and Campus ERPs",
      "High-integrity Examination Management & Result Publication platforms",
      "Cross-platform Flutter mobile apps for daily attendance and notices",
    ],
    outcomes: [
      "Streamlined academic administration with centralized student records",
      "Faster, verifiable examination processing and automated fee tracking",
      "Direct, real-time parent and faculty engagement on mobile and web",
    ],
    featuredStack: ["Laravel", "Next.js", "Flutter", "PostgreSQL", "Cloudflare"],
  },
  {
    id: "healthcare",
    index: "02",
    name: "Healthcare",
    headline: "Dependable patient intake, appointment orchestration, and clinical operations software.",
    summary:
      "Security-conscious portals and workflow tools designed to reduce administrative friction across clinics and care networks.",
    iconName: "HeartPulse",
    challenges: [
      "Paper-heavy patient intake, manual appointment scheduling, and reception delays",
      "Strict access-control expectations for sensitive operational and patient data",
      "Disconnected billing, laboratory handoffs, and follow-up communications",
    ],
    solutions: [
      "Digital registration, appointment booking, and clinic management portals",
      "Role-restricted internal dashboards with audit logging and encrypted transport",
      "Automated appointment reminders, billing receipts, and document routing",
    ],
    outcomes: [
      "Shorter check-in queues and fewer manual transcription errors",
      "Stronger data governance through least-privilege role enforcement",
      "Clearer operational visibility across departments and care coordinators",
    ],
    featuredStack: ["Laravel", "React", "PostgreSQL", "AWS", "Cloudflare"],
  },
  {
    id: "retail-ecommerce",
    index: "03",
    name: "Retail & E-commerce",
    headline: "Fast digital storefronts, inventory sync, and automated order operations.",
    summary:
      "Connecting modern customer-facing commerce experiences with reliable back-office inventory, billing, and fulfillment.",
    iconName: "ShoppingBag",
    challenges: [
      "Slow, bloated storefronts hurting conversion and mobile usability",
      "Inventory mismatches across online channels, warehouses, and retail branches",
      "Manual order reconciliation between payment gateways and accounting ledgers",
    ],
    solutions: [
      "High-speed Next.js web storefronts and custom customer portals",
      "Unified inventory, procurement, and multi-branch ERP synchronization",
      "Automated payment webhooks, invoicing, and fulfillment status tracking",
    ],
    outcomes: [
      "Faster page loads and mobile-first shopping ergonomics",
      "Accurate real-time stock visibility across branches and online catalogs",
      "Automated payment settlement matching with fewer operational exceptions",
    ],
    featuredStack: ["Next.js", "Node.js", "Laravel", "MySQL", "Cloudflare"],
  },
  {
    id: "corporate-enterprise",
    index: "04",
    name: "Corporate & Enterprise",
    headline: "Custom operational backbones engineered for multi-team scale.",
    summary:
      "Replacing brittle spreadsheets and legacy tools with unified ERP, CRM, and automated approval architectures.",
    iconName: "Building2",
    challenges: [
      "Siloed departmental software slowing down executive visibility and approvals",
      "High licensing fees for generic enterprise software that mismatches real workflows",
      "Legacy systems lacking modern APIs, security controls, or mobile access",
    ],
    solutions: [
      "Custom Enterprise ERP, CRM, and internal business management suites",
      "Phased legacy modernization and API integration layers",
      "Containerized cloud deployments with CI/CD and observability",
    ],
    outcomes: [
      "Cohesive cross-department workflows backed by a single source of truth",
      "Full software ownership aligned strictly to organizational governance",
      "Reduced operational bottlenecks through automated multi-level approvals",
    ],
    featuredStack: ["Laravel", "Vue.js", "PostgreSQL", "Docker", "Oracle Cloud"],
  },
  {
    id: "events-hospitality",
    index: "05",
    name: "Events & Hospitality",
    headline: "Frictionless registration, ticketing, and live guest operations.",
    summary:
      "Powering conferences, institutional summits, and hospitality operations with automated digital onboarding and QR check-in.",
    iconName: "CalendarRange",
    challenges: [
      "Fragmented registration forms, manual payment verification, and entry bottlenecks",
      "Complex multi-session scheduling, delegate tiers, and capacity limits",
      "Delayed post-event attendance reporting and certificate issuance",
    ],
    solutions: [
      "Custom Event Management Systems and branded registration portals",
      "Automated payment confirmation with instant QR digital passes",
      "Live organizer check-in dashboards and automated post-event exports",
    ],
    outcomes: [
      "Smooth mobile-first registration and instant digital confirmation",
      "Rapid venue entry verification with live attendance visibility",
      "Elimination of manual badge tracking and reconciliation spreadsheets",
    ],
    featuredStack: ["Next.js", "Node.js", "MongoDB", "Cloudflare", "AWS"],
  },
  {
    id: "finance",
    index: "06",
    name: "Finance",
    headline: "Auditable transaction workflows, reconciliation automation, and secure portals.",
    summary:
      "Security-first web platforms and back-office automation built for accuracy, traceability, and dependable uptime.",
    iconName: "Landmark",
    challenges: [
      "Manual reconciliation between payment processors, invoices, and ledgers",
      "Strict requirements for audit trails, role segregation, and API security",
      "Slow client onboarding and document verification workflows",
    ],
    solutions: [
      "Idempotent payment & workflow automation pipelines with webhook verification",
      "Digital client onboarding and multi-step document verification portals",
      "Hardened API architectures with least-privilege RBAC and WAF edge controls",
    ],
    outcomes: [
      "Traceable, tamper-evident operational logs across financial workflows",
      "Faster client verification with fewer incomplete submissions",
      "Resilient, hardened cloud infrastructure engineered for reliability",
    ],
    featuredStack: ["Laravel", "PostgreSQL", "Node.js", "AWS", "Cloudflare"],
  },
  {
    id: "startups-technology",
    index: "07",
    name: "Startups & Technology",
    headline: "From product architecture to scalable multi-tenant SaaS platforms.",
    summary:
      "Dedicated product engineering, UI/UX systems, and cloud-ready foundations built to launch cleanly and iterate rapidly.",
    iconName: "Rocket",
    challenges: [
      "Turning complex product ideas into reliable v1 platforms without crippling tech debt",
      "Designing multi-tenant SaaS architectures that scale cleanly after launch",
      "Integrating practical AI capabilities with predictable latency and governance",
    ],
    solutions: [
      "Product UI/UX design paired with full-stack Next.js, Node.js, and Laravel engineering",
      "Multi-tenant SaaS foundations with automated GitHub Actions & Docker pipelines",
      "OpenAI API integrations and intelligent workflow automation",
    ],
    outcomes: [
      "Clean, maintainable codebases ready for rapid product iteration",
      "Confident launches backed by solid cloud and DevOps fundamentals",
      "Long-term engineering partnership that grows with product complexity",
    ],
    featuredStack: ["Next.js", "React", "Node.js", "PostgreSQL", "OpenAI APIs", "Docker"],
  },
];
