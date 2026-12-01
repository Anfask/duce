import type { ComponentType } from "react";
import {
  SiAuth0,
  SiBurpsuite,
  SiCloudflare,
  SiDocker,
  SiElastic,
  SiFlutter,
  SiFortinet,
  SiGithubactions,
  SiKalilinux,
  SiKeycloak,
  SiLaravel,
  SiLetsencrypt,
  SiMetasploit,
  SiMongodb,
  SiMysql,
  SiNextdotjs,
  SiNodedotjs,
  SiOkta,
  SiOpenssl,
  SiOpenvpn,
  SiOwasp,
  SiPaloaltonetworks,
  SiPhp,
  SiPostgresql,
  SiReact,
  SiSnyk,
  SiSonarqubeserver,
  SiSplunk,
  SiTrivy,
  SiVault,
  SiVuedotjs,
  SiWireguard,
  SiWireshark,
} from "react-icons/si";
import { FaAws } from "react-icons/fa6";
import { GrOracle } from "react-icons/gr";
import { RiOpenaiFill } from "react-icons/ri";
import { cn } from "@/lib/utils";

interface TechIconProps {
  className?: string;
  style?: React.CSSProperties;
}

/**
 * Custom vector mark for Wazuh (not bundled in react-icons/si).
 */
function WazuhIcon({ className, style }: TechIconProps) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      aria-hidden="true"
      className={className}
      style={style}
    >
      <path
        d="M2.2 6.2h2.7l2.2 8.7 2.6-8.7h2.4l2.6 8.7 2.2-8.7h2.7l-3.6 12h-2.5L10.9 10l-2.6 8.2H5.8l-3.6-12Z"
        fill="currentColor"
      />
      <circle cx="20.4" cy="16.4" r="2" fill="currentColor" />
    </svg>
  );
}

interface TechBrandEntry {
  Icon: ComponentType<TechIconProps>;
  color: string;
}

const techRegistry: Record<string, TechBrandEntry> = {
  // Core Engineering, Cloud & AI Stack
  Laravel: { Icon: SiLaravel, color: "#FF2D20" },
  PHP: { Icon: SiPhp, color: "#777BB4" },
  "Node.js": { Icon: SiNodedotjs, color: "#339933" },
  Flutter: { Icon: SiFlutter, color: "#02569B" },
  "React Native": { Icon: SiReact, color: "#087EA4" },
  React: { Icon: SiReact, color: "#087EA4" },
  "Next.js": { Icon: SiNextdotjs, color: "#0A1120" },
  "Vue.js": { Icon: SiVuedotjs, color: "#41B883" },
  PostgreSQL: { Icon: SiPostgresql, color: "#4169E1" },
  MySQL: { Icon: SiMysql, color: "#00758F" },
  MongoDB: { Icon: SiMongodb, color: "#47A248" },
  AWS: { Icon: FaAws, color: "#FF9900" },
  "Oracle Cloud": { Icon: GrOracle, color: "#C74634" },
  Cloudflare: { Icon: SiCloudflare, color: "#F38020" },
  Docker: { Icon: SiDocker, color: "#2496ED" },
  "GitHub Actions": { Icon: SiGithubactions, color: "#2088FF" },
  "OpenAI APIs": { Icon: RiOpenaiFill, color: "#0A1120" },

  // Cybersecurity, AppSec, SIEM, IAM & Network Defense Tools
  OWASP: { Icon: SiOwasp, color: "#0A1120" },
  "Burp Suite": { Icon: SiBurpsuite, color: "#FF6633" },
  "Kali Linux": { Icon: SiKalilinux, color: "#367BF0" },
  Wireshark: { Icon: SiWireshark, color: "#1679A7" },
  Metasploit: { Icon: SiMetasploit, color: "#2596CD" },
  Snyk: { Icon: SiSnyk, color: "#4C4A73" },
  Trivy: { Icon: SiTrivy, color: "#1904DA" },
  "HashiCorp Vault": { Icon: SiVault, color: "#0A1120" },
  "Elastic Security": { Icon: SiElastic, color: "#005571" },
  Splunk: { Icon: SiSplunk, color: "#0A1120" },
  Fortinet: { Icon: SiFortinet, color: "#EE3124" },
  "Palo Alto": { Icon: SiPaloaltonetworks, color: "#FA582D" },
  WireGuard: { Icon: SiWireguard, color: "#88171A" },
  OpenVPN: { Icon: SiOpenvpn, color: "#EA7E20" },
  OpenSSL: { Icon: SiOpenssl, color: "#721412" },
  "Let's Encrypt": { Icon: SiLetsencrypt, color: "#003A70" },
  Okta: { Icon: SiOkta, color: "#007DC1" },
  Auth0: { Icon: SiAuth0, color: "#EB5424" },
  Keycloak: { Icon: SiKeycloak, color: "#4D4D4D" },
  SonarQube: { Icon: SiSonarqubeserver, color: "#4E9BCD" },
  Wazuh: { Icon: WazuhIcon, color: "#00A9E5" },
};

interface TechLogoProps {
  name: string;
  size?: "xs" | "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeMap = {
  xs: "h-3.5 w-3.5",
  sm: "h-4 w-4",
  md: "h-5 w-5",
  lg: "h-6 w-6",
  xl: "h-8 w-8 sm:h-9 sm:w-9",
};

/**
 * Renders official vector brand logos for Cyberduce's verified engineering
 * and cybersecurity technology stack.
 */
export function TechLogo({ name, size = "sm", className }: TechLogoProps) {
  const entry = techRegistry[name];
  if (!entry) return null;

  const { Icon, color } = entry;
  return (
    <Icon
      aria-hidden="true"
      className={cn("shrink-0", sizeMap[size], className)}
      style={{ color }}
    />
  );
}

export function hasTechLogo(name: string): boolean {
  return Boolean(techRegistry[name]);
}
