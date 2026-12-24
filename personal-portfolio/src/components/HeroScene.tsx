"use client";

import { useRef, useMemo, useEffect, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import * as THREE from "three";

function OptimizedHeroOrb() {
  const meshRef = useRef<THREE.Mesh>(null);
  const wireRef = useRef<THREE.LineSegments>(null);
  const mousePos = useRef({ x: 0, y: 0 });

  useEffect(() => {
    const handleMove = (e: MouseEvent) => {
      mousePos.current.x = (e.clientX / window.innerWidth - 0.5) * 2;
      mousePos.current.y = -(e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener("mousemove", handleMove, { passive: true });
    return () => window.removeEventListener("mousemove", handleMove);
  }, []);

  // Geometric faceted crystal
  const geometry = useMemo(() => new THREE.IcosahedronGeometry(1.35, 2), []);
  const wireGeometry = useMemo(() => new THREE.WireframeGeometry(new THREE.IcosahedronGeometry(1.37, 2)), []);

  useFrame((_, delta) => {
    if (!meshRef.current) return;
    meshRef.current.rotation.x += delta * 0.1;
    meshRef.current.rotation.y += delta * 0.15;

    if (wireRef.current) {
      wireRef.current.rotation.x = meshRef.current.rotation.x;
      wireRef.current.rotation.y = meshRef.current.rotation.y;
    }

    // Gentle mouse reaction
    const targetX = mousePos.current.x * 0.35;
    const targetY = mousePos.current.y * 0.25;
    meshRef.current.position.x += (targetX - meshRef.current.position.x) * 0.04;
    meshRef.current.position.y += (targetY - meshRef.current.position.y) * 0.04;
    if (wireRef.current) {
      wireRef.current.position.copy(meshRef.current.position);
    }
  });

  return (
    <group>
      {/* Sleek Dark Obsidian Core */}
      <mesh ref={meshRef} geometry={geometry}>
        <meshStandardMaterial
          color="#080812"
          emissive="#4f46e5"
          emissiveIntensity={0.08}
          roughness={0.2}
          metalness={0.9}
          flatShading={true}
        />
      </mesh>

      {/* Futuristic glowing wireframe */}
      <lineSegments ref={wireRef} geometry={wireGeometry}>
        <lineBasicMaterial
          color="#818cf8"
          transparent
          opacity={0.3}
          blending={THREE.AdditiveBlending}
        />
      </lineSegments>
    </group>
  );
}

function SparseParticles() {
  const count = 35;
  const particlesRef = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const pos = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      pos[i * 3] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 12;
      pos[i * 3 + 2] = (Math.random() - 0.5) * 6;
    }
    return pos;
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    particlesRef.current.rotation.y = state.clock.elapsedTime * 0.012;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.035}
        color="#c7d2fe"
        transparent
        opacity={0.4}
        depthWrite={false}
      />
    </points>
  );
}

export default function HeroScene() {
  const [isVisible, setIsVisible] = useState(true);
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setIsVisible(entry.isIntersecting);
      },
      { threshold: 0.05 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 z-0 pointer-events-none"
    >
      <Canvas
        camera={{ position: [0, 0, 5.4], fov: 45 }}
        dpr={[1, 1]}
        gl={{
          antialias: false,
          alpha: true,
          powerPreference: "default",
        }}
        style={{ pointerEvents: "auto" }}
      >
        <ambientLight intensity={0.5} />
        <directionalLight position={[4, 5, 4]} intensity={1.5} color="#ffffff" />
        <directionalLight position={[-4, -3, -2]} intensity={0.8} color="#6366f1" />
        <pointLight position={[0, 0, 3]} intensity={1} color="#a5b4fc" />

        <OptimizedHeroOrb />
        <SparseParticles />
      </Canvas>
    </div>
  );
}
