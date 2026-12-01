"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";

interface PingHost {
  host: string;
  baseMs: number;
  currentMs: number;
  history: number[];
  timer: number;
  interval: number;
  ripple: number;
  color: string;
}

interface TopologyNode {
  x: number;
  y: number;
  tier: "edge" | "router" | "core";
  color: string;
  ping: number;
}

interface TopologyLink {
  from: number;
  to: number;
  points: [number, number][];
  length: number;
  color: string;
}

interface NetPacket {
  linkIdx: number;
  t: number;
  speed: number;
  dir: 1 | -1;
  color: string;
  tag: string;
}

interface PipelineJob {
  lane: number;
  progress: number;
  width: number;
  speed: number;
  color: string;
}

const BRAND = {
  royalBlue: "#083183",
  indigo: "#1D1980",
  deepTeal: "#0C556D",
  tealGreen: "#25977C",
  emerald: "#309A5F",
  ink: "#0A1120",
};

const CODE_LINES = [
  "$ deploy --cluster prod-core --verify",
  "import { createGateway } from '@core/net';",
  "const pool = db.connect({ replicas: 3 });",
  "> compiling runtime modules [12/12]",
  "await tls.verifyChain(edgeCertificates);",
  "health.probe('api-gateway') -> 200 OK",
  "queue.dispatch({ workers: 8, retry: 3 });",
  "> container rollout: web-engine-04",
  "cache.sync('edge-nodes', { ttl: 300 });",
  "telemetry.flush(metricsBuffer.slice());",
  "const route = mesh.resolve('/v2/events');",
  "> firewall policy check: 0 anomalies",
  "stream.pipe(encryptAES256()).pipe(sink);",
  "replica.commit(txId) // latency 8.4ms",
  "> service mesh handshake complete",
  "scheduler.tick(jobs.pending.length);",
];

const PIPELINE_STAGES = ["BUILD", "TEST", "SCAN", "DEPLOY"];

function hexToRgba(hex: string, alpha: number): string {
  const clean = hex.replace("#", "");
  const r = parseInt(clean.slice(0, 2), 16);
  const g = parseInt(clean.slice(2, 4), 16);
  const b = parseInt(clean.slice(4, 6), 16);
  return `rgba(${r}, ${g}, ${b}, ${Math.max(0, Math.min(1, alpha)).toFixed(4)})`;
}

function measurePolyline(pts: [number, number][]): number {
  let len = 0;
  for (let i = 1; i < pts.length; i++) {
    len += Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]);
  }
  return Math.max(1, len);
}

function samplePolyline(
  pts: [number, number][],
  totalLen: number,
  t: number
): [number, number] {
  const target = Math.max(0, Math.min(1, t)) * totalLen;
  let acc = 0;
  for (let i = 1; i < pts.length; i++) {
    const [x1, y1] = pts[i - 1];
    const [x2, y2] = pts[i];
    const seg = Math.hypot(x2 - x1, y2 - y1);
    if (acc + seg >= target || i === pts.length - 1) {
      const k = seg > 0 ? (target - acc) / seg : 0;
      return [x1 + (x2 - x1) * k, y1 + (y2 - y1) * k];
    }
    acc += seg;
  }
  return pts[pts.length - 1];
}

function chamferPoints(
  ax: number,
  ay: number,
  bx: number,
  by: number
): [number, number][] {
  const dx = bx - ax;
  const dy = by - ay;
  if (Math.abs(dx) < 12 || Math.abs(dy) < 12) {
    return [
      [ax, ay],
      [bx, by],
    ];
  }
  const diag = Math.min(Math.abs(dx), Math.abs(dy)) * 0.38;
  const sx = Math.sign(dx);
  const sy = Math.sign(dy);
  const midX = ax + (Math.abs(dx) - diag) * 0.5 * sx;
  return [
    [ax, ay],
    [midX, ay],
    [midX + diag * sx, ay + diag * sy],
    [midX + diag * sx, by],
    [bx, by],
  ];
}

/**
 * Compute smooth overlapping scene weight (0..1) for scene index `idx` out of 4
 * across normalized scroll progress `p` in [0, 1], with optional route start offset.
 */
function getSceneWeight(progress: number, idx: number, sceneOffset: number): number {
  const shifted = (progress * 3 + sceneOffset) % 4;
  // Circular distance on 0..4 ring for internal routes, linear clamp on home
  let dist = Math.abs(shifted - idx);
  if (sceneOffset > 0) {
    dist = Math.min(dist, 4 - dist);
  }
  if (dist >= 1) return 0;
  return 0.5 * (1 + Math.cos(dist * Math.PI));
}

function getRouteSceneOffset(pathname: string): number {
  if (pathname === "/") return 0;
  if (pathname.startsWith("/services")) return 1;
  if (pathname.startsWith("/solutions") || pathname.startsWith("/products")) return 3;
  if (pathname.startsWith("/technologies") || pathname.startsWith("/portfolio")) return 2;
  if (pathname.startsWith("/about") || pathname.startsWith("/industries")) return 1.5;
  if (pathname.startsWith("/insights") || pathname.startsWith("/careers")) return 2.5;
  return 0.5;
}

