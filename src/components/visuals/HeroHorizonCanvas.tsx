"use client";

import { useEffect, useRef } from "react";

/**
 * Full-width 3D-projected undulating architectural perspective wave field
 * rendered seamlessly onto a pure white hero canvas in Cyberduce brand hues
 * (Royal Blue -> Deep Teal -> Emerald Green). Reacts smoothly to pointer movement.
 */
export function HeroHorizonCanvas() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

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
    let time = 0;
    const pointer = { x: 0.5, y: 0.5, targetX: 0.5, targetY: 0.5 };

    const COLS = 44;
    const ROWS = 18;

    const lerpColor = (t: number) => {
      // Smoothly interpolate #083183 -> #0C556D -> #309A5F
      const clamped = Math.max(0, Math.min(1, t));
      let r: number;
      let g: number;
      let b: number;
      if (clamped < 0.5) {
        const k = clamped * 2;
        r = Math.round(8 + (12 - 8) * k);
        g = Math.round(49 + (85 - 49) * k);
        b = Math.round(131 + (109 - 131) * k);
      } else {
        const k = (clamped - 0.5) * 2;
        r = Math.round(12 + (48 - 12) * k);
        g = Math.round(85 + (154 - 85) * k);
        b = Math.round(109 + (95 - 109) * k);
      }
      return `${r}, ${g}, ${b}`;
    };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      width = rect.width;
      height = rect.height;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const render = () => {
      ctx.clearRect(0, 0, width, height);

      if (!prefersReduced) {
        time += 0.016;
      }

      pointer.x += (pointer.targetX - pointer.x) * 0.05;
      pointer.y += (pointer.targetY - pointer.y) * 0.05;

      const cx = width * 0.5;
      const horizonY = height * 0.06;
      const fov = Math.min(width * 0.72, 860);
      const tiltShiftX = (pointer.x - 0.5) * 55;
      const tiltShiftY = (pointer.y - 0.5) * 22;

      const grid: { sx: number; sy: number; depth: number; colorRgb: string }[][] = [];

      for (let r = 0; r < ROWS; r++) {
        const rowPts: { sx: number; sy: number; depth: number; colorRgb: string }[] = [];
        const rz = 1.15 + (r / (ROWS - 1)) * 4.4; // depth into screen
        const depthFade = 1 - r / (ROWS - 1); // 1 near front, 0 near far horizon

        for (let c = 0; c < COLS; c++) {
          const normX = c / (COLS - 1); // 0..1 across width
          const worldX = (normX - 0.5) * 7.2;

          // Layered harmonic wave + gentle pointer elevation ripple
          const dxMouse = normX - pointer.x;
          const dzMouse = r / ROWS - pointer.y;
          const mouseDist = Math.hypot(dxMouse * 1.8, dzMouse);
          const mouseLift = Math.exp(-mouseDist * mouseDist * 7) * 0.24;

          const waveY =
            Math.sin(worldX * 1.35 + time * 1.15 + r * 0.28) * 0.17 +
            Math.cos(worldX * 0.75 - time * 0.8 + r * 0.42) * 0.13 +
            mouseLift;

          const worldY = 0.78 - waveY;

          const scale = fov / (rz * 220);
          const sx = cx + worldX * 165 * scale + tiltShiftX * (1 - depthFade * 0.6);
          const sy = horizonY + worldY * 145 * scale + tiltShiftY * (1 - depthFade * 0.5);

          rowPts.push({
            sx,
            sy,
            depth: depthFade,
            colorRgb: lerpColor(normX),
          });
        }
        grid.push(rowPts);
      }

      // Draw crisp perspective horizontal wave curves (back-to-front)
      for (let r = ROWS - 1; r >= 0; r--) {
        const row = grid[r];
        const depth = row[0].depth;
        const lineAlpha = 0.04 + depth * 0.22;

        const grad = ctx.createLinearGradient(0, 0, width, 0);
        grad.addColorStop(0, `rgba(8, 49, 131, 0)`);
        grad.addColorStop(0.18, `rgba(8, 49, 131, ${lineAlpha})`);
        grad.addColorStop(0.5, `rgba(12, 85, 109, ${lineAlpha * 1.15})`);
        grad.addColorStop(0.82, `rgba(48, 154, 95, ${lineAlpha})`);
        grad.addColorStop(1, `rgba(48, 154, 95, 0)`);

        ctx.beginPath();
        for (let c = 0; c < COLS; c++) {
          const p = row[c];
          if (c === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = grad;
        ctx.lineWidth = 0.8 + depth * 0.65;
        ctx.stroke();
      }

      // Draw subtle longitudinal ribs every 4 columns for architectural depth
      for (let c = 2; c < COLS - 2; c += 4) {
        const normX = c / (COLS - 1);
        const edgeFade = Math.sin(normX * Math.PI);
        ctx.beginPath();
        for (let r = 0; r < ROWS; r++) {
          const p = grid[r][c];
          if (r === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = `rgba(${lerpColor(normX)}, ${0.07 * edgeFade})`;
        ctx.lineWidth = 0.8;
        ctx.stroke();
      }

      // Draw crisp glowing coordinate nodes across the wave crest
      for (let r = ROWS - 1; r >= 0; r--) {
        const row = grid[r];
        for (let c = 1; c < COLS - 1; c++) {
          const p = row[c];
          const edgeFade = Math.sin((c / (COLS - 1)) * Math.PI);
          const alpha = (0.08 + p.depth * 0.52) * edgeFade;
          const radius = 0.9 + p.depth * 1.5;

          ctx.fillStyle = `rgba(${p.colorRgb}, ${alpha})`;
          ctx.beginPath();
          ctx.arc(p.sx, p.sy, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!prefersReduced) {
        rafId = requestAnimationFrame(render);
      }
    };

    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (rect.width > 0 && rect.height > 0) {
        pointer.targetX = Math.max(0, Math.min(1, (e.clientX - rect.left) / rect.width));
        pointer.targetY = Math.max(0, Math.min(1, (e.clientY - rect.top) / rect.height));
      }
    };

    resize();
    render();

    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointerMove, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointerMove);
    };
  }, []);

  return (
    <div className="relative h-[180px] w-full overflow-hidden sm:h-[210px] lg:h-[235px]">
      <canvas
        ref={canvasRef}
        aria-hidden="true"
        className="h-full w-full"
      />
      {/* Seamless pure-white edge blending */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-10 bg-gradient-to-b from-white to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-12 bg-gradient-to-t from-white to-transparent"
      />
    </div>
  );
}
