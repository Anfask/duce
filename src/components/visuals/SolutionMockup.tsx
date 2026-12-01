"use client";

import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";
import type { SolutionItem } from "@/content/solutions";

interface SolutionMockupProps {
  type: SolutionItem["mockupType"];
  title: string;
  className?: string;
}

const mockupConfigs: Record<
  SolutionItem["mockupType"],
  {
    subtitle: string;
    modules: { name: string; summary: string }[];
    stages: string[];
    architectureNote: string;
  }
> = {
  education: {
    subtitle: "Academic & Campus Administration",
    modules: [
      {
        name: "Admissions & Student Directory",
        summary: "Structured onboarding, cohort assignment, and central academic profiles.",
      },
      {
        name: "Attendance & Timetables",
        summary: "Daily faculty attendance records and term schedule management.",
      },
      {
        name: "Fee Billing & Receipts",
        summary: "Automated fee schedules, payment records, and digital receipt issuance.",
      },
      {
        name: "Parent & Faculty Mobile Portal",
        summary: "Cross-platform mobile access to notices, schedules, and student updates.",
      },
    ],
    stages: ["Admission", "Enrollment", "Daily Operations", "Reporting"],
    architectureNote: "Laravel · React · Flutter · PostgreSQL · AWS",
  },
  examination: {
    subtitle: "Assessment & Result Governance",
    modules: [
      {
        name: "Candidate Registration",
        summary: "Eligibility checks, subject mapping, and digital hall-ticket issuance.",
      },
      {
        name: "Scheduling & Question Banks",
        summary: "Structured exam calendars, seating plans, and secure item repositories.",
      },
      {
        name: "Mark Entry & Moderation",
        summary: "Role-scoped evaluation workflows with dual-review verification.",
      },
      {
        name: "Result Publication",
        summary: "High-availability lookup portal and verifiable digital transcripts.",
      },
    ],
    stages: ["Schedule", "Hall Tickets", "Evaluation", "Publication"],
    architectureNote: "Next.js · Laravel · PostgreSQL · Cloudflare · Docker",
  },
  event: {
    subtitle: "Registration & Venue Operations",
    modules: [
      {
        name: "Event Portal & Agendas",
        summary: "Multi-track schedules, speaker rosters, and session capacity controls.",
      },
      {
        name: "Delegate Registration",
        summary: "Tiered registration forms with automated confirmation emails.",
      },
      {
        name: "QR Pass & Check-In Desk",
        summary: "Rapid badge validation and entry tracking across venue gates.",
      },
      {
        name: "Post-Event Reporting",
        summary: "Attendance summaries, exports, and automated certificate delivery.",
      },
    ],
    stages: ["Registration", "Confirmation", "Check-In", "Summary"],
    architectureNote: "Next.js · Node.js · Laravel · MySQL · Cloudflare",
  },
  erp: {
    subtitle: "Enterprise Resource Planning",
    modules: [
      {
        name: "Procurement & Approvals",
        summary: "Multi-stage purchase workflows with complete departmental audit trails.",
      },
      {
        name: "Inventory & Branch Control",
        summary: "Consolidated stock tracking across warehouses and operating branches.",
      },
      {
        name: "Human Resources & Roles",
        summary: "Employee directories, role permissions, and organizational hierarchies.",
      },
      {
        name: "Executive Reporting",
        summary: "Structured operational and financial statements across units.",
      },
    ],
    stages: ["Requisition", "Approval", "Fulfillment", "Ledger"],
    architectureNote: "Laravel · PHP · Vue.js · PostgreSQL · Docker · AWS",
  },
  business: {
    subtitle: "Internal Operations Workspace",
    modules: [
      {
        name: "Client & Contract Directory",
        summary: "Centralized record of accounts, engagements, and delivery milestones.",
      },
      {
        name: "Task & Workflow Routing",
        summary: "Clear ownership, deadlines, and cross-team handoff visibility.",
      },
      {
        name: "Document Repository",
        summary: "Organized, permission-controlled storage for operational files.",
      },
      {
        name: "Invoicing & Receivables",
        summary: "Milestone billing schedules and clear payment tracking.",
      },
    ],
    stages: ["Intake", "Planning", "Execution", "Billing"],
    architectureNote: "Next.js · Laravel · MySQL · React Native",
  },
  saas: {
    subtitle: "Multi-Tenant Cloud Software",
    modules: [
      {
        name: "Workspace Isolation",
        summary: "Strict tenant boundaries across authentication, storage, and queries.",
      },
      {
        name: "Team & Role Management",
        summary: "Self-serve member invitations and granular organization permissions.",
      },
      {
        name: "Subscription Architecture",
        summary: "Plan tiers, feature entitlements, and billing lifecycle hooks.",
      },
      {
        name: "API & Webhook Layer",
        summary: "Versioned REST endpoints and outbound integration events.",
      },
    ],
    stages: ["Onboarding", "Configuration", "Usage", "Scale"],
    architectureNote: "Next.js · Node.js · Laravel · PostgreSQL · AWS",
  },
  registration: {
    subtitle: "Digital Intake & Verification",
    modules: [
      {
        name: "Multi-Step Intake Forms",
        summary: "Mobile-friendly conditional fields with draft save and resume.",
      },
      {
        name: "Document Submission",
        summary: "Structured file uploads with automated format and completeness checks.",
      },
      {
        name: "Reviewer Work Queue",
        summary: "Organized verification panels for approving or requesting revisions.",
      },
      {
        name: "Applicant Status Portal",
        summary: "Self-service reference lookup and digital confirmation receipts.",
      },
    ],
    stages: ["Application", "Verification", "Decision", "Confirmation"],
    architectureNote: "Next.js · Laravel · MySQL · Cloudflare",
  },
  automation: {
    subtitle: "Payment & Workflow Orchestration",
    modules: [
      {
        name: "Payment Gateway Integration",
        summary: "Idempotent transaction handling with verified webhook signatures.",
      },
      {
        name: "Automated Reconciliation",
        summary: "Consistent matching between gateway settlements and internal ledgers.",
      },
      {
        name: "AI-Assisted Triage",
        summary: "Schema-validated document extraction and classification via OpenAI APIs.",
      },
      {
        name: "Audit & Exception Review",
        summary: "Clear visibility into automated actions and flagged review items.",
      },
    ],
    stages: ["Capture", "Validate", "Reconcile", "Audit"],
    architectureNote: "Laravel · Node.js · PostgreSQL · OpenAI APIs · AWS",
  },
};

