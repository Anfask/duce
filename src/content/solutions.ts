export interface SolutionItem {
  id: string;
  index: string;
  title: string;
  shortTitle: string;
  category: string;
  tagline: string;
  overview: string;
  challenges: string[];
  features: string[];
  workflowSteps: { phase: string; description: string }[];
  stack: string[];
  mockupType:
    | "education"
    | "examination"
    | "event"
    | "erp"
    | "business"
    | "saas"
    | "registration"
    | "automation";
  isFlagshipProduct?: boolean;
}

export const solutionsData: SolutionItem[] = [
  {
    id: "education-management",
    index: "01",
    title: "Education Management Systems",
    shortTitle: "Education ERP",
    category: "Academic Infrastructure",
    tagline: "Unified campus administration connecting leadership, faculty, students, and families.",
    overview:
      "A modular digital backbone for schools, colleges, and multi-campus institutions—unifying admissions, attendance, timetables, academic records, fee workflows, and mobile parent communication within a single role-based platform.",
    challenges: [
      "Fragmented student records scattered across paper registers and disconnected spreadsheets",
      "Manual fee reconciliation, attendance compilation, and parent notice distribution",
      "Lack of real-time administrative visibility across multi-branch academic operations",
    ],
    features: [
      "Student lifecycle & admission management from enquiry to graduation",
      "Attendance tracking, timetable scheduling, and academic progress transcripts",
      "Automated fee invoicing, payment tracking, and receipt generation",
      "Dedicated web admin portal paired with Flutter mobile companion apps",
    ],
    workflowSteps: [
      { phase: "Enroll", description: "Digital admission forms verify documents and assign academic cohorts." },
      { phase: "Operate", description: "Faculty log daily attendance, coursework, and schedules in real time." },
      { phase: "Communicate", description: "Parents and administrators view live updates, notices, and fee status." },
    ],
    stack: ["Laravel", "React", "Flutter", "PostgreSQL", "AWS"],
    mockupType: "education",
    isFlagshipProduct: true,
  },
  {
    id: "examination-management",
    index: "02",
    title: "Examination Management Platforms",
    shortTitle: "Examination Suite",
    category: "Assessment & Integrity",
    tagline: "High-integrity digital assessment, scheduling, evaluation, and result publication.",
    overview:
      "Built for academic bodies, training institutes, and certification programs that require dependable exam workflows—from candidate registration and hall-ticket generation to question banks, evaluation moderation, and secure result verification.",
    challenges: [
      "Complex exam timetabling, seating allocation, and hall-ticket distribution at scale",
      "Error-prone manual mark tabulation, moderation delays, and transcript verification",
      "High concurrency surges during online exam windows and result publication days",
    ],
    features: [
      "Candidate registration, eligibility verification, and automated hall-ticket issuance",
      "Structured question banks, timed assessments, and role-gated evaluation panels",
      "Automated grading rules, moderation workflows, and verifiable digital mark sheets",
      "High-availability caching architecture designed for result-day traffic spikes",
    ],
    workflowSteps: [
      { phase: "Configure", description: "Define exam cycles, subjects, grading schemas, and examiner permissions." },
      { phase: "Conduct", description: "Issue verified credentials, manage sessions, and capture structured marks." },
      { phase: "Publish", description: "Run automated validation checks before releasing tamper-evident results." },
    ],
    stack: ["Laravel", "Next.js", "PostgreSQL", "Cloudflare", "Docker"],
    mockupType: "examination",
    isFlagshipProduct: true,
  },
  {
    id: "event-management",
    index: "03",
    title: "Event Management Systems",
    shortTitle: "Event Platforms",
    category: "Experiences & Operations",
    tagline: "End-to-end digital orchestration for conferences, institutional programs, and multi-track events.",
    overview:
      "Streamline every stage of complex events—from custom microsites and tiered participant registration to QR-based check-in, session scheduling, speaker management, and post-event attendance reporting.",
    challenges: [
      "Disjointed registration tools, manual badge printing, and slow venue check-in queues",
      "Difficulty coordinating multi-track agendas, speaker rosters, and capacity limits",
      "Delayed visibility into registration velocity, payment status, and session attendance",
    ],
    features: [
      "Branded event portals with multi-track schedules and dynamic registration forms",
      "Automated confirmation tickets with scannable QR codes for rapid entry check-in",
      "Capacity caps, waitlist automation, and organizer control dashboards",
      "Live attendance telemetry and exportable participant certificates",
    ],
    workflowSteps: [
      { phase: "Launch", description: "Publish event schedules, ticket categories, and custom intake fields." },
      { phase: "Check-In", description: "Scan digital passes at entry points with live headcount synchronization." },
      { phase: "Conclude", description: "Generate attendance reports, feedback summaries, and digital certificates." },
    ],
    stack: ["Next.js", "Node.js", "Laravel", "MySQL", "Cloudflare"],
    mockupType: "event",
    isFlagshipProduct: true,
  },
  {
    id: "enterprise-resource-planning",
    index: "04",
    title: "Enterprise Resource Planning",
    shortTitle: "Enterprise ERP",
    category: "Core Operations",
    tagline: "Tailored multi-department ERP systems aligned to real organizational processes.",
    overview:
      "Custom enterprise resource planning suites engineered around how your business actually runs—unifying inventory, procurement, finance tracking, human resources, asset lifecycles, and executive reporting without bloated licensing overhead.",
    challenges: [
      "Rigid off-the-shelf ERP packages requiring costly workarounds and unused modules",
      "Data latency between warehouse, procurement, accounts, and leadership teams",
      "Limited auditability across multi-level purchase approvals and expense controls",
    ],
    features: [
      "Modular architecture covering inventory, procurement, HR, and financial ledgers",
      "Multi-stage approval chains with full user attribution and change histories",
      "Multi-branch consolidation with granular department-level permissions",
      "API connectors for accounting tools, banking feeds, and logistics partners",
    ],
    workflowSteps: [
      { phase: "Standardize", description: "Codify approvals, ledgers, and resource definitions in a unified schema." },
      { phase: "Coordinate", description: "Synchronize purchasing, inventory movement, and department requests cleanly." },
      { phase: "Analyze", description: "Surface operational metrics and audit-ready statements for leadership." },
    ],
    stack: ["Laravel", "PHP", "Vue.js", "PostgreSQL", "Docker", "AWS"],
    mockupType: "erp",
    isFlagshipProduct: true,
  },
  {
    id: "business-management-software",
    index: "05",
    title: "Business Management Software",
    shortTitle: "Business Suites",
    category: "Operational Agility",
    tagline: "Focused internal tools and operations hubs that eliminate everyday friction.",
    overview:
      "Streamlined operational applications built for service companies, distributors, and multi-team organizations—bringing client tracking, task allocation, invoicing, SLA monitoring, and team dashboards into one cohesive workspace.",
    challenges: [
      "Teams toggling between five or more disconnected tools to track client delivery",
      "Inconsistent invoicing cycles and missed follow-ups across sales and operations",
      "Manual weekly status compilation consuming leadership hours",
    ],
    features: [
      "Client, contract, and project milestone workspaces",
      "Internal task routing, document vaults, and status timelines",
      "Automated invoice scheduling and receivable tracking",
      "Role-tailored operational dashboards with exportable summaries",
    ],
    workflowSteps: [
      { phase: "Centralize", description: "Bring clients, contracts, tasks, and documents into one structured hub." },
      { phase: "Coordinate", description: "Assign owners, deadlines, and automated status notifications." },
      { phase: "Review", description: "Track delivery health and billing milestones from a single view." },
    ],
    stack: ["Next.js", "Laravel", "MySQL", "React Native"],
    mockupType: "business",
  },
  {
    id: "custom-saas-platforms",
    index: "06",
    title: "Custom SaaS Platforms",
    shortTitle: "SaaS Architecture",
    category: "Multi-Tenant Products",
    tagline: "Multi-tenant cloud software engineered from MVP architecture to scale.",
    overview:
      "We partner with technology founders and enterprises launching commercial software products—engineering secure multi-tenant isolation, subscription billing workflows, onboarding experiences, and extensible APIs built for rapid iteration.",
    challenges: [
      "Balancing fast go-to-market timelines with clean multi-tenant data isolation",
      "Complex subscription tiers, seat management, and role permissions per workspace",
      "Preventing architectural debt that stalls feature velocity after initial traction",
    ],
    features: [
      "Tenant-isolated database and authentication architecture with team invitations",
      "Subscription tiering, usage metering hooks, and self-serve admin portals",
      "Webhook dispatchers, developer-ready REST APIs, and observability telemetry",
      "Automated CI/CD pipelines for safe, frequent production releases",
    ],
    workflowSteps: [
      { phase: "Architect", description: "Design tenancy boundaries, billing states, and extensible domain APIs." },
      { phase: "Build", description: "Engineer polished customer workspaces and internal super-admin controls." },
      { phase: "Scale", description: "Instrument performance telemetry and horizontal cloud scaling." },
    ],
    stack: ["Next.js", "Node.js", "Laravel", "PostgreSQL", "AWS", "Cloudflare", "Docker"],
    mockupType: "saas",
  },
  {
    id: "digital-registration-systems",
    index: "07",
    title: "Digital Registration Systems",
    shortTitle: "Registration Portals",
    category: "Intake & Verification",
    tagline: "High-trust online intake, verification, and onboarding portals built for scale.",
    overview:
      "Replace paper forms and manual email attachments with structured multi-step digital registration platforms—supporting conditional logic, document uploads, automated validation, status tracking, and instant confirmation receipts.",
    challenges: [
      "Incomplete paper or PDF submissions requiring extensive back-and-forth verification",
      "High abandonment rates on clunky, non-mobile-friendly intake portals",
      "Difficulty auditing approval stages across large applicant pools",
    ],
    features: [
      "Multi-step conditional intake forms with save-and-resume draft support",
      "Secure document upload pipelines with reviewer verification queues",
      "Automated application IDs, status lookup portals, and email/SMS triggers",
      "Batch export, filtering, and role-restricted reviewer dashboards",
    ],
    workflowSteps: [
      { phase: "Capture", description: "Applicants complete validated mobile-first forms and attach credentials." },
      { phase: "Verify", description: "Reviewers inspect queues, request corrections, or approve in one click." },
      { phase: "Confirm", description: "System issues digital confirmations, IDs, and downstream onboarding records." },
    ],
    stack: ["Next.js", "Laravel", "MySQL", "Cloudflare"],
    mockupType: "registration",
  },
  {
    id: "payment-workflow-automation",
    index: "08",
    title: "Payment & Workflow Automation",
    shortTitle: "Workflow Automation",
    category: "Process Orchestration",
    tagline: "Reliable payment integrations, automated reconciliations, and event-driven pipelines.",
    overview:
      "Connect payment gateways, invoicing logic, approval queues, and back-office notifications into resilient automated workflows—eliminating manual reconciliation errors while keeping full financial traceability.",
    challenges: [
      "Manual reconciliation between payment gateway settlements and internal ledgers",
      "Dropped webhook events or duplicate processing during transient network failures",
      "Slow multi-step internal handoffs waiting on email threads and manual sign-offs",
    ],
    features: [
      "Idempotent payment gateway integrations with webhook signature verification",
      "Automated invoice generation, receipt dispatch, and ledger reconciliation logs",
      "Rule-based approval routing with escalation timers and audit records",
      "AI-assisted document parsing and exception triage via OpenAI APIs",
    ],
    workflowSteps: [
      { phase: "Trigger", description: "Capture verified payment or operational events via secure webhooks." },
      { phase: "Validate", description: "Run idempotency, ledger matching, and policy rules automatically." },
      { phase: "Settle", description: "Dispatch receipts, update ERP records, and flag exceptions for review." },
    ],
    stack: ["Laravel", "Node.js", "PostgreSQL", "OpenAI APIs", "AWS"],
    mockupType: "automation",
  },
];
