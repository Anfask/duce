"use client";

import { useRef, useState } from "react";
import Link from "next/link";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "framer-motion";
import { ArrowRight } from "lucide-react";
import { MaskedLine, ScrollReveal } from "@/components/motion/Reveal";
import { cn } from "@/lib/utils";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

interface Discipline {
  code: string;
  label: string;
  subtitle: string;
  detail: string;
  specs: [string, string, string];
  accent: string;
  visual: "modular" | "enterprise" | "transform" | "automation" | "scale";
}

const disciplines: Discipline[] = [
  {
    code: "01",
    label: "Software Engineering",
    subtitle: "Clean Modular Architecture",
    detail:
      "Strictly typed, domain-driven systems engineered for multi-year clarity, reliable performance, and full organizational ownership.",
    specs: ["Domain-Driven Design", "API-First Contracts", "Automated Testing"],
    accent: "#083183",
    visual: "modular",
  },
  {
    code: "02",
    label: "Enterprise Solutions",
    subtitle: "Unified Operational Backbones",
    detail:
      "Custom ERP, CRM, examination, and institutional platforms aligned directly to your approval workflows, governance, and reporting.",
    specs: ["Role-Based Governance", "Audit Traceability", "Multi-Branch Sync"],
    accent: "#12427A",
    visual: "enterprise",
  },
  {
    code: "03",
    label: "Digital Transformation",
    subtitle: "Structured Legacy Modernization",
    detail:
      "Phased transition paths replacing paper registers, disconnected spreadsheets, and aging software without disrupting daily work.",
    specs: ["Phased Rollout", "Data Migration", "Workflow Continuity"],
    accent: "#0C556D",
    visual: "transform",
  },
  {
    code: "04",
    label: "Intelligent Automation",
    subtitle: "Practical Applied AI",
    detail:
      "OpenAI API pipelines and event-driven automation built with deterministic schema validation and transparent human review loops.",
    specs: ["Document Extraction", "Event Pipelines", "Schema Validation"],
    accent: "#25977C",
    visual: "automation",
  },
  {
    code: "05",
    label: "Scalable Technology",
    subtitle: "Cloud & Security Readiness",
    detail:
      "Containerized AWS and Oracle Cloud deployments paired with Cloudflare edge protection, CI/CD automation, and security by design.",
    specs: ["Docker Parity", "Edge Protection", "CI/CD Pipelines"],
    accent: "#309A5F",
    visual: "scale",
  },
];

