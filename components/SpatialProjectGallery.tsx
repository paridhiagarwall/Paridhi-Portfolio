'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import Link from 'next/link';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { projects } from '@/content/projects';
import WebGLFallback from './WebGLFallback';

const LAYOUT: { position: [number, number, number]; rotationY: number }[] = [
  { position: [-1.3, 0.1, 0.2], rotationY: 0.1 },
  { position: [1.3, -0.1, -0.2], rotationY: -0.1 },
];

function usePointer() {
  const target = useRef({ x: 0, y: 0 });
  useEffect(() => {
    function onMove(e: MouseEvent) {
      target.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      target.current.y = (e.clientY / window.innerHeight) * 2 - 1;
    }
    window.addEventListener('mousemove', onMove);
    return () => window.removeEventListener('mousemove', onMove);
  }, []);
  return target;
}

function Panel({ index }: { index: number }) {
  const { position, rotationY } = LAYOUT[index];
  const meshRef = useRef<THREE.Mesh>(null);
  const hovered = useRef(false);

  useFrame((state) => {
    const mesh = meshRef.current;
    if (!mesh) return;
    mesh.position.y = position[1] + Math.sin(state.clock.elapsedTime * 0.5 + index * 2) * 0.05;
    const targetEmissive = hovered.current ? 0.55 : 0.18;
    const material = mesh.material as THREE.MeshPhysicalMaterial;
    material.emissiveIntensity = THREE.MathUtils.lerp(material.emissiveIntensity, targetEmissive, 0.08);
  });

  return (
    <group position={position} rotation={[0, rotationY, 0]}>
      <mesh
        ref={meshRef}
        onPointerOver={() => (hovered.current = true)}
        onPointerOut={() => (hovered.current = false)}
      >
        <planeGeometry args={[1.9, 1.3]} />
        <meshPhysicalMaterial
          color="#181818"
          metalness={0.5}
          roughness={0.35}
          emissive="#c6a477"
          emissiveIntensity={0.18}
          side={THREE.DoubleSide}
        />
      </mesh>
    </group>
  );
}

// Card content is plain DOM, positioned over each panel's projected
// screen location. Drei's <Html> portal was dropped here after it
// intermittently rendered one card's children as an empty shell with
// no thrown error (reproducible in production, root cause undetermined) —
// a plain overlay is simpler and cannot silently drop content.
const CARD_SCREEN_POSITION = [
  { left: '34%', top: '48%' },
  { left: '65%', top: '52%' },
];

function GalleryCards() {
  return (
    <div className="pointer-events-none absolute inset-0">
      {projects.map((project, i) => (
        <div
          key={project.slug}
          className="pointer-events-auto absolute flex w-[220px] -translate-x-1/2 -translate-y-1/2 flex-col gap-3 rounded-2xl border border-ivory/10 bg-graphite/90 p-5 text-left shadow-[0_30px_60px_rgba(0,0,0,0.45)] backdrop-blur-sm"
          style={CARD_SCREEN_POSITION[i]}
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.25em] text-champagne">{project.category}</span>
          <h3 className="font-grotesk text-xl font-semibold text-ivory">{project.name}</h3>
          <p className="text-sm text-muted">{project.description}</p>
          <div className="flex flex-wrap gap-2">
            {project.stack.map((s) => (
              <span key={s} className="rounded-full border border-ivory/15 px-2 py-0.5 font-mono text-[10px] text-chrome">
                {s}
              </span>
            ))}
          </div>
          <div className="mt-1 flex items-center gap-4 font-mono text-[11px] uppercase tracking-wider">
            <Link href={`/work/${project.slug}`} data-cursor="View Project" className="text-ivory underline decoration-champagne/60 underline-offset-4">
              Case study
            </Link>
            {project.link && (
              <a
                href={project.link}
                target="_blank"
                rel="noopener"
                data-cursor="External Link"
                className="text-muted hover:text-champagne"
              >
                {project.linkLabel}
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function GalleryRig() {
  const groupRef = useRef<THREE.Group>(null);
  const current = useRef({ x: 0, y: 0 });
  const pointer = usePointer();

  useFrame(() => {
    const group = groupRef.current;
    if (!group) return;
    current.current.x = THREE.MathUtils.lerp(current.current.x, pointer.current.x, 0.04);
    current.current.y = THREE.MathUtils.lerp(current.current.y, pointer.current.y, 0.04);
    group.rotation.y = current.current.x * 0.08;
    group.rotation.x = -current.current.y * 0.04;
  });

  return (
    <group ref={groupRef}>
      {projects.map((project, i) => (
        <Panel key={project.slug} index={i} />
      ))}
    </group>
  );
}

function GalleryFallback() {
  return (
    <div className="grid gap-8 md:grid-cols-2">
      {projects.map((project) => (
        <div key={project.slug} className="border border-ivory/10 p-6">
          <p className="font-mono text-[11px] uppercase tracking-wider text-champagne">{project.category}</p>
          <h3 className="mt-2 font-grotesk text-2xl font-semibold text-ivory">{project.name}</h3>
          <p className="mt-2 text-sm text-muted">{project.description}</p>
          <div className="mt-4 flex items-center gap-4 font-mono text-xs uppercase tracking-wider">
            <Link href={`/work/${project.slug}`} className="text-ivory underline decoration-champagne/60 underline-offset-4">
              Case study
            </Link>
            {project.link && (
              <a href={project.link} target="_blank" rel="noopener" className="text-muted hover:text-champagne">
                {project.linkLabel}
              </a>
            )}
          </div>
        </div>
      ))}
    </div>
  );
}

function subscribeNarrow(callback: () => void) {
  const mq = window.matchMedia('(max-width: 767px)');
  mq.addEventListener('change', callback);
  return () => mq.removeEventListener('change', callback);
}

function useIsNarrowViewport() {
  return useSyncExternalStore(
    subscribeNarrow,
    () => window.matchMedia('(max-width: 767px)').matches,
    () => false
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

export default function SpatialProjectGallery() {
  const isNarrow = useIsNarrowViewport();
  const { ref, near } = useNearViewport();

  // Below md, the 3D gallery's world-space card layout has no room to
  // breathe — show the accessible DOM grid directly instead of a
  // cramped canvas, regardless of WebGL support.
  if (isNarrow) {
    return <GalleryFallback />;
  }

  return (
    <div ref={ref} className="relative h-[420px] w-full">
      {near ? (
        <WebGLFallback fallback={<GalleryFallback />}>
          <Canvas camera={{ position: [0, 0, 5.2], fov: 45 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
            <ambientLight intensity={0.5} />
            <directionalLight position={[3, 4, 4]} intensity={1.2} />
            <pointLight position={[-3, -2, 2]} intensity={0.5} color="#c6a477" />
            <GalleryRig />
          </Canvas>
          <GalleryCards />
        </WebGLFallback>
      ) : (
        <GalleryFallback />
      )}
    </div>
  );
}
