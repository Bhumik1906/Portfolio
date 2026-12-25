"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { DisciplineId } from "@/data/personal";
import { usePerformance } from "@/components/performance/PerformanceContext";
import { useTheme } from "@/components/effects/ThemeContext";

interface SignatureSculptureProps {
  discipline: DisciplineId;
}

const DISCIPLINE_CONFIG: Record<
  DisciplineId,
  {
    outerScale: number;
    innerScale: number;
    wireOpacity: number;
    particleSpread: number;
    rotSpeed: number;
    knotDistort: number;
  }
> = {
  engineering: {
    outerScale: 1.0,
    innerScale: 0.62,
    wireOpacity: 0.55,
    particleSpread: 1.0,
    rotSpeed: 0.22,
    knotDistort: 1.0,
  },
  finance: {
    outerScale: 0.92,
    innerScale: 0.78,
    wireOpacity: 0.65,
    particleSpread: 0.72,
    rotSpeed: 0.14,
    knotDistort: 0.6,
  },
  business: {
    outerScale: 1.08,
    innerScale: 0.54,
    wireOpacity: 0.5,
    particleSpread: 0.86,
    rotSpeed: 0.18,
    knotDistort: 0.85,
  },
  creativity: {
    outerScale: 1.04,
    innerScale: 0.72,
    wireOpacity: 0.42,
    particleSpread: 1.28,
    rotSpeed: 0.3,
    knotDistort: 1.35,
  },
};

function StaticFallback({ discipline }: { discipline: DisciplineId }) {
  return (
    <div
      className="w-full h-full flex items-center justify-center"
      aria-hidden="true"
    >
      <svg
        viewBox="0 0 320 320"
        className="w-[82%] max-w-[360px] h-auto opacity-85"
      >
        <defs>
          <radialGradient id="sculptureGlow" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.24" />
            <stop offset="100%" stopColor="var(--accent)" stopOpacity="0" />
          </radialGradient>
        </defs>
        <circle cx="160" cy="160" r="140" fill="url(#sculptureGlow)" />
        <circle
          cx="160"
          cy="160"
          r="108"
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1"
          strokeDasharray="4 6"
          opacity="0.55"
        />
        <polygon
          points="160,46 259,103 259,217 160,274 61,217 61,103"
          fill="none"
          stroke="var(--ink)"
          strokeWidth="1.2"
          opacity="0.35"
        />
        <ellipse
          cx="160"
          cy="160"
          rx="116"
          ry="44"
          transform={
            discipline === "finance"
              ? "rotate(0 160 160)"
              : discipline === "business"
              ? "rotate(45 160 160)"
              : discipline === "creativity"
              ? "rotate(-35 160 160)"
              : "rotate(22 160 160)"
          }
          fill="none"
          stroke="var(--accent)"
          strokeWidth="1.2"
          opacity="0.7"
        />
        <circle cx="160" cy="160" r="24" fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth="1.2" />
        <circle cx="160" cy="160" r="4" fill="var(--accent)" />
      </svg>
    </div>
  );
}