export function SolutionMockup({ type, title, className }: SolutionMockupProps) {
  const cfg = mockupConfigs[type];
  const prefersReduced = useReducedMotion();

  return (
    <div className={cn("w-full", className)}>
      <div className="h-[2px] w-full bg-brand-gradient" />

      <div className="pt-5">
        <div className="flex flex-col gap-2 border-b border-slate-200 pb-5 sm:flex-row sm:flex-wrap sm:items-end sm:justify-between sm:gap-3">
          <div>
            <p className="font-mono text-xs font-medium uppercase tracking-[0.16em] text-[#0C556D]">
              {cfg.subtitle}
            </p>
            <h4 className="mt-1.5 font-display text-xl font-semibold tracking-[-0.02em] text-[#0A1120] sm:text-2xl">
              {title}
            </h4>
          </div>
          <span className="font-mono text-xs text-slate-600">
            {cfg.architectureNote}
          </span>
        </div>

        {/* Animated Engineering Data-Flow Pipeline (Unboxed) */}
        <div className="relative mt-6">
          <svg
            aria-hidden="true"
            viewBox="0 0 600 12"
            fill="none"
            className="pointer-events-none mb-3 hidden h-3 w-full sm:block"
            preserveAspectRatio="none"
          >
            <line
              x1="40"
              y1="6"
              x2="560"
              y2="6"
              stroke="#CBD5E1"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
            {!prefersReduced && (
              <motion.line
                x1="40"
                y1="6"
                x2="560"
                y2="6"
                stroke="url(#sol-flow-grad)"
                strokeWidth="2.5"
                strokeLinecap="round"
                initial={{ pathLength: 0.24, pathOffset: 0 }}
                animate={{ pathOffset: [0, 1] }}
                transition={{
                  duration: 2.8,
                  repeat: Infinity,
                  ease: "linear",
                }}
              />
            )}
            {[75, 225, 375, 525].map((cx, i) => (
              <circle
                key={cx}
                cx={cx}
                cy="6"
                r="4"
                fill={i === 3 ? "#309A5F" : i === 0 ? "#083183" : "#0C556D"}
              />
            ))}
            <defs>
              <linearGradient
                id="sol-flow-grad"
                x1="40"
                y1="0"
                x2="560"
                y2="0"
                gradientUnits="userSpaceOnUse"
              >
                <stop offset="0%" stopColor="#083183" />
                <stop offset="50%" stopColor="#0C556D" />
                <stop offset="100%" stopColor="#309A5F" />
              </linearGradient>
            </defs>
          </svg>

          <div className="grid grid-cols-2 gap-4 border-b border-slate-200 pb-6 sm:grid-cols-4 sm:gap-0 sm:divide-x sm:divide-slate-200">
            {cfg.stages.map((stage, idx) => (
              <motion.div
                key={stage}
                initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: idx * 0.06 }}
                className="sm:px-4 sm:first:pl-0 sm:last:pr-0"
              >
                <span className="font-mono text-xs font-semibold text-[#083183]">
                  0{idx + 1}
                </span>
                <p className="mt-1 text-sm font-semibold text-[#0A1120]">
                  {stage}
                </p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Open Hairline-Divided Platform Modules */}
        <div className="mt-2 grid gap-x-8 sm:grid-cols-2">
          {cfg.modules.map((mod, idx) => (
            <motion.div
              key={mod.name}
              initial={prefersReduced ? false : { opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.38, delay: 0.1 + idx * 0.05 }}
              className="border-b border-slate-200 py-5"
            >
              <p className="text-sm font-semibold text-[#0A1120]">{mod.name}</p>
              <p className="mt-1.5 text-sm leading-relaxed text-[#334155]">
                {mod.summary}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
