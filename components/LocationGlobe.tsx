'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import WebGLFallback from './WebGLFallback';
import { journeyPoints, relocationPreference, relocationNote } from '@/content/journey';

function fibonacciSpherePoints(count: number, radius: number) {
  const positions = new Float32Array(count * 3);
  const goldenAngle = Math.PI * (3 - Math.sqrt(5));
  for (let i = 0; i < count; i++) {
    const y = 1 - (i / (count - 1)) * 2;
    const r = Math.sqrt(1 - y * y);
    const theta = goldenAngle * i;
    const x = Math.cos(theta) * r;
    const z = Math.sin(theta) * r;
    positions[i * 3] = x * radius;
    positions[i * 3 + 1] = y * radius;
    positions[i * 3 + 2] = z * radius;
  }
  return positions;
}

function DotGlobe() {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

  const positions = useMemo(() => fibonacciSpherePoints(900, 2.1), []);

  useFrame((_, delta) => {
    if (reducedMotion.current) return;
    const group = groupRef.current;
    if (!group) return;
    group.rotation.y += delta * 0.12;
  });

  return (
    <group ref={groupRef} rotation={[0.3, 0, 0]}>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#c6a477" size={0.028} sizeAttenuation transparent opacity={0.85} />
      </points>
      <mesh>
        <sphereGeometry args={[2.08, 32, 32]} />
        <meshBasicMaterial color="#0d0d0f" transparent opacity={0.4} />
      </mesh>
    </group>
  );
}

function useNearViewport() {
  const ref = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          observer.disconnect();
        }
      },
      { rootMargin: '300px' }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return { ref, near };
}

export default function LocationGlobe() {
  const { ref, near } = useNearViewport();

  return (
    <section className="border-t border-ivory/10 bg-obsidian px-6 py-28 md:px-10">
      <div className="mx-auto grid max-w-5xl gap-16 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-5xl">Where I&rsquo;ve been. Where I&rsquo;d go next.</h2>
          <dl className="mt-10 space-y-6">
            {journeyPoints.map((p) => (
              <div key={p.label} className="border-l-2 border-champagne/40 pl-4">
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne">{p.label}</dt>
                <dd className="mt-1 font-grotesk text-lg text-ivory">{p.place}</dd>
                <dd className="text-sm text-muted">{p.detail}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-10 border-l-2 border-ivory/15 pl-4">
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-champagne">Open to relocate</p>
            <p className="mt-2 flex flex-wrap gap-2">
              {relocationPreference.map((city) => (
                <span key={city} className="rounded-full border border-ivory/15 px-3 py-1 font-mono text-[11px] text-chrome">
                  {city}
                </span>
              ))}
            </p>
            <p className="mt-3 text-sm text-muted">{relocationNote}</p>
          </div>
        </div>

        <div ref={ref} className="relative h-[360px] w-full md:h-[440px]">
          {near ? (
            <WebGLFallback
              fallback={
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'radial-gradient(circle at 50% 50%, rgba(198,164,119,0.15), transparent 65%)' }}
                />
              }
            >
              <Canvas camera={{ position: [0, 0, 5.5], fov: 40 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
                <ambientLight intensity={0.6} />
                <pointLight position={[3, 2, 4]} intensity={0.8} color="#c6a477" />
                <DotGlobe />
              </Canvas>
            </WebGLFallback>
          ) : null}
        </div>
      </div>
    </section>
  );
}