export default function SignatureSculpture({
  discipline,
}: SignatureSculptureProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const disciplineRef = useRef<DisciplineId>(discipline);
  const [contextLost, setContextLost] = useState(false);
  const { effectiveTier, webglSupported, isTabVisible } = usePerformance();
  const { theme } = useTheme();
  const themeRef = useRef(theme);
  const tabVisibleRef = useRef(isTabVisible);

  useEffect(() => {
    disciplineRef.current = discipline;
  }, [discipline]);

  useEffect(() => {
    themeRef.current = theme;
  }, [theme]);

  useEffect(() => {
    tabVisibleRef.current = isTabVisible;
  }, [isTabVisible]);

  const shouldRenderWebGL =
    webglSupported && effectiveTier !== "minimal" && !contextLost;

  useEffect(() => {
    if (!shouldRenderWebGL) return;
    const container = containerRef.current;
    if (!container) return;

    const width = container.clientWidth || 420;
    const height = container.clientHeight || 420;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, width / height, 0.1, 100);
    camera.position.set(0, 0, 5.4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: effectiveTier === "ultra",
        alpha: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const dprCap = effectiveTier === "ultra" ? 2 : effectiveTier === "balanced" ? 1.5 : 1;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, dprCap));
    renderer.setSize(width, height);
    renderer.setClearColor(0x000000, 0);
    container.appendChild(renderer.domElement);

    const onContextLost = (e: Event) => {
      e.preventDefault();
      setContextLost(true);
    };
    renderer.domElement.addEventListener("webglcontextlost", onContextLost);

    // Lighting
    const ambient = new THREE.AmbientLight(0xffffff, 0.65);
    scene.add(ambient);
    const keyLight = new THREE.DirectionalLight(0x5ea3ff, 2.2);
    keyLight.position.set(4, 3, 5);
    scene.add(keyLight);
    const rimLight = new THREE.DirectionalLight(0xf4f4f6, 1.1);
    rimLight.position.set(-4, -2, -3);
    scene.add(rimLight);

    // Central group
    const group = new THREE.Group();
    scene.add(group);

    // 1. Sculptural torus-knot core (metallic)
    const segU = effectiveTier === "ultra" ? 128 : effectiveTier === "balanced" ? 84 : 48;
    const segV = effectiveTier === "ultra" ? 20 : 12;
    const knotGeo = new THREE.TorusKnotGeometry(0.92, 0.24, segU, segV, 2, 3);
    const knotMat = new THREE.MeshStandardMaterial({
      color: themeRef.current === "dark" ? 0x1e2636 : 0xdde5f2,
      metalness: 0.78,
      roughness: 0.26,
      wireframe: effectiveTier === "lite",
    });
    const knotMesh = new THREE.Mesh(knotGeo, knotMat);
    group.add(knotMesh);

    // 2. Geodesic lattice cage
    const cageGeo = new THREE.IcosahedronGeometry(1.62, effectiveTier === "lite" ? 0 : 1);
    const cageWireGeo = new THREE.WireframeGeometry(cageGeo);
    const cageMat = new THREE.LineBasicMaterial({
      color: themeRef.current === "dark" ? 0x5ea3ff : 0x1d56b8,
      transparent: true,
      opacity: 0.35,
    });
    const cage = new THREE.LineSegments(cageWireGeo, cageMat);
    group.add(cage);

    // 3. Precision orbital ring
    const ringGeo = new THREE.TorusGeometry(2.05, 0.012, 8, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: themeRef.current === "dark" ? 0xf4f4f6 : 0x0e1117,
      transparent: true,
      opacity: 0.22,
    });
    const ring = new THREE.Mesh(ringGeo, ringMat);
    ring.rotation.x = Math.PI * 0.42;
    group.add(ring);

    // 4. Bounded ambient node particles
    const particleCount = effectiveTier === "ultra" ? 160 : effectiveTier === "balanced" ? 90 : 36;
    const basePositions = new Float32Array(particleCount * 3);
    const currentPositions = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount; i++) {
      const r = 1.9 + ((i * 73) % 100) / 100 * 0.9;
      const theta = i * 2.39996;
      const phi = Math.acos(1 - 2 * ((i + 0.5) / particleCount));
      const x = r * Math.sin(phi) * Math.cos(theta);
      const y = r * Math.sin(phi) * Math.sin(theta);
      const z = r * Math.cos(phi);
      basePositions[i * 3] = x;
      basePositions[i * 3 + 1] = y;
      basePositions[i * 3 + 2] = z;
      currentPositions[i * 3] = x;
      currentPositions[i * 3 + 1] = y;
      currentPositions[i * 3 + 2] = z;
    }
    const pGeo = new THREE.BufferGeometry();
    pGeo.setAttribute("position", new THREE.BufferAttribute(currentPositions, 3));
    const pMat = new THREE.PointsMaterial({
      color: themeRef.current === "dark" ? 0x5ea3ff : 0x1d56b8,
      size: effectiveTier === "ultra" ? 0.04 : 0.032,
      transparent: true,
      opacity: 0.65,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // Interaction state (no React state updates in loop!)
    let targetMx = 0;
    let targetMy = 0;
    let mx = 0;
    let my = 0;
    let scrollY = window.scrollY || 0;
    let inView = true;
    let outerScale = 1;
    let innerScale = 0.62;
    let spread = 1;
    let rafId = 0;
    let prevTime = performance.now();

    const onPointerMove = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      targetMx = (e.clientX / window.innerWidth - 0.5) * 2;
      targetMy = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    const onScroll = () => {
      scrollY = window.scrollY || 0;
    };

    const onResize = () => {
      const w = container.clientWidth;
      const h = container.clientHeight;
      if (!w || !h) return;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        inView = entry.isIntersecting;
      },
      { threshold: 0.05 }
    );
    obs.observe(container);

    window.addEventListener("pointermove", onPointerMove, { passive: true });
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onResize);

    const animate = (now: number) => {
      rafId = requestAnimationFrame(animate);
      if (!inView || !tabVisibleRef.current) {
        prevTime = now;
        return;
      }

      const dt = Math.min(0.05, (now - prevTime) / 1000);
      prevTime = now;

      const cfg = DISCIPLINE_CONFIG[disciplineRef.current];
      const dark = themeRef.current === "dark";

      // Update theme-reactive colors smoothly without re-creating materials
      knotMat.color.setHex(dark ? 0x1e2636 : 0xdde5f2);
      cageMat.color.setHex(dark ? 0x5ea3ff : 0x1d56b8);
      ringMat.color.setHex(dark ? 0xf4f4f6 : 0x0e1117);
      pMat.color.setHex(dark ? 0x5ea3ff : 0x1d56b8);
      keyLight.color.setHex(dark ? 0x5ea3ff : 0x1d56b8);

      mx += (targetMx - mx) * 0.05;
      my += (targetMy - my) * 0.05;
      outerScale += (cfg.outerScale - outerScale) * 0.06;
      innerScale += (cfg.innerScale - innerScale) * 0.06;
      spread += (cfg.particleSpread - spread) * 0.06;

      knotMesh.rotation.y += dt * cfg.rotSpeed;
      knotMesh.rotation.x += dt * cfg.rotSpeed * 0.55;
      knotMesh.scale.setScalar(innerScale * 1.45);

      cage.rotation.y -= dt * cfg.rotSpeed * 0.4;
      cage.rotation.z += dt * cfg.rotSpeed * 0.25;
      cage.scale.setScalar(outerScale);
      cageMat.opacity += (cfg.wireOpacity * 0.65 - cageMat.opacity) * 0.06;

      ring.rotation.z += dt * cfg.rotSpeed * 0.3;

      // Subtle scroll & pointer parallax
      const scrollTilt = Math.min(0.8, scrollY / 900);
      group.rotation.y = mx * 0.38;
      group.rotation.x = my * 0.26 + scrollTilt * 0.5;
      particles.rotation.y += dt * 0.04;
      particles.scale.setScalar(spread);

      renderer.render(scene, camera);
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onResize);
      renderer.domElement.removeEventListener("webglcontextlost", onContextLost);
      knotGeo.dispose();
      knotMat.dispose();
      cageGeo.dispose();
      cageWireGeo.dispose();
      cageMat.dispose();
      ringGeo.dispose();
      ringMat.dispose();
      pGeo.dispose();
      pMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [shouldRenderWebGL, effectiveTier]);

  if (!shouldRenderWebGL) {
    return <StaticFallback discipline={discipline} />;
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="w-full h-full min-h-[280px] sm:min-h-[360px]"
    />
  );
}
