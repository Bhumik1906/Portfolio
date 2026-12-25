"use client";

import { useEffect, useRef } from "react";

interface Vec3 {
  x: number;
  y: number;
  z: number;
}

export default function Hero3DField() {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = canvas.clientWidth || window.innerWidth;
    let height = canvas.clientHeight || 720;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    const resize = () => {
      width = canvas.clientWidth || window.innerWidth;
      height = canvas.clientHeight || 720;
      canvas.width = Math.floor(width * dpr);
      canvas.height = Math.floor(height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    resize();

    // Geodesic icosahedron wireframe
    const phi = (1 + Math.sqrt(5)) / 2;
    const raw: Vec3[] = [
      { x: -1, y: phi, z: 0 }, { x: 1, y: phi, z: 0 },
      { x: -1, y: -phi, z: 0 }, { x: 1, y: -phi, z: 0 },
      { x: 0, y: -1, z: phi }, { x: 0, y: 1, z: phi },
      { x: 0, y: -1, z: -phi }, { x: 0, y: 1, z: -phi },
      { x: phi, y: 0, z: -1 }, { x: phi, y: 0, z: 1 },
      { x: -phi, y: 0, z: -1 }, { x: -phi, y: 0, z: 1 },
    ];
    const vertices = raw.map((v) => {
      const len = Math.hypot(v.x, v.y, v.z);
      return { x: v.x / len, y: v.y / len, z: v.z / len };
    });

    const edges: [number, number][] = [];
    for (let i = 0; i < vertices.length; i++) {
      for (let j = i + 1; j < vertices.length; j++) {
        const d = Math.hypot(
          vertices[i].x - vertices[j].x,
          vertices[i].y - vertices[j].y,
          vertices[i].z - vertices[j].z
        );
        if (d < 1.15) edges.push([i, j]);
      }
    }

    // Orbiting depth dust
    const dust: Vec3[] = Array.from({ length: 70 }, (_, i) => ({
      x: Math.sin(i * 12.9898) * 2.4,
      y: Math.cos(i * 78.233) * 1.35,
      z: Math.sin(i * 39.425) * 1.8,
    }));

    let mx = 0;
    let my = 0;
    let targetMx = 0;
    let targetMy = 0;
    let t = 0;
    let rafId = 0;

    const onMove = (e: PointerEvent) => {
      targetMx = (e.clientX / window.innerWidth - 0.5) * 1.1;
      targetMy = (e.clientY / window.innerHeight - 0.5) * 0.85;
    };

    const project = (
      v: Vec3,
      rx: number,
      ry: number,
      cx: number,
      cy: number,
      scale: number
    ) => {
      const x1 = v.x * Math.cos(ry) - v.z * Math.sin(ry);
      const z1 = v.x * Math.sin(ry) + v.z * Math.cos(ry);
      const y2 = v.y * Math.cos(rx) - z1 * Math.sin(rx);
      const z2 = v.y * Math.sin(rx) + z1 * Math.cos(rx);
      const fov = 3.1;
      const p = fov / (fov + z2 + 1.1);
      return { x: cx + x1 * scale * p, y: cy + y2 * scale * p, p };
    };

    const draw = () => {
      ctx.clearRect(0, 0, width, height);

      if (!reduced) t += 0.004;
      mx += (targetMx - mx) * 0.055;
      my += (targetMy - my) * 0.055;

      // Soft warm spotlight bloom behind polyhedron
      const cx = width > 1024 ? width * 0.74 : width * 0.5;
      const cy = width > 1024 ? height * 0.48 : height * 0.36;
      const grad = ctx.createRadialGradient(cx, cy, 10, cx, cy, Math.max(width, height) * 0.55);
      grad.addColorStop(0, "rgba(226, 184, 107, 0.14)");
      grad.addColorStop(0.5, "rgba(226, 184, 107, 0.03)");
      grad.addColorStop(1, "rgba(7, 8, 10, 0)");
      ctx.fillStyle = grad;
      ctx.fillRect(0, 0, width, height);

      // Perspective horizon grid lines (bottom fade)
      const gridTop = height * 0.62;
      ctx.strokeStyle = "rgba(244, 241, 234, 0.045)";
      ctx.lineWidth = 1;
      for (let i = 0; i <= 8; i++) {
        const y = gridTop + Math.pow(i / 8, 1.8) * (height - gridTop);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      const vanishX = width * 0.5 + mx * 60;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(vanishX + i * 24, gridTop);
        ctx.lineTo(vanishX + i * 190, height);
        ctx.stroke();
      }

      // Inner + Outer 3D wireframes
      const scale = Math.min(width, height) * (width > 1024 ? 0.5 : 0.38);
      const ry = t + mx;
      const rx = 0.28 + my * 0.7 + Math.sin(t * 0.7) * 0.1;

      const projOuter = vertices.map((v) => project(v, rx, ry, cx, cy, scale));
      const projInner = vertices.map((v) =>
        project(v, -rx * 0.8, -ry * 1.15, cx, cy, scale * 0.56)
      );

      for (const [a, b] of edges) {
        const pa = projOuter[a];
        const pb = projOuter[b];
        const alpha = Math.max(0.08, Math.min(0.42, (pa.p + pb.p) * 0.2));
        ctx.beginPath();
        ctx.moveTo(pa.x, pa.y);
        ctx.lineTo(pb.x, pb.y);
        ctx.strokeStyle = `rgba(226, 184, 107, ${alpha})`;
        ctx.lineWidth = 1.15;
        ctx.stroke();

        const ia = projInner[a];
        const ib = projInner[b];
        ctx.beginPath();
        ctx.moveTo(ia.x, ia.y);
        ctx.lineTo(ib.x, ib.y);
        ctx.strokeStyle = `rgba(244, 241, 234, ${alpha * 0.45})`;
        ctx.lineWidth = 0.75;
        ctx.stroke();
      }

      for (const p of projOuter) {
        ctx.beginPath();
        ctx.arc(p.x, p.y, Math.max(2, p.p * 4), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(226, 184, 107, ${Math.min(0.85, p.p * 0.65)})`;
        ctx.fill();
      }

      for (let i = 0; i < dust.length; i++) {
        const dp = project(
          dust[i],
          rx * 0.35,
          ry * 0.45 + i * 0.02,
          cx,
          cy,
          scale * 1.32
        );
        ctx.beginPath();
        ctx.arc(dp.x, dp.y, Math.max(0.8, dp.p * 1.9), 0, Math.PI * 2);
        ctx.fillStyle = `rgba(244, 241, 234, ${Math.min(0.32, dp.p * 0.2)})`;
        ctx.fill();
      }

      if (!reduced) rafId = requestAnimationFrame(draw);
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("resize", resize);
    draw();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none"
    />
  );
}