function ArchitecturalMotionVisual({
  visual,
  accent,
  prefersReduced,
}: {
  visual: Discipline["visual"];
  accent: string;
  prefersReduced: boolean;
}) {
  return (
    <svg
      viewBox="0 0 480 250"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className="h-full w-full"
      role="img"
      aria-label={`${visual} engineering architecture diagram`}
    >
      <defs>
        <linearGradient id="brand-line-grad" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#083183" />
          <stop offset="50%" stopColor="#0C556D" />
          <stop offset="100%" stopColor="#309A5F" />
        </linearGradient>
      </defs>

      {/* Subtle precision engineering grid */}
      <g stroke="rgba(10,17,32,0.045)" strokeWidth="1">
        {[60, 120, 180, 240, 300, 360, 420].map((x) => (
          <line key={x} x1={x} y1="10" x2={x} y2="240" />
        ))}
        {[60, 125, 190].map((y) => (
          <line key={y} x1="16" y1={y} x2="464" y2={y} />
        ))}
      </g>

      {/* 01: SOFTWARE ENGINEERING — Domain Code -> Typed API Contract -> Web / Mobile / QA */}
      {visual === "modular" && (
        <g>
          {/* Left Code / Domain Module Window */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, x: -10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.45, ease: EDITORIAL_EASE }}
          >
            <rect
              x="24"
              y="42"
              width="156"
              height="166"
              rx="10"
              fill="#FFFFFF"
              stroke="#CBD5E1"
              strokeWidth="1.4"
            />
            <line x1="24" y1="68" x2="180" y2="68" stroke="#E2E8F0" strokeWidth="1" />
            <circle cx="38" cy="55" r="3" fill="#083183" />
            <circle cx="49" cy="55" r="3" fill="#0C556D" />
            <circle cx="60" cy="55" r="3" fill="#309A5F" />
            <text x="74" y="59" fill="#64748B" fontSize="9" fontFamily="monospace">
              domain.ts
            </text>

            {/* Clean typed code lines */}
            <rect x="38" y="82" width="66" height="6" rx="3" fill="#083183" fillOpacity="0.82" />
            <rect x="110" y="82" width="44" height="6" rx="3" fill="#CBD5E1" />
            <rect x="48" y="99" width="84" height="6" rx="3" fill="#0C556D" fillOpacity="0.65" />
            <rect x="48" y="116" width="106" height="6" rx="3" fill="#E2E8F0" />
            <rect x="48" y="133" width="72" height="6" rx="3" fill="#309A5F" fillOpacity="0.72" />
            <rect x="38" y="150" width="52" height="6" rx="3" fill="#083183" fillOpacity="0.45" />

            {/* Automated QA footer inside code frame */}
            <rect x="38" y="172" width="128" height="22" rx="5" fill="#F6F8FB" stroke="#E2E8F0" />
            <text x="50" y="186" fill="#0A1120" fontSize="9.5" fontFamily="monospace">
              Type-Safe & Tested
            </text>
          </motion.g>

          {/* Animated Signal Paths from Code -> API Core -> Outputs */}
          <path d="M180 125 H226" stroke="#CBD5E1" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M312 125 C332 125 332 66 352 66" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M312 125 H352" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M312 125 C332 125 332 184 352 184" stroke="#CBD5E1" strokeWidth="1.5" />

          {!prefersReduced && (
            <motion.path
              d="M180 125 H352"
              stroke="url(#brand-line-grad)"
              strokeWidth="2.2"
              strokeLinecap="round"
              initial={{ pathLength: 0.25, pathOffset: 0 }}
              animate={{ pathOffset: [0, 1] }}
              transition={{ duration: 2.2, repeat: Infinity, ease: "linear" }}
            />
          )}

          {/* Center API Contract Node */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1, ease: EDITORIAL_EASE }}
          >
            <rect
              x="226"
              y="92"
              width="86"
              height="66"
              rx="10"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="1.8"
            />
            <text x="269" y="120" textAnchor="middle" fill="#083183" fontSize="11" fontWeight="600" fontFamily="sans-serif">
              API Core
            </text>
            <text x="269" y="137" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="monospace">
              REST / JSON
            </text>
          </motion.g>

          {/* Right Modular Client Outputs */}
          {[
            { y: 44, title: "Web Platform", sub: "Next.js / React" },
            { y: 103, title: "Mobile Apps", sub: "Flutter / RN" },
            { y: 162, title: "Services", sub: "Laravel / Node" },
          ].map((node, i) => (
            <motion.g
              key={node.title}
              initial={prefersReduced ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.14 + i * 0.08, ease: EDITORIAL_EASE }}
            >
              <rect
                x="352"
                y={node.y}
                width="106"
                height="44"
                rx="8"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1.4"
              />
              <text x="364" y={node.y + 19} fill="#0A1120" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
                {node.title}
              </text>
              <text x="364" y={node.y + 33} fill="#64748B" fontSize="8.5" fontFamily="monospace">
                {node.sub}
              </text>
            </motion.g>
          ))}
        </g>
      )}

      {/* 02: ENTERPRISE SOLUTIONS — Unified Multi-Department ERP Hub */}
      {visual === "enterprise" && (
        <g>
          {/* Connecting Spokes */}
          {[
            { x: 96, y: 60, title: "Admissions & HR", sub: "Role Access" },
            { x: 384, y: 60, title: "Finance & Ledger", sub: "Audit Trails" },
            { x: 96, y: 190, title: "Operations", sub: "Approvals" },
            { x: 384, y: 190, title: "Reporting", sub: "Multi-Branch" },
          ].map((dept, i) => (
            <g key={dept.title}>
              <line
                x1="240"
                y1="125"
                x2={dept.x}
                y2={dept.y}
                stroke="#CBD5E1"
                strokeWidth="1.5"
                strokeDasharray="4 4"
              />
              {!prefersReduced && (
                <motion.line
                  x1="240"
                  y1="125"
                  x2={dept.x}
                  y2={dept.y}
                  stroke={accent}
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.25, pathOffset: i * 0.2 }}
                  animate={{ pathOffset: [0, 1] }}
                  transition={{ duration: 2.6, repeat: Infinity, ease: "linear", delay: i * 0.25 }}
                />
              )}
              <motion.g
                initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.45, delay: 0.08 + i * 0.07, ease: EDITORIAL_EASE }}
              >
                <rect
                  x={dept.x - 66}
                  y={dept.y - 24}
                  width="132"
                  height="48"
                  rx="9"
                  fill="#FFFFFF"
                  stroke="#CBD5E1"
                  strokeWidth="1.4"
                />
                <text
                  x={dept.x}
                  y={dept.y - 3}
                  textAnchor="middle"
                  fill="#0A1120"
                  fontSize="10.5"
                  fontWeight="600"
                  fontFamily="sans-serif"
                >
                  {dept.title}
                </text>
                <text
                  x={dept.x}
                  y={dept.y + 12}
                  textAnchor="middle"
                  fill="#64748B"
                  fontSize="8.5"
                  fontFamily="monospace"
                >
                  {dept.sub}
                </text>
              </motion.g>
            </g>
          ))}

          {/* Central Unified ERP Backbone */}
          <motion.g
            initial={prefersReduced ? false : { scale: 0.88, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
          >
            <circle cx="240" cy="125" r="46" fill="#FFFFFF" stroke={accent} strokeWidth="2" />
            <circle cx="240" cy="125" r="38" fill="#F6F8FB" stroke="#E2E8F0" strokeWidth="1" />
            <text x="240" y="121" textAnchor="middle" fill="#083183" fontSize="12" fontWeight="700" fontFamily="sans-serif">
              ERP Core
            </text>
            <text x="240" y="136" textAnchor="middle" fill="#0C556D" fontSize="8.5" fontFamily="monospace">
              Single Source
            </text>
          </motion.g>
        </g>
      )}

      {/* 03: DIGITAL TRANSFORMATION — Legacy Silos -> Phased Modernization -> Unified Digital Ecosystem */}
      {visual === "transform" && (
        <g>
          {/* Left: Legacy Disconnected Inputs */}
          <text x="82" y="34" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="monospace">
            LEGACY SILOS
          </text>
          {[
            { y: 50, label: "Paper Registers" },
            { y: 105, label: "Spreadsheets" },
            { y: 160, label: "Manual Forms" },
          ].map((item, i) => (
            <motion.g
              key={item.label}
              initial={prefersReduced ? false : { opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
            >
              <rect
                x="22"
                y={item.y}
                width="120"
                height="38"
                rx="7"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeDasharray="4 3"
                strokeWidth="1.3"
              />
              <text x="82" y={item.y + 23} textAnchor="middle" fill="#64748B" fontSize="10" fontFamily="sans-serif">
                {item.label}
              </text>
            </motion.g>
          ))}

          {/* Converging Modernization Bridge */}
          <path d="M142 69 C182 69 182 124 212 124" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M142 124 H212" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M142 179 C182 179 182 124 212 124" stroke="#CBD5E1" strokeWidth="1.5" />

          <path d="M276 124 H318" stroke="#CBD5E1" strokeWidth="1.5" />

          {!prefersReduced && (
            <motion.path
              d="M142 124 H318"
              stroke="url(#brand-line-grad)"
              strokeWidth="2.4"
              strokeLinecap="round"
              initial={{ pathLength: 0.28, pathOffset: 0 }}
              animate={{ pathOffset: [0, 1] }}
              transition={{ duration: 2.3, repeat: Infinity, ease: "linear" }}
            />
          )}

          {/* Center Modernization Engine */}
          <motion.g
            initial={prefersReduced ? false : { scale: 0.9, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.45, delay: 0.12 }}
          >
            <rect
              x="212"
              y="92"
              width="64"
              height="64"
              rx="12"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="1.8"
            />
            <text x="244" y="120" textAnchor="middle" fill="#0C556D" fontSize="10" fontWeight="700" fontFamily="sans-serif">
              Migrate
            </text>
            <text x="244" y="135" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="monospace">
              Phased
            </text>
          </motion.g>

          {/* Right: Unified Digital Platform */}
          <text x="388" y="34" textAnchor="middle" fill="#083183" fontSize="9" fontWeight="600" fontFamily="monospace">
            UNIFIED PLATFORM
          </text>
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, x: 10 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.18 }}
          >
            <rect
              x="318"
              y="48"
              width="140"
              height="152"
              rx="10"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="1.6"
            />
            {[
              { y: 62, label: "Web Portal" },
              { y: 104, label: "Cloud Database" },
              { y: 146, label: "Mobile Access" },
            ].map((row) => (
              <g key={row.label}>
                <rect x="330" y={row.y} width="116" height="32" rx="6" fill="#F6F8FB" stroke="#E2E8F0" />
                <circle cx="344" cy={row.y + 16} r="3.5" fill="#309A5F" />
                <text x="355" y={row.y + 20} fill="#0A1120" fontSize="10" fontWeight="600" fontFamily="sans-serif">
                  {row.label}
                </text>
              </g>
            ))}
          </motion.g>
        </g>
      )}

      {/* 04: INTELLIGENT AUTOMATION — Input -> OpenAI + Schema Guard -> Structured Output / Review */}
      {visual === "automation" && (
        <g>
          {/* Left: Trigger Inputs */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4 }}
          >
            <rect x="22" y="88" width="104" height="74" rx="9" fill="#FFFFFF" stroke="#CBD5E1" strokeWidth="1.4" />
            <text x="74" y="120" textAnchor="middle" fill="#0A1120" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
              Documents
            </text>
            <text x="74" y="136" textAnchor="middle" fill="#64748B" fontSize="9" fontFamily="monospace">
              &amp; Webhooks
            </text>
          </motion.g>

          {/* Flowing Pipeline Paths */}
          <path d="M126 125 H174" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M294 125 C322 125 322 76 346 76" stroke="#CBD5E1" strokeWidth="1.5" />
          <path d="M294 125 C322 125 322 174 346 174" stroke="#CBD5E1" strokeWidth="1.5" />

          {!prefersReduced && (
            <>
              <motion.path
                d="M126 125 H174"
                stroke="#083183"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0.35, pathOffset: 0 }}
                animate={{ pathOffset: [0, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "linear" }}
              />
              <motion.path
                d="M294 125 C322 125 322 76 346 76"
                stroke="#309A5F"
                strokeWidth="2.2"
                strokeLinecap="round"
                initial={{ pathLength: 0.3, pathOffset: 0 }}
                animate={{ pathOffset: [0, 1] }}
                transition={{ duration: 2.1, repeat: Infinity, ease: "linear", delay: 0.4 }}
              />
            </>
          )}

          {/* Center AI + Schema Validation Engine */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, scale: 0.92 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
          >
            <rect
              x="174"
              y="72"
              width="120"
              height="106"
              rx="11"
              fill="#FFFFFF"
              stroke={accent}
              strokeWidth="1.8"
            />
            <text x="234" y="102" textAnchor="middle" fill="#0A1120" fontSize="11" fontWeight="700" fontFamily="sans-serif">
              OpenAI Engine
            </text>
            <rect x="188" y="114" width="92" height="22" rx="5" fill="#F6F8FB" stroke="#E2E8F0" />
            <text x="234" y="128" textAnchor="middle" fill="#0C556D" fontSize="8.5" fontFamily="monospace">
              Zod Schema Guard
            </text>
            <rect x="188" y="142" width="92" height="22" rx="5" fill="#F6F8FB" stroke="#E2E8F0" />
            <text x="234" y="156" textAnchor="middle" fill="#309A5F" fontSize="8.5" fontFamily="monospace">
              Policy Rules
            </text>
          </motion.g>

          {/* Right Branches: Automated Record vs Human Review */}
          {[
            { y: 50, title: "Structured Data", sub: "ERP & Database" },
            { y: 148, title: "Human Review", sub: "Exception Queue" },
          ].map((branch, i) => (
            <motion.g
              key={branch.title}
              initial={prefersReduced ? false : { opacity: 0, x: 10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.45, delay: 0.16 + i * 0.08 }}
            >
              <rect
                x="346"
                y={branch.y}
                width="112"
                height="52"
                rx="9"
                fill="#FFFFFF"
                stroke={i === 0 ? "#309A5F" : "#CBD5E1"}
                strokeWidth="1.5"
              />
              <text x="402" y={branch.y + 23} textAnchor="middle" fill="#0A1120" fontSize="10.5" fontWeight="600" fontFamily="sans-serif">
                {branch.title}
              </text>
              <text x="402" y={branch.y + 39} textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="monospace">
                {branch.sub}
              </text>
            </motion.g>
          ))}
        </g>
      )}

      {/* 05: SCALABLE TECHNOLOGY — Edge WAF -> Container Cluster -> Cloud & Replicated DB */}
      {visual === "scale" && (
        <g>
          {/* Tier 1: Edge Layer */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
          >
            <rect x="120" y="24" width="240" height="40" rx="8" fill="#FFFFFF" stroke="#083183" strokeWidth="1.6" />
            <text x="240" y="42" textAnchor="middle" fill="#083183" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
              Cloudflare Global Edge &amp; WAF
            </text>
            <text x="240" y="55" textAnchor="middle" fill="#64748B" fontSize="8.5" fontFamily="monospace">
              Edge Caching · DDoS Protection
            </text>
          </motion.g>

          {/* Vertical Distribution Lines */}
          {[104, 240, 376].map((nx, i) => (
            <g key={nx}>
              <path d={`M240 64 C240 84 ${nx} 80 ${nx} 102`} stroke="#CBD5E1" strokeWidth="1.4" />
              <line x1={nx} y1="148" x2={nx} y2="182" stroke="#CBD5E1" strokeWidth="1.4" />
              {!prefersReduced && (
                <motion.path
                  d={`M240 64 C240 84 ${nx} 80 ${nx} 102`}
                  stroke="url(#brand-line-grad)"
                  strokeWidth="2"
                  strokeLinecap="round"
                  initial={{ pathLength: 0.3, pathOffset: i * 0.25 }}
                  animate={{ pathOffset: [0, 1] }}
                  transition={{ duration: 2.2, repeat: Infinity, ease: "linear", delay: i * 0.2 }}
                />
              )}
            </g>
          ))}

          {/* Tier 2: Containerized App Nodes */}
          {[
            { x: 46, title: "Docker Node 01", sub: "CI/CD Ready" },
            { x: 182, title: "Docker Node 02", sub: "Load Balanced" },
            { x: 318, title: "Docker Node 03", sub: "Auto-Scaling" },
          ].map((node, i) => (
            <motion.g
              key={node.title}
              initial={prefersReduced ? false : { opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, delay: 0.1 + i * 0.07 }}
            >
              <rect
                x={node.x}
                y="102"
                width="116"
                height="46"
                rx="8"
                fill="#FFFFFF"
                stroke="#CBD5E1"
                strokeWidth="1.4"
              />
              <text x={node.x + 58} y="122" textAnchor="middle" fill="#0A1120" fontSize="10" fontWeight="600" fontFamily="sans-serif">
                {node.title}
              </text>
              <text x={node.x + 58} y="136" textAnchor="middle" fill="#0C556D" fontSize="8.5" fontFamily="monospace">
                {node.sub}
              </text>
            </motion.g>
          ))}

          {/* Tier 3: Cloud Infrastructure & Persistence */}
          <motion.g
            initial={prefersReduced ? false : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.22 }}
          >
            <rect x="46" y="182" width="388" height="44" rx="9" fill="#FFFFFF" stroke={accent} strokeWidth="1.6" />
            <text x="240" y="201" textAnchor="middle" fill="#0A1120" fontSize="10.5" fontWeight="700" fontFamily="sans-serif">
              AWS &amp; Oracle Cloud Infrastructure
            </text>
            <text x="240" y="216" textAnchor="middle" fill="#309A5F" fontSize="8.5" fontFamily="monospace">
              PostgreSQL · MySQL · Automated Backups · GitHub Actions
            </text>
          </motion.g>
        </g>
      )}
    </svg>
  );
}

