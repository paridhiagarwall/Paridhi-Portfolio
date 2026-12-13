'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import WebGLFallback from './WebGLFallback';
import { facts } from '@/content/education';

const KNOT_POINTS: [number, number, number][] = [
  [-1.1, -0.5, -0.3],
  [-0.5, 0.4, 0.3],
  [0.1, -0.3, -0.4],
  [0.6, 0.5, 0.2],
  [1.0, -0.2, -0.2],
  [0.3, -0.6, 0.4],
  [-0.4, -0.1, -0.1],
  [-1.1, -0.5, -0.3],
];

function buildKnotGeometry() {
  const curve = new THREE.CatmullRomCurve3(KNOT_POINTS.map((p) => new THREE.Vector3(...p)), true, 'catmullrom', 0.4);
  const shape = new THREE.Shape();
  const w = 0.22;
  const h = 0.04;
  shape.moveTo(-w, -h);
  shape.lineTo(w, -h);
  shape.lineTo(w, h);
  shape.lineTo(-w, h);
  shape.closePath();
  return new THREE.ExtrudeGeometry(shape, {
    steps: 160,
    extrudePath: curve,
    bevelEnabled: true,
    bevelThickness: 0.01,
    bevelSize: 0.01,
    bevelSegments: 2,
  });
}

function Monogram() {
  const groupRef = useRef<THREE.Group>(null);
  const geometry = useMemo(() => buildKnotGeometry(), []);

  useFrame((_, delta) => {
    if (!groupRef.current) return;
    groupRef.current.rotation.y += delta * 0.12;
  });

  return (
    <group ref={groupRef} scale={1.3}>
      <mesh geometry={geometry}>
        <meshPhysicalMaterial color="#0d0d0f" metalness={0.9} roughness={0.2} clearcoat={1} envMapIntensity={1.2} />
      </mesh>
    </group>
  );
}

export default function ContactScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const [near, setNear] = useState(false);

  useEffect(() => {
    const el = sceneRef.current;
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

  return (
    <section id="contact" data-narrate="contact" ref={sceneRef} className="relative border-t border-ivory/10 bg-obsidian px-6 py-32 text-center">
      <div className="pointer-events-none absolute inset-0 opacity-70">
        {near && (
          <WebGLFallback fallback={<div />}>
            <Canvas camera={{ position: [0, 0, 4.2], fov: 42 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
              <ambientLight intensity={0.4} />
              <directionalLight position={[3, 3, 3]} intensity={1.3} />
              <pointLight position={[-2, -1, 2]} intensity={0.8} color="#c6a477" />
              <Monogram />
            </Canvas>
          </WebGLFallback>
        )}
      </div>

      <div className="relative z-10">
        <h2 className="font-grotesk text-4xl font-bold text-ivory md:text-6xl">The next idea starts here.</h2>
        <p className="mx-auto mt-4 max-w-md text-sm text-muted">
          Let&rsquo;s explore what happens when curiosity, technology and product thinking come together.
        </p>
        <div className="mt-8 flex flex-col items-center gap-2 font-mono text-sm text-chrome">
          <a href={`mailto:${facts.email}`} data-cursor="External Link">
            {facts.email}
          </a>
          <a href={facts.linkedin} target="_blank" rel="noopener" data-cursor="External Link">
            {facts.linkedin.replace('https://', '')}
          </a>
          <a href={facts.github} target="_blank" rel="noopener" data-cursor="External Link">
            {facts.github.replace('https://', '')}
          </a>
        </div>
      </div>
    </section>
  );
}