/**
 * Multi-Scene Scroll-Choreographed IT Operations Center Backdrop.
 *
 * Smoothly transitions across four distinct real-world IT Operations designs
 * as the user scrolls (and varies starting scene per route), with an adaptive
 * center readability veil so main headings, cards, and body text always remain
 * razor-sharp:
 *  - Scene 0: Live Code Running (RUNTIME // EXEC) & Server Ping Monitor (ICMP)
 *  - Scene 1: Network Connecting & Multi-Tier Packet Routing Topology
 *  - Scene 2: Live Operations Signals (TX/RX Oscilloscope & Throughput Spectrum)
 *  - Scene 3: CI/CD Deployment Pipelines & Cloud Container Orchestration Racks
 */
export function GlobalNetworkBackdrop() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const pathname = usePathname() || "/";
  const routeOffsetRef = useRef(0);

  useEffect(() => {
    routeOffsetRef.current = getRouteSceneOffset(pathname);
  }, [pathname]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const prefersReduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    let width = 0;
    let height = 0;
    let rafId = 0;
    let scrollY = 0;
    let smoothProgress = 0;
    let time = 0;
    let lastTime = performance.now();

    // --- Scene 0 State: Code Running + Server Ping ---
    let codeIdx = 6;
    let codeChars = 0;
    const codeLines: string[] = CODE_LINES.slice(0, 6);
    let handshakeT = 0;

    const pingHosts: PingHost[] = [
      {
        host: "srv-edge-01",
        baseMs: 11,
        currentMs: 11,
        history: [10, 12, 11, 13, 10, 11, 12, 11, 10, 12, 11, 12],
        timer: 0.2,
        interval: 1.55,
        ripple: 0.5,
        color: BRAND.royalBlue,
      },
      {
        host: "srv-core-02",
        baseMs: 16,
        currentMs: 16,
        history: [15, 17, 16, 18, 15, 16, 19, 15, 16, 17, 15, 16],
        timer: 0.7,
        interval: 1.85,
        ripple: 0,
        color: BRAND.deepTeal,
      },
      {
        host: "db-replica-01",
        baseMs: 8,
        currentMs: 8,
        history: [8, 9, 8, 7, 9, 8, 10, 8, 8, 9, 7, 8],
        timer: 1.15,
        interval: 1.35,
        ripple: 0,
        color: BRAND.tealGreen,
      },
      {
        host: "net-gw-04",
        baseMs: 21,
        currentMs: 21,
        history: [20, 22, 19, 23, 21, 20, 24, 21, 20, 22, 21, 20],
        timer: 0.45,
        interval: 2.1,
        ripple: 0,
        color: BRAND.emerald,
      },
    ];

    // --- Scene 1 State: Network Connecting Topology ---
    let topoNodes: TopologyNode[] = [];
    let topoLinks: TopologyLink[] = [];
    let netPackets: NetPacket[] = [];

    // --- Scene 2 State: Live Signals (Oscilloscope + Spectrum) ---
    const SCOPE_N = 96;
    const scopeTx: number[] = Array.from({ length: SCOPE_N }, (_, i) =>
      Math.sin(i * 0.2) * 0.28
    );
    const scopeRx: number[] = Array.from({ length: SCOPE_N }, (_, i) =>
      Math.cos(i * 0.14) * 0.22
    );
    let scopeAcc = 0;

    const SPEC_N = 28;
    const specVals: number[] = Array.from({ length: SPEC_N }, (_, i) =>
      0.24 + 0.44 * Math.abs(Math.sin(i * 0.38))
    );
    const specTargets: number[] = [...specVals];
    let specAcc = 0;

    // --- Scene 3 State: CI/CD Pipelines & Cloud Cluster ---
    const pipelineJobs: PipelineJob[] = [
      { lane: 0, progress: 0.12, width: 0.18, speed: 0.085, color: BRAND.royalBlue },
      { lane: 0, progress: 0.62, width: 0.14, speed: 0.085, color: BRAND.deepTeal },
      { lane: 1, progress: 0.34, width: 0.2, speed: 0.072, color: BRAND.tealGreen },
      { lane: 1, progress: 0.82, width: 0.15, speed: 0.072, color: BRAND.emerald },
      { lane: 2, progress: 0.2, width: 0.16, speed: 0.095, color: BRAND.indigo },
      { lane: 3, progress: 0.48, width: 0.22, speed: 0.068, color: BRAND.emerald },
    ];

    const buildGeometry = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      // Build Scene 1: Multi-tier Network Connecting Topology (outer-flank weighted)
      const cols = width < 820 ? [0.08, 0.34, 0.66, 0.92] : [0.045, 0.16, 0.34, 0.66, 0.84, 0.955];
      const rows = [0.18, 0.42, 0.66, 0.86];
      topoNodes = [];

      rows.forEach((rf, rIdx) => {
        cols.forEach((cf, cIdx) => {
          const stagger = cIdx % 2 === 1 ? 26 : 0;
          const isOuter = cIdx === 0 || cIdx === cols.length - 1;
          const isMid = cIdx === 1 || cIdx === cols.length - 2;
          topoNodes.push({
            x: cf * width,
            y: rf * height + stagger,
            tier: isOuter ? "edge" : isMid ? "router" : "core",
            color:
              cIdx < cols.length / 2
                ? rIdx % 2 === 0
                  ? BRAND.royalBlue
                  : BRAND.deepTeal
                : rIdx % 2 === 0
                  ? BRAND.tealGreen
                  : BRAND.emerald,
            ping: 0,
          });
        });
      });

      const colCount = cols.length;
      topoLinks = [];
      for (let r = 0; r < rows.length; r++) {
        for (let c = 0; c < colCount; c++) {
          const i = r * colCount + c;
          if (c + 1 < colCount) {
            const j = r * colCount + (c + 1);
            const pts = chamferPoints(
              topoNodes[i].x,
              topoNodes[i].y,
              topoNodes[j].x,
              topoNodes[j].y
            );
            topoLinks.push({
              from: i,
              to: j,
              points: pts,
              length: measurePolyline(pts),
              color: topoNodes[i].color,
            });
          }
          if (r + 1 < rows.length && (c === 0 || c === colCount - 1 || (r + c) % 2 === 0)) {
            const j = (r + 1) * colCount + c;
            const pts = chamferPoints(
              topoNodes[i].x,
              topoNodes[i].y,
              topoNodes[j].x,
              topoNodes[j].y
            );
            topoLinks.push({
              from: i,
              to: j,
              points: pts,
              length: measurePolyline(pts),
              color: topoNodes[i].color,
            });
          }
        }
      }

      const tags = ["SYN", "ACK", "TLS", "RPC", "DNS", "200"];
      const colors = [BRAND.royalBlue, BRAND.deepTeal, BRAND.tealGreen, BRAND.emerald];
      netPackets = [];
      const count = Math.min(22, Math.max(10, Math.floor(topoLinks.length * 0.5)));
      for (let k = 0; k < count; k++) {
        if (!topoLinks.length) break;
        netPackets.push({
          linkIdx: (k * 2) % topoLinks.length,
          t: (k * 0.19) % 1,
          speed: 0.14 + (k % 4) * 0.035,
          dir: k % 2 === 0 ? 1 : -1,
          color: colors[k % colors.length],
          tag: tags[k % tags.length],
        });
      }
    };

    // --- Shared Subtle Engineering Grid ---
    const drawBaseBlueprintGrid = () => {
      const step = 64;
      const offsetY = prefersReduced ? 0 : -((scrollY * 0.06) % step);

      ctx.strokeStyle = "rgba(10, 17, 32, 0.028)";
      ctx.lineWidth = 1;
      ctx.beginPath();
      for (let x = 0; x <= width; x += step) {
        ctx.moveTo(x + 0.5, 0);
        ctx.lineTo(x + 0.5, height);
      }
      for (let y = offsetY; y <= height; y += step) {
        ctx.moveTo(0, y + 0.5);
        ctx.lineTo(width, y + 0.5);
      }
      ctx.stroke();
    };

    // =========================================================================
    // SCENE 0: CODE RUNNING + SERVER PING + UPPER HANDSHAKE LINK
    // =========================================================================
    const drawScene0CodeAndPing = (dt: number, alpha: number) => {
      if (alpha <= 0.01) return;

      // Advance typing animation
      if (!prefersReduced) {
        const nextLine = CODE_LINES[codeIdx % CODE_LINES.length];
        codeChars += dt * 26;
        if (codeChars >= nextLine.length + 12) {
          codeLines.push(nextLine);
          if (codeLines.length > 6) codeLines.shift();
          codeIdx = (codeIdx + 1) % CODE_LINES.length;
          codeChars = 0;
        }
        handshakeT = (handshakeT + dt * 0.18) % 1;
      }

      // Advance server ping state
      pingHosts.forEach((h) => {
        if (!prefersReduced) {
          h.timer += dt;
          if (h.timer >= h.interval) {
            h.timer = 0;
            h.ripple = 1;
            const jitter = Math.round((Math.random() - 0.45) * 4);
            h.currentMs = Math.max(5, h.baseMs + jitter);
            h.history.push(h.currentMs);
            if (h.history.length > 12) h.history.shift();
          }
          if (h.ripple > 0) h.ripple = Math.max(0, h.ripple - dt * 1.1);
        }
      });

      if (width < 1024) return;

      ctx.save();
      ctx.globalAlpha = alpha;

      const margin = Math.max(24, Math.min(48, width * 0.028));
      const panelW = 224;
      const topY = Math.max(92, height * 0.13);
      const rightX = width - margin - panelW;

      // Subtle upper connecting bridge between Code Runner and Server Ping
      const bridgePts: [number, number][] = [
        [margin + panelW, topY + 28],
        [width * 0.34, topY + 28],
        [width * 0.37, topY + 10],
        [width * 0.63, topY + 10],
        [width * 0.66, topY + 28],
        [rightX, topY + 28],
      ];
      const bridgeLen = measurePolyline(bridgePts);

      const bridgeGrad = ctx.createLinearGradient(0, 0, width, 0);
      bridgeGrad.addColorStop(0, hexToRgba(BRAND.royalBlue, 0.24));
      bridgeGrad.addColorStop(0.32, hexToRgba(BRAND.deepTeal, 0.08));
      bridgeGrad.addColorStop(0.5, hexToRgba(BRAND.deepTeal, 0.05));
      bridgeGrad.addColorStop(0.68, hexToRgba(BRAND.tealGreen, 0.08));
      bridgeGrad.addColorStop(1, hexToRgba(BRAND.tealGreen, 0.24));

      ctx.strokeStyle = bridgeGrad;
      ctx.lineWidth = 1.1;
      ctx.beginPath();
      bridgePts.forEach(([px, py], i) => {
        if (i === 0) ctx.moveTo(px, py);
        else ctx.lineTo(px, py);
      });
      ctx.stroke();

      // Travelling handshake signal along upper bridge
      const [bx, by] = samplePolyline(bridgePts, bridgeLen, handshakeT);
      const [tx, ty] = samplePolyline(bridgePts, bridgeLen, Math.max(0, handshakeT - 0.08));
      const bGrad = ctx.createLinearGradient(bx, by, tx, ty);
      bGrad.addColorStop(0, hexToRgba(BRAND.royalBlue, 0.62));
      bGrad.addColorStop(1, hexToRgba(BRAND.royalBlue, 0));
      ctx.strokeStyle = bGrad;
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(bx, by);
      ctx.lineTo(tx, ty);
      ctx.stroke();

      // 1. Left Flank: Code Running Panel
      const codeH = 152;
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.fillRect(margin, topY, panelW, codeH);
      ctx.strokeStyle = hexToRgba(BRAND.royalBlue, 0.24);
      ctx.lineWidth = 1;
      ctx.strokeRect(margin + 0.5, topY + 0.5, panelW, codeH);

      ctx.beginPath();
      ctx.moveTo(margin, topY + 22);
      ctx.lineTo(margin + panelW, topY + 22);
      ctx.stroke();

      [BRAND.royalBlue, BRAND.deepTeal, BRAND.tealGreen].forEach((c, i) => {
        ctx.fillStyle = hexToRgba(c, 0.48);
        ctx.beginPath();
        ctx.arc(margin + 11 + i * 8.5, topY + 11, 2.1, 0, Math.PI * 2);
        ctx.fill();
      });

      ctx.font = '600 9px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = hexToRgba(BRAND.royalBlue, 0.54);
      ctx.fillText("RUNTIME // EXEC", margin + 40, topY + 14);

      ctx.font = '400 9.5px "JetBrains Mono", ui-monospace, monospace';
      const lineH = 16.5;
      codeLines.forEach((line, idx) => {
        const ly = topY + 40 + idx * lineH;
        const fade = 0.26 + (idx / 6) * 0.26;
        ctx.fillStyle =
          line.startsWith(">") || line.startsWith("$")
            ? hexToRgba(BRAND.tealGreen, fade + 0.08)
            : hexToRgba(BRAND.royalBlue, fade);
        const clipped = line.length > 31 ? `${line.slice(0, 30)}…` : line;
        ctx.fillText(clipped, margin + 10, ly);
      });

      const activeFull = CODE_LINES[codeIdx % CODE_LINES.length];
      const typed = activeFull.slice(0, Math.min(activeFull.length, Math.floor(codeChars)));
      const clippedTyped = typed.length > 29 ? typed.slice(0, 29) : typed;
      const activeY = topY + 40 + codeLines.length * lineH;
      ctx.fillStyle = hexToRgba(BRAND.ink, 0.5);
      ctx.fillText(clippedTyped, margin + 10, activeY);

      if (prefersReduced || Math.floor(time * 2.4) % 2 === 0) {
        const tw = ctx.measureText(clippedTyped).width;
        ctx.fillStyle = hexToRgba(BRAND.emerald, 0.72);
        ctx.fillRect(margin + 12 + tw, activeY - 8, 5, 9.5);
      }

      // 2. Right Flank: Server Ping Panel
      const pingH = 152;
      ctx.fillStyle = "rgba(255, 255, 255, 0.72)";
      ctx.fillRect(rightX, topY, panelW, pingH);
      ctx.strokeStyle = hexToRgba(BRAND.tealGreen, 0.26);
      ctx.lineWidth = 1;
      ctx.strokeRect(rightX + 0.5, topY + 0.5, panelW, pingH);

      ctx.beginPath();
      ctx.moveTo(rightX, topY + 22);
      ctx.lineTo(rightX + panelW, topY + 22);
      ctx.stroke();

      ctx.font = '600 9px "JetBrains Mono", ui-monospace, monospace';
      ctx.fillStyle = hexToRgba(BRAND.deepTeal, 0.56);
      ctx.fillText("SERVER PING // ICMP", rightX + 10, topY + 14);

      pingHosts.forEach((h, idx) => {
        const rowY = topY + 42 + idx * 29;
        const dotX = rightX + 16;
        const dotY = rowY - 3;

        if (h.ripple > 0) {
          const r = 3 + (1 - h.ripple) * 10;
          ctx.strokeStyle = hexToRgba(h.color, h.ripple * 0.55);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(dotX, dotY, r, 0, Math.PI * 2);
          ctx.stroke();
        }
        ctx.fillStyle = hexToRgba(h.color, 0.72);
        ctx.beginPath();
        ctx.arc(dotX, dotY, 2.3, 0, Math.PI * 2);
        ctx.fill();

        ctx.font = '500 9.5px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillStyle = hexToRgba(BRAND.ink, 0.52);
        ctx.fillText(h.host, rightX + 28, rowY);

        const histX = rightX + 118;
        h.history.forEach((ms, bIdx) => {
          const bh = Math.min(13, Math.max(3, (ms / 28) * 13));
          const isLatest = bIdx === h.history.length - 1;
          ctx.fillStyle = hexToRgba(h.color, isLatest ? 0.68 : 0.26);
          ctx.fillRect(histX + bIdx * 4.5, rowY - bh + 1, 2.8, bh);
        });

        ctx.font = '500 9px "JetBrains Mono", ui-monospace, monospace';
        ctx.fillStyle = hexToRgba(h.color, 0.64);
        ctx.fillText(`${h.currentMs}ms`, rightX + 178, rowY);
      });

      // 3. Mid-Flank Vertical Signal Spine Framing Left & Right (above hero bottom summary bar)
      const spineBottom = Math.min(height * 0.68, topY + 340);
      ctx.strokeStyle = hexToRgba(BRAND.royalBlue, 0.16);
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.moveTo(margin + 24, topY + codeH);
      ctx.lineTo(margin + 24, spineBottom);
      ctx.stroke();

      ctx.strokeStyle = hexToRgba(BRAND.tealGreen, 0.16);
      ctx.beginPath();
      ctx.moveTo(rightX + panelW - 24, topY + pingH);
      ctx.lineTo(rightX + panelW - 24, spineBottom);
      ctx.stroke();

      // Tiny vertical ping pulse gliding down each spine
      const spineP = (time * 0.28) % 1;
      const sy = topY + codeH + (spineBottom - (topY + codeH)) * spineP;
      ctx.fillStyle = hexToRgba(BRAND.royalBlue, 0.55);
      ctx.beginPath();
      ctx.arc(margin + 24, sy, 2.2, 0, Math.PI * 2);
      ctx.fill();

      const syR = topY + pingH + (spineBottom - (topY + pingH)) * (1 - spineP);
      ctx.fillStyle = hexToRgba(BRAND.tealGreen, 0.55);
      ctx.beginPath();
      ctx.arc(rightX + panelW - 24, syR, 2.2, 0, Math.PI * 2);
      ctx.fill();

      ctx.restore();
    };

    // =========================================================================
    // SCENE 1: NETWORK CONNECTING & PACKET ROUTING TOPOLOGY
    // =========================================================================
    const drawScene1NetworkRouting = (dt: number, alpha: number) => {
      if (alpha <= 0.01) return;

      ctx.save();
      ctx.globalAlpha = alpha;

      // 1. Chamfered fiber-optic links
      for (const link of topoLinks) {
        const pts = link.points;
        const midX = (pts[0][0] + pts[pts.length - 1][0]) * 0.5;
        const edgeWeight = 0.25 + Math.abs(midX / Math.max(1, width) - 0.5) * 1.5;

        ctx.strokeStyle = hexToRgba(link.color, 0.14 * edgeWeight);
        ctx.lineWidth = 1.15;
        ctx.beginPath();
        pts.forEach(([px, py], i) => {
          if (i === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
        });
        ctx.stroke();
      }

      // 2. Live routing packets with handshake dock ripples
      for (const p of netPackets) {
        const link = topoLinks[p.linkIdx];
        if (!link) continue;

        if (!prefersReduced) {
          p.t += p.speed * dt * p.dir;
          if (p.t >= 1 || p.t <= 0) {
            const arrived = p.t >= 1 ? link.to : link.from;
            if (topoNodes[arrived]) topoNodes[arrived].ping = 1;

            const neighbors = topoLinks
              .map((l, idx) => ({ l, idx }))
              .filter(({ l }) => l.from === arrived || l.to === arrived);

            if (neighbors.length > 0) {
              const pick = neighbors[Math.floor(Math.random() * neighbors.length)];
              p.linkIdx = pick.idx;
              if (pick.l.from === arrived) {
                p.dir = 1;
                p.t = 0.02;
              } else {
                p.dir = -1;
                p.t = 0.98;
              }
            } else {
              p.dir = p.dir === 1 ? -1 : 1;
              p.t = Math.max(0.02, Math.min(0.98, p.t));
            }
          }
        }

        const active = topoLinks[p.linkIdx];
        if (!active) continue;
        const [hx, hy] = samplePolyline(active.points, active.length, p.t);
        const [tx, ty] = samplePolyline(
          active.points,
          active.length,
          Math.max(0, Math.min(1, p.t - p.dir * 0.14))
        );
        const edgeW = 0.28 + Math.abs(hx / Math.max(1, width) - 0.5) * 1.44;

        const grad = ctx.createLinearGradient(hx, hy, tx, ty);
        grad.addColorStop(0, hexToRgba(p.color, 0.58 * edgeW));
        grad.addColorStop(1, hexToRgba(p.color, 0));

        ctx.strokeStyle = grad;
        ctx.lineWidth = 2.2;
        ctx.lineCap = "round";
        ctx.beginPath();
        ctx.moveTo(hx, hy);
        ctx.lineTo(tx, ty);
        ctx.stroke();

        ctx.fillStyle = hexToRgba(p.color, 0.78 * edgeW);
        ctx.beginPath();
        ctx.arc(hx, hy, 2.3, 0, Math.PI * 2);
        ctx.fill();

        if (width >= 1024 && Math.abs(hx / width - 0.5) > 0.34) {
          ctx.font = '500 8.5px "JetBrains Mono", ui-monospace, monospace';
          ctx.fillStyle = hexToRgba(p.color, 0.36);
          ctx.fillText(p.tag, hx + 6, hy - 5);
        }
      }

      // 3. Structured Edge Gateways & Switch Routers
      for (const n of topoNodes) {
        const edgeW = 0.26 + Math.abs(n.x / Math.max(1, width) - 0.5) * 1.48;

        if (!prefersReduced && n.ping > 0) {
          n.ping = Math.max(0, n.ping - dt * 1.25);
          const rr = 7 + (1 - n.ping) * 18;
          ctx.strokeStyle = hexToRgba(n.color, n.ping * 0.34 * edgeW);
          ctx.lineWidth = 1.1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, rr, 0, Math.PI * 2);
          ctx.stroke();
        }

        if (n.tier === "edge") {
          // Minimal server rack port block
          ctx.fillStyle = "#FFFFFF";
          ctx.strokeStyle = hexToRgba(n.color, 0.42 * edgeW);
          ctx.lineWidth = 1.15;
          ctx.beginPath();
          ctx.roundRect(n.x - 10, n.y - 13, 20, 26, 3);
          ctx.fill();
          ctx.stroke();
          for (let b = -6; b <= 6; b += 6) {
            ctx.strokeStyle = hexToRgba(n.color, 0.24 * edgeW);
            ctx.beginPath();
            ctx.moveTo(n.x - 6, n.y + b);
            ctx.lineTo(n.x + 2, n.y + b);
            ctx.stroke();
            ctx.fillStyle = hexToRgba(n.color, 0.55 * edgeW);
            ctx.beginPath();
            ctx.arc(n.x + 5.5, n.y + b, 1.2, 0, Math.PI * 2);
            ctx.fill();
          }
        } else if (n.tier === "router") {
          ctx.fillStyle = "#FFFFFF";
          ctx.strokeStyle = hexToRgba(n.color, 0.38 * edgeW);
          ctx.lineWidth = 1.15;
          ctx.fillRect(n.x - 6, n.y - 6, 12, 12);
          ctx.strokeRect(n.x - 6, n.y - 6, 12, 12);
          ctx.fillStyle = hexToRgba(n.color, 0.58 * edgeW);
          ctx.fillRect(n.x - 2, n.y - 2, 4, 4);
        } else {
          ctx.strokeStyle = hexToRgba(n.color, 0.22 * edgeW);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4, 0, Math.PI * 2);
          ctx.stroke();
        }
      }

      ctx.restore();
    };

    // =========================================================================
    // SCENE 2: LIVE OPERATIONS SIGNALS (OSCILLOSCOPE + SPECTRUM BARS)
    // =========================================================================
    const drawScene2Signals = (dt: number, alpha: number) => {
      if (alpha <= 0.01) return;

      if (!prefersReduced) {
        scopeAcc += dt;
        if (scopeAcc >= 0.048) {
          scopeAcc = 0;
          const cycle = (time * 1.5) % (Math.PI * 2);
          const spike =
            cycle > 0.25 && cycle < 0.65
              ? Math.sin(((cycle - 0.25) / 0.4) * Math.PI) * 0.88
              : cycle >= 0.65 && cycle < 0.88
                ? -Math.sin(((cycle - 0.65) / 0.23) * Math.PI) * 0.4
                : 0;
          const txVal = spike + Math.sin(time * 4.8) * 0.14 + Math.cos(time * 10.2) * 0.06;
          const rxVal = Math.sin(time * 2.7 + 0.9) * 0.36 + Math.cos(time * 5.8) * 0.12;
          scopeTx.push(Math.max(-0.95, Math.min(0.95, txVal)));
          if (scopeTx.length > SCOPE_N) scopeTx.shift();
          scopeRx.push(Math.max(-0.95, Math.min(0.95, rxVal)));
          if (scopeRx.length > SCOPE_N) scopeRx.shift();
        }

        specAcc += dt;
        if (specAcc >= 0.28) {
          specAcc = 0;
          for (let i = 0; i < SPEC_N; i++) {
            specTargets[i] = Math.max(
              0.12,
              Math.min(0.95, 0.35 + 0.34 * Math.sin(time * 1.3 + i * 0.4) + 0.24 * Math.random())
            );
          }
        }
        for (let i = 0; i < SPEC_N; i++) {
          specVals[i] += (specTargets[i] - specVals[i]) * Math.min(1, dt * 6);
        }
      }

      ctx.save();
      ctx.globalAlpha = alpha;

      // 1. Wide architectural oscilloscope bands spanning top & bottom margins
      const bands = [
        { yCenter: height * 0.24, data: scopeTx, color: BRAND.royalBlue, label: "SIGNAL // TX CARRIER" },
        { yCenter: height * 0.76, data: scopeRx, color: BRAND.tealGreen, label: "SIGNAL // RX TELEMETRY" },
      ];

      bands.forEach((b) => {
        // Calibrated baseline rule
        ctx.strokeStyle = hexToRgba(b.color, 0.1);
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(0, b.yCenter);
        ctx.lineTo(width, b.yCenter);
        ctx.stroke();

        // Waveform curve with strong flanks and subtle center
        const strokeGrad = ctx.createLinearGradient(0, 0, width, 0);
        strokeGrad.addColorStop(0, hexToRgba(b.color, 0.44));
        strokeGrad.addColorStop(0.22, hexToRgba(b.color, 0.24));
        strokeGrad.addColorStop(0.5, hexToRgba(b.color, 0.08));
        strokeGrad.addColorStop(0.78, hexToRgba(b.color, 0.24));
        strokeGrad.addColorStop(1, hexToRgba(b.color, 0.44));

        ctx.strokeStyle = strokeGrad;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        let lastX = 0;
        let lastY = b.yCenter;
        b.data.forEach((v, idx) => {
          const px = (idx / (SCOPE_N - 1)) * width;
          const py = b.yCenter - v * 42;
          if (idx === 0) ctx.moveTo(px, py);
          else ctx.lineTo(px, py);
          lastX = px;
          lastY = py;
        });
        ctx.stroke();

        // Leading signal head
        ctx.fillStyle = hexToRgba(b.color, 0.65);
        ctx.beginPath();
        ctx.arc(lastX - 6, lastY, 2.5, 0, Math.PI * 2);
        ctx.fill();

        if (width >= 1024) {
          ctx.font = '600 8.5px "JetBrains Mono", ui-monospace, monospace';
          ctx.fillStyle = hexToRgba(b.color, 0.42);
          ctx.fillText(b.label, 28, b.yCenter - 36);
        }
      });

      // 2. Vertical side spectrum frequency equalizers along left & right outer edges
      if (width >= 1024) {
        const barAreaTop = height * 0.34;
        const barAreaH = height * 0.32;
        const stepY = barAreaH / SPEC_N;

        for (let i = 0; i < SPEC_N; i++) {
          const v = specVals[i];
          const barLen = 14 + v * 58;
          const y = barAreaTop + i * stepY;

          // Left frequency meter
          ctx.fillStyle = hexToRgba(BRAND.royalBlue, 0.16 + v * 0.18);
          ctx.fillRect(16, y, barLen, Math.max(2.5, stepY - 4));
          ctx.fillStyle = hexToRgba(BRAND.royalBlue, 0.5);
          ctx.fillRect(16 + barLen + 2, y, 2.5, Math.max(2.5, stepY - 4));

          // Right frequency meter (mirrored)
          const vR = specVals[(i + 9) % SPEC_N];
          const barLenR = 14 + vR * 58;
          ctx.fillStyle = hexToRgba(BRAND.emerald, 0.16 + vR * 0.18);
          ctx.fillRect(width - 16 - barLenR, y, barLenR, Math.max(2.5, stepY - 4));
          ctx.fillStyle = hexToRgba(BRAND.emerald, 0.5);
          ctx.fillRect(width - 16 - barLenR - 4.5, y, 2.5, Math.max(2.5, stepY - 4));
        }
      }

      ctx.restore();
    };

    // =========================================================================
    // SCENE 3: CI/CD DEPLOYMENT PIPELINES & CLOUD CLUSTER ORCHESTRATION
    // =========================================================================
    const drawScene3Pipelines = (dt: number, alpha: number) => {
      if (alpha <= 0.01) return;

      if (!prefersReduced) {
        for (const job of pipelineJobs) {
          job.progress += job.speed * dt;
          if (job.progress > 1.2) job.progress = -0.2;
        }
      }

      ctx.save();
      ctx.globalAlpha = alpha;

      const laneYFracs = [0.2, 0.38, 0.62, 0.8];
      const laneColors = [BRAND.royalBlue, BRAND.deepTeal, BRAND.tealGreen, BRAND.emerald];

      // 1. Horizontal CI/CD stage rails across the viewport
      laneYFracs.forEach((yf, idx) => {
        const y = yf * height;
        const c = laneColors[idx];

        const railGrad = ctx.createLinearGradient(0, 0, width, 0);
        railGrad.addColorStop(0, hexToRgba(c, 0.24));
        railGrad.addColorStop(0.25, hexToRgba(c, 0.08));
        railGrad.addColorStop(0.5, hexToRgba(c, 0.05));
        railGrad.addColorStop(0.75, hexToRgba(c, 0.08));
        railGrad.addColorStop(1, hexToRgba(c, 0.24));

        ctx.strokeStyle = railGrad;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(24, y - 4);
        ctx.lineTo(width - 24, y - 4);
        ctx.moveTo(24, y + 4);
        ctx.lineTo(width - 24, y + 4);
        ctx.stroke();

        // Stage gate ticks on left and right margins
        if (width >= 1024) {
          const stageFracs = [0.04, 0.11, 0.89, 0.96];
          stageFracs.forEach((sf, sIdx) => {
            const sx = sf * width;
            ctx.strokeStyle = hexToRgba(c, 0.32);
            ctx.beginPath();
            ctx.moveTo(sx, y - 9);
            ctx.lineTo(sx, y + 9);
            ctx.stroke();

            if (idx === 0) {
              ctx.font = '600 8px "JetBrains Mono", ui-monospace, monospace';
              ctx.fillStyle = hexToRgba(c, 0.42);
              ctx.fillText(PIPELINE_STAGES[sIdx], sx - 12, y - 14);
            }
          });
        }
      });

      // 2. Smooth sliding CI/CD execution bars along each lane
      for (const job of pipelineJobs) {
        const y = laneYFracs[job.lane] * height;
        const x1 = (job.progress - job.width * 0.5) * width;
        const x2 = (job.progress + job.width * 0.5) * width;
        const clampedL = Math.max(24, x1);
        const clampedR = Math.min(width - 24, x2);
        const w = clampedR - clampedL;
        if (w <= 4) continue;

        const centerX = (clampedL + clampedR) * 0.5;
        const edgeW = 0.25 + Math.abs(centerX / Math.max(1, width) - 0.5) * 1.5;

        const barGrad = ctx.createLinearGradient(clampedL, y, clampedR, y);
        barGrad.addColorStop(0, hexToRgba(job.color, 0));
        barGrad.addColorStop(0.5, hexToRgba(job.color, 0.36 * edgeW));
        barGrad.addColorStop(1, hexToRgba(job.color, 0));

        ctx.fillStyle = barGrad;
        ctx.beginPath();
        ctx.roundRect(clampedL, y - 2.5, w, 5, 2.5);
        ctx.fill();
      }

      // 3. Outer-flank Cloud Container Rollout Blocks (Left & Right Columns)
      if (width >= 1024) {
        const leftColX = 28;
        const rightColX = width - 84;
        const blockRows = 5;
        for (let r = 0; r < blockRows; r++) {
          const by = height * 0.25 + r * 68;
          const phaseL = prefersReduced ? 0.5 : 0.5 + 0.5 * Math.sin(time * 1.4 + r * 0.9);
          const phaseR = prefersReduced ? 0.5 : 0.5 + 0.5 * Math.cos(time * 1.3 + r * 1.1);

          // Left cluster pod
          ctx.fillStyle = hexToRgba(BRAND.royalBlue, 0.04 + phaseL * 0.05);
          ctx.strokeStyle = hexToRgba(BRAND.royalBlue, 0.22 + phaseL * 0.14);
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(leftColX, by, 56, 32, 4);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = hexToRgba(BRAND.tealGreen, 0.3 + phaseL * 0.45);
          ctx.fillRect(leftColX + 8, by + 13, 28 * (0.4 + phaseL * 0.6), 4);

          // Right cluster pod
          ctx.fillStyle = hexToRgba(BRAND.emerald, 0.04 + phaseR * 0.05);
          ctx.strokeStyle = hexToRgba(BRAND.emerald, 0.22 + phaseR * 0.14);
          ctx.beginPath();
          ctx.roundRect(rightColX, by, 56, 32, 4);
          ctx.fill();
          ctx.stroke();

          ctx.fillStyle = hexToRgba(BRAND.royalBlue, 0.3 + phaseR * 0.45);
          ctx.fillRect(rightColX + 8, by + 13, 28 * (0.4 + phaseR * 0.6), 4);
        }
      }

      ctx.restore();
    };

    // --- Adaptive Center Readability Veil ---
    // Keeps outer IT Operations margins crisp while guaranteeing 100% text contrast in the center
    const drawReadabilityVeil = () => {
      const veil = ctx.createLinearGradient(0, 0, width, 0);
      if (width >= 1024) {
        veil.addColorStop(0, "rgba(255, 255, 255, 0)");
        veil.addColorStop(0.15, "rgba(255, 255, 255, 0.12)");
        veil.addColorStop(0.28, "rgba(255, 255, 255, 0.62)");
        veil.addColorStop(0.5, "rgba(255, 255, 255, 0.72)");
        veil.addColorStop(0.72, "rgba(255, 255, 255, 0.62)");
        veil.addColorStop(0.85, "rgba(255, 255, 255, 0.12)");
        veil.addColorStop(1, "rgba(255, 255, 255, 0)");
      } else {
        veil.addColorStop(0, "rgba(255, 255, 255, 0.35)");
        veil.addColorStop(0.5, "rgba(255, 255, 255, 0.78)");
        veil.addColorStop(1, "rgba(255, 255, 255, 0.35)");
      }
      ctx.fillStyle = veil;
      ctx.fillRect(0, 0, width, height);
    };

    const render = (now: number) => {
      const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
      lastTime = now;
      if (!prefersReduced) {
        time += dt;
      }

      // Smoothly interpolate normalized scroll progress across the full document height
      const maxScroll = Math.max(
        1,
        document.documentElement.scrollHeight - window.innerHeight
      );
      const targetProgress = Math.max(0, Math.min(1, scrollY / maxScroll));
      smoothProgress += (targetProgress - smoothProgress) * Math.min(1, dt * 8);

      const offset = routeOffsetRef.current;
      const w0 = getSceneWeight(smoothProgress, 0, offset);
      const w1 = getSceneWeight(smoothProgress, 1, offset);
      const w2 = getSceneWeight(smoothProgress, 2, offset);
      const w3 = getSceneWeight(smoothProgress, 3, offset);

      ctx.clearRect(0, 0, width, height);

      drawBaseBlueprintGrid();
      drawScene0CodeAndPing(dt, w0);
      drawScene1NetworkRouting(dt, w1);
      drawScene2Signals(dt, w2);
      drawScene3Pipelines(dt, w3);
      drawReadabilityVeil();

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    buildGeometry();
    onScroll();
    render(performance.now());

    window.addEventListener("resize", buildGeometry);
    window.addEventListener("scroll", onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", buildGeometry);
      window.removeEventListener("scroll", onScroll);
    };
  }, []);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden bg-white"
    >
      <canvas ref={canvasRef} className="h-full w-full" />
    </div>
  );
}