const manifestoWords: { text: string; accent?: boolean }[] = [
  { text: "Cyberduce" },
  { text: "Information" },
  { text: "Technologies" },
  { text: "engineers" },
  { text: "dependable" },
  { text: "digital", accent: true },
  { text: "platforms,", accent: true },
  { text: "enterprise", accent: true },
  { text: "systems,", accent: true },
  { text: "and" },
  { text: "intelligent", accent: true },
  { text: "automation—" , accent: true },
  { text: "uniting" },
  { text: "architectural" },
  { text: "discipline" },
  { text: "with" },
  { text: "refined" },
  { text: "product" },
  { text: "craft" },
  { text: "to" },
  { text: "move" },
  { text: "ambitious" },
  { text: "organizations" },
  { text: "forward." },
];

function ScrollWord({
  word,
  accent,
  progress,
  range,
}: {
  word: string;
  accent?: boolean;
  progress: MotionValue<number>;
  range: [number, number];
}) {
  const opacity = useTransform(progress, range, [0.2, 1]);

  return (
    <motion.span
      style={{ opacity }}
      className={
        accent
          ? "bg-gradient-to-r from-[#083183] via-[#0C556D] to-[#309A5F] bg-clip-text text-transparent"
          : "text-[#0A1120]"
      }
    >
      {word}
    </motion.span>
  );
}

