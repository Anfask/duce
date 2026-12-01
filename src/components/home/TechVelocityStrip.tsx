"use client";

import { motion, useReducedMotion } from "framer-motion";
import { TechLogo } from "@/components/visuals/TechLogo";

const stackItems = [
  "Laravel",
  "PHP",
  "Node.js",
  "Flutter",
  "React Native",
  "PostgreSQL",
  "MySQL",
  "MongoDB",
  "AWS",
  "Oracle Cloud",
  "Next.js",
  "React",
  "Vue.js",
  "Cloudflare",
  "Docker",
  "GitHub Actions",
  "OpenAI APIs",
];

const securityItems = [
  "OWASP",
  "Burp Suite",
  "Kali Linux",
  "Wireshark",
  "Metasploit",
  "Snyk",
  "Trivy",
  "HashiCorp Vault",
  "Elastic Security",
  "Splunk",
  "Fortinet",
  "Palo Alto",
  "WireGuard",
  "OpenVPN",
  "OpenSSL",
  "Let's Encrypt",
  "Okta",
  "Auth0",
  "Keycloak",
  "Wazuh",
];


/**
 * Dual counter-scrolling kinetic velocity ribbon featuring official
 * software engineering stack logos (leftward) and cybersecurity tools (rightward).
 */
export function TechVelocityStrip() {
  const prefersReduced = useReducedMotion();

  return (
    <div
      aria-label="Cyberduce supported engineering and cybersecurity technologies"
      className="relative overflow-hidden border-b border-slate-200 bg-white py-6 sm:py-9 lg:py-10"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 left-0 z-10 w-12 bg-gradient-to-r from-white to-transparent sm:w-24 lg:w-40"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-y-0 right-0 z-10 w-12 bg-gradient-to-l from-white to-transparent sm:w-24 lg:w-40"
      />

      {prefersReduced ? (
        <div className="site-container space-y-6">
          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 sm:gap-x-10 sm:gap-y-5">
            {stackItems.map((item) => (
              <div key={item} className="inline-flex items-center gap-2.5 sm:gap-3.5">
                <TechLogo name={item} size="xl" />
                <span className="font-display text-base font-semibold tracking-[-0.015em] text-[#0A1120] sm:text-lg lg:text-xl">
                  {item}
                </span>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-center gap-x-7 gap-y-4 border-t border-slate-100 pt-6 sm:gap-x-10 sm:gap-y-5">
            {securityItems.map((item) => (
              <div key={item} className="inline-flex items-center gap-2.5 sm:gap-3.5">
                <TechLogo name={item} size="xl" />
                <span className="font-display text-base font-semibold tracking-[-0.015em] text-[#0A1120] sm:text-lg lg:text-xl">
                  {item}
                </span>
              </div>
            ))}
          </div>
        </div>
      ) : (
        <div className="space-y-5 sm:space-y-7 lg:space-y-8">
          {/* Row 1: Core Engineering & Cloud Stack (Right -> Left) */}
          <motion.div
            className="flex w-max items-center gap-9 sm:gap-14 lg:gap-16"
            animate={{ x: ["0%", "-50%"] }}
            transition={{
              duration: 44,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...stackItems, ...stackItems].map((item, idx) => (
              <div
                key={`stack-${item}-${idx}`}
                className="inline-flex items-center gap-2.5 opacity-90 transition-opacity hover:opacity-100 sm:gap-3.5"
              >
                <TechLogo name={item} size="xl" />
                <span className="font-display text-base font-semibold tracking-[-0.015em] text-[#0A1120] sm:text-lg lg:text-xl">
                  {item}
                </span>
              </div>
            ))}
          </motion.div>

          {/* Subtle Hairline Divider Between Engineering & Security Tracks */}
          <div className="border-t border-slate-100" />

          {/* Row 2: Cybersecurity & SecOps Tools (Opposite Direction: Left -> Right) */}
          <motion.div
            className="flex w-max items-center gap-9 sm:gap-14 lg:gap-16"
            animate={{ x: ["-50%", "0%"] }}
            transition={{
              duration: 46,
              repeat: Infinity,
              ease: "linear",
            }}
          >
            {[...securityItems, ...securityItems].map((item, idx) => (
              <div
                key={`sec-${item}-${idx}`}
                className="inline-flex items-center gap-2.5 opacity-90 transition-opacity hover:opacity-100 sm:gap-3.5"
              >
                <TechLogo name={item} size="xl" />
                <span className="font-display text-base font-semibold tracking-[-0.015em] text-[#0A1120] sm:text-lg lg:text-xl">
                  {item}
                </span>
              </div>
            ))}
          </motion.div>
        </div>
      )}
    </div>
  );
}
