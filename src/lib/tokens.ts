/**
 * Cyberduce Information Technologies — Centralized Brand Design Tokens
 * Clean white editorial palette grounded in the official Cyberduce logo colors.
 */
export const brandTokens = {
  colors: {
    indigo: "#1D1980",
    deepBlue: "#08208B",
    royalBlue: "#083183",
    deepTeal: "#0C556D",
    tealGreen: "#25977C",
    emerald: "#309A5F",
    canvas: "#FFFFFF",
    surface: "#F8FAFC",
    border: "#E2E8F0",
    textPrimary: "#0B1524",
    textSecondary: "#475569",
    textMuted: "#64748B",
  },
  gradients: {
    primary: "linear-gradient(120deg, #083183 0%, #0C556D 55%, #309A5F 100%)",
  },
  motion: {
    easeEditorial: [0.22, 1, 0.36, 1] as const,
    gsapEase: "power3.out",
  },
} as const;