export function BrandIntroSection() {
  const prefersReduced = Boolean(useReducedMotion());
  const manifestoRef = useRef<HTMLDivElement>(null);
  const scrollStageRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress: manifestoProgress } = useScroll({
    target: manifestoRef,
    offset: ["start 88%", "end 58%"],
  });

  const { scrollYProgress } = useScroll({
    target: scrollStageRef,
    offset: ["start 65%", "end 70%"],
  });

  const smoothProgress = useSpring(scrollYProgress, {
    stiffness: 170,
    damping: 30,
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    if (prefersReduced) return;
    const next = Math.min(
      disciplines.length - 1,
      Math.max(0, Math.floor(latest * disciplines.length))
    );
    if (next !== activeIndex) {
      setActiveIndex(next);
    }
  });

  const active = disciplines[activeIndex];

  return (
    <section
      id="brand-introduction"
      className="site-section relative border-b border-slate-200 bg-white"
    >
      <div className="site-container">
        {/* Centered Scroll-Illuminated About Cyberduce Manifesto */}
        <div
          ref={manifestoRef}
          className="border-b border-slate-200/90 pb-12 text-center sm:pb-16 lg:pb-20"
        >
          <div className="inline-flex items-center gap-3">
            <span className="h-px w-8 bg-slate-300" />
            <p className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#0C556D]">
              About Cyberduce
            </p>
            <span className="h-px w-8 bg-slate-300" />
          </div>

          <p className="mx-auto mt-6 w-full font-display text-2xl leading-[1.28] font-semibold tracking-[-0.03em] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.2]">
            {manifestoWords.map((item, idx) => {
              const start = idx / manifestoWords.length;
              const end = Math.min(1, start + 1.5 / manifestoWords.length);
              const isLast = idx === manifestoWords.length - 1;
              return (
                <span key={`${item.text}-${idx}`}>
                  {prefersReduced ? (
                    <span
                      className={
                        item.accent
                          ? "bg-gradient-to-r from-[#083183] via-[#0C556D] to-[#309A5F] bg-clip-text text-transparent"
                          : "text-[#0A1120]"
                      }
                    >
                      {item.text}
                    </span>
                  ) : (
                    <ScrollWord
                      word={item.text}
                      accent={item.accent}
                      progress={manifestoProgress}
                      range={[start, end]}
                    />
                  )}
                  {!isLast && " "}
                </span>
              );
            })}
          </p>
        </div>

        {/* Clean Centered Section Sub-Header */}
        <ScrollReveal className="mx-auto mt-12 max-w-3xl text-center sm:mt-16 lg:mt-20">
          <h2 className="font-display text-3xl font-semibold tracking-[-0.035em] text-[#0A1120] sm:text-4xl lg:text-[2.75rem] lg:leading-[1.08]">
            <MaskedLine>Technology That Moves</MaskedLine>
            <MaskedLine delay={0.08} className="text-brand-gradient">
              Businesses Forward.
            </MaskedLine>
          </h2>
        </ScrollReveal>

        {/* Clean Scroll-Synchronized Editorial Split Stage */}
        <div
          ref={scrollStageRef}
          className="mt-10 grid gap-10 sm:mt-14 lg:mt-20 lg:grid-cols-12 lg:items-start lg:gap-12"
        >
          {/* Left: Clean Scroll-Tracked Discipline Index (Unboxed, Hairline Driven) */}
          <div className="relative pl-5 sm:pl-6 lg:col-span-6">
            {/* Scroll-Scrubbed Brand Progress Spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-0 w-[2px] overflow-hidden rounded-full bg-slate-200"
            >
              <motion.div
                style={
                  prefersReduced ? { scaleY: 1 } : { scaleY: smoothProgress }
                }
                className="h-full w-full origin-top bg-brand-gradient"
              />
            </div>

            <div className="divide-y divide-slate-200 border-y border-slate-200">
              {disciplines.map((item, idx) => {
                const isActive = idx === activeIndex;
                return (
                  <button
                    key={item.code}
                    type="button"
                    onClick={() => setActiveIndex(idx)}
                    onMouseEnter={() => setActiveIndex(idx)}
                    className="group block w-full py-6 text-left transition-colors cursor-pointer"
                  >
                    <div className="flex items-baseline justify-between gap-4">
                      <div className="flex items-baseline gap-4">
                        <span
                          className={cn(
                            "font-mono text-xs font-semibold transition-colors duration-300",
                            isActive ? "text-[#083183]" : "text-slate-500"
                          )}
                        >
                          {item.code}
                        </span>
                        <h3
                          className={cn(
                            "font-display text-xl font-semibold tracking-[-0.02em] transition-all duration-300 sm:text-2xl",
                            isActive
                              ? "translate-x-1 text-[#0A1120]"
                              : "text-slate-600 group-hover:text-[#0A1120]"
                          )}
                        >
                          {item.label}
                        </h3>
                      </div>

                      <span
                        className={cn(
                          "hidden font-mono text-[11px] transition-colors sm:inline",
                          isActive ? "text-[#0C556D]" : "text-slate-500"
                        )}
                      >
                        {item.subtitle}
                      </span>
                    </div>

                    <AnimatePresence initial={false}>
                      {isActive && (
                        <motion.div
                          initial={prefersReduced ? false : { height: 0, opacity: 0 }}
                          animate={{ height: "auto", opacity: 1 }}
                          exit={prefersReduced ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.32, ease: EDITORIAL_EASE }}
                          className="overflow-hidden"
                        >
                          <p className="mt-3 text-sm leading-relaxed text-[#475569] sm:pl-8 sm:text-base">
                            {item.detail}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </button>
                );
              })}
            </div>

            <div className="mt-8">
              <Link
                href="/about"
                className="group inline-flex items-center gap-2 font-display text-sm font-semibold text-[#083183] transition-colors hover:text-[#309A5F]"
              >
                <span className="border-b border-[#083183]/40 pb-0.5 transition-colors group-hover:border-[#309A5F]">
                  Explore our engineering philosophy
                </span>
                <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>

          {/* Right: Sticky Open Architectural Motion Canvas (Unboxed) */}
          <div className="lg:sticky lg:top-28 lg:col-span-6 lg:border-l lg:border-slate-200 lg:pl-12">
            <div>
              <div
                className="h-[2px] w-full transition-colors duration-500"
                style={{ backgroundColor: active.accent }}
              />

              <div className="pt-5">
                <div className="flex items-center justify-between border-b border-slate-200 pb-4">
                  <span className="font-mono text-xs font-semibold uppercase tracking-[0.16em] text-[#083183]">
                    {active.code} · {active.label}
                  </span>
                  <span className="font-mono text-xs text-slate-500">
                    {active.code} / 05
                  </span>
                </div>

                {/* Morphing Vector Architecture Diagram */}
                <div className="my-5 h-[200px] w-full sm:my-6 sm:h-[245px] lg:h-[275px]">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={active.code}
                      initial={prefersReduced ? false : { opacity: 0, y: 8 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={prefersReduced ? undefined : { opacity: 0, y: -8 }}
                      transition={{ duration: 0.28, ease: EDITORIAL_EASE }}
                      className="h-full w-full"
                    >
                      <ArchitecturalMotionVisual
                        visual={active.visual}
                        accent={active.accent}
                        prefersReduced={prefersReduced}
                      />
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Clean Unboxed Engineering Spec Footer */}
                <div className="grid gap-3 border-t border-slate-200 pt-5 sm:grid-cols-3">
                  {active.specs.map((spec) => (
                    <div
                      key={spec}
                      className="flex items-center gap-2 text-xs font-medium text-[#0A1120]"
                    >
                      <span
                        className="h-1.5 w-1.5 shrink-0 rounded-full"
                        style={{ backgroundColor: active.accent }}
                      />
                      <span>{spec}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
