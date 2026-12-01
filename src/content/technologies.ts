export interface TechnologyCategory {
  id: string;
  index: string;
  name: string;
  role: string;
  summary: string;
  accent: string;
  items: {
    name: string;
    focus: string;
    usage: string;
  }[];
}

/**
 * Strictly verified Cyberduce Information Technologies supported stack.
 */
export const technologyCategories: TechnologyCategory[] = [
  {
    id: "frontend",
    index: "01",
    name: "Frontend",
    role: "Interface Engineering",
    summary:
      "Component-driven web architectures built for responsive interaction, semantic accessibility, and rapid page delivery.",
    accent: "#39A360",
    items: [
      {
        name: "React",
        focus: "Interactive UI Architecture",
        usage: "Modular web applications, real-time administrative workspaces, and reusable design systems.",
      },
      {
        name: "Next.js",
        focus: "Full-Stack Web & SSR/SSG",
        usage: "Production corporate platforms, SEO-critical portals, edge-optimized SaaS apps, and hybrid rendering.",
      },
      {
        name: "Vue.js",
        focus: "Progressive Enterprise Interfaces",
        usage: "Responsive operational consoles, ERP modules, and reactive Laravel-backed web dashboards.",
      },
    ],
  },
  {
    id: "backend",
    index: "02",
    name: "Backend",
    role: "Core Domain & APIs",
    summary:
      "Structured server architectures designed for data integrity, clean API contracts, authentication security, and maintainability.",
    accent: "#25977C",
    items: [
      {
        name: "Laravel",
        focus: "Enterprise Application Framework",
        usage: "Modular ERPs, multi-role institutional systems, CMS backends, queue workers, and REST APIs.",
      },
      {
        name: "PHP",
        focus: "Server-Side Business Logic",
        usage: "Strictly typed modern PHP services powering high-throughput web backends and legacy modernizations.",
      },
      {
        name: "Node.js",
        focus: "Event-Driven Services",
        usage: "Real-time APIs, webhook processors, AI workflow orchestrators, and scalable microservices.",
      },
    ],
  },
  {
    id: "mobile",
    index: "03",
    name: "Mobile",
    role: "Cross-Platform Delivery",
    summary:
      "Single-codebase iOS and Android applications engineered for fluid responsiveness and dependable backend synchronization.",
    accent: "#0C556D",
    items: [
      {
        name: "Flutter",
        focus: "High-Frame-Rate Cross-Platform",
        usage: "Institutional ERP companion apps, student/parent portals, and offline-capable operational tools.",
      },
      {
        name: "React Native",
        focus: "Unified JS/TS Mobile Engineering",
        usage: "Customer-facing mobile products sharing business logic and type contracts with React web platforms.",
      },
    ],
  },
  {
    id: "database",
    index: "04",
    name: "Database",
    role: "Persistence & Integrity",
    summary:
      "Relational and document data layers architected for transactional consistency, indexing performance, and resilient backups.",
    accent: "#2C636F",
    items: [
      {
        name: "MySQL",
        focus: "Relational OLTP Workloads",
        usage: "Structured web platforms, registration systems, and high-read business applications.",
      },
      {
        name: "PostgreSQL",
        focus: "Advanced Relational & Analytical",
        usage: "Complex ERP schemas, strict transactional integrity, JSONB hybrid data, and multi-tenant SaaS.",
      },
      {
        name: "MongoDB",
        focus: "Flexible Document Persistence",
        usage: "Dynamic event payloads, nested content workflows, and high-velocity activity logs.",
      },
    ],
  },
  {
    id: "cloud",
    index: "05",
    name: "Cloud",
    role: "Global Infrastructure",
    summary:
      "Resilient, edge-accelerated cloud deployments balancing high availability, network security, and operational cost control.",
    accent: "#083183",
    items: [
      {
        name: "AWS",
        focus: "Elastic Cloud Infrastructure",
        usage: "Managed databases, object storage, scalable compute clusters, and automated backup topologies.",
      },
      {
        name: "Oracle Cloud",
        focus: "Enterprise Compute & Networking",
        usage: "Predictable enterprise compute workloads, isolated VCNs, and cost-efficient production hosting.",
      },
      {
        name: "Cloudflare",
        focus: "Edge Security & Acceleration",
        usage: "Global DNS, WAF protection, DDoS mitigation, TLS enforcement, and edge caching for peak traffic.",
      },
    ],
  },
  {
    id: "devops",
    index: "06",
    name: "DevOps",
    role: "Automated Delivery",
    summary:
      "Reproducible container workflows and automated verification pipelines keeping every release predictable and auditable.",
    accent: "#1D1980",
    items: [
      {
        name: "GitHub Actions",
        focus: "Continuous Integration & Deployment",
        usage: "Automated linting, typechecking, test runs, container builds, and staged production rollouts.",
      },
      {
        name: "Docker",
        focus: "Containerized Runtime Parity",
        usage: "Consistent local, staging, and production environments eliminating configuration drift.",
      },
    ],
  },
  {
    id: "ai",
    index: "07",
    name: "AI & Automation",
    role: "Intelligent Workflows",
    summary:
      "Practical AI capabilities integrated safely into enterprise workflows with structured outputs and human governance.",
    accent: "#42C27A",
    items: [
      {
        name: "OpenAI APIs",
        focus: "Applied Language & Reasoning Models",
        usage: "Document classification, structured data extraction, knowledge assistants, and automated drafting.",
      },
      {
        name: "Intelligent Automation",
        focus: "Event-Driven Process Orchestration",
        usage: "Automated routing, validation pipelines, webhook triggers, and exception handling across business apps.",
      },
    ],
  },
  {
    id: "cybersecurity",
    index: "08",
    name: "Cybersecurity",
    role: "Security Operations & Defense",
    summary:
      "End-to-end application hardening, SIEM monitoring, vulnerability assessment, secrets governance, and encrypted network security tools.",
    accent: "#083183",
    items: [
      {
        name: "Wazuh",
        focus: "SIEM & XDR Monitoring",
        usage: "Unified endpoint threat detection, log correlation, file integrity monitoring, and compliance alerting.",
      },
      {
        name: "OWASP",
        focus: "Application Security Standards",
        usage: "Structured threat modeling, ASVS verification, and defense against web and API vulnerability classes.",
      },
      {
        name: "Burp Suite",
        focus: "Web & API Security Testing",
        usage: "Manual and automated penetration testing, request interception, and authentication boundary audits.",
      },
      {
        name: "Kali Linux",
        focus: "Penetration Testing Suite",
        usage: "Controlled security assessments, network enumeration, and defensive posture verification.",
      },
      {
        name: "Wireshark",
        focus: "Network Packet Analysis",
        usage: "Deep protocol inspection, latency diagnostics, and anomaly analysis across production networks.",
      },
      {
        name: "Snyk",
        focus: "Code & Dependency Security",
        usage: "Continuous SCA scanning for vulnerable packages, supply-chain risks, and CI/CD security gates.",
      },
      {
        name: "Trivy",
        focus: "Container & IaC Scanning",
        usage: "Automated CVE scanning across Docker images, filesystems, and cloud infrastructure templates.",
      },
      {
        name: "HashiCorp Vault",
        focus: "Secrets & Key Management",
        usage: "Centralized credential rotation, dynamic database secrets, and envelope encryption for workloads.",
      },
      {
        name: "Elastic Security",
        focus: "Threat Detection & SIEM",
        usage: "High-volume security telemetry indexing, anomaly detection rules, and incident investigation.",
      },
      {
        name: "Fortinet",
        focus: "Perimeter & Firewall Defense",
        usage: "Enterprise network segmentation, intrusion prevention, and secure branch connectivity.",
      },
      {
        name: "WireGuard",
        focus: "Encrypted Network Tunnels",
        usage: "Low-overhead cryptographic VPN meshes securing administrative access to private infrastructure.",
      },
      {
        name: "Keycloak",
        focus: "Enterprise IAM & SSO",
        usage: "Centralized OpenID Connect, SAML federation, MFA enforcement, and role-based access control.",
      },
    ],
  },
];
