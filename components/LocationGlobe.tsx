'use client';

import { useEffect, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import WebGLFallback from './WebGLFallback';
import { journeyPoints, relocationPreference, relocationNote, remoteNote } from '@/content/journey';

/**
 * Simplified continent outlines ([lat, lon] degrees), coarse but
 * recognisable — enough for a decorative dot-globe, not a map tool.
 */
const CONTINENTS: [number, number][][] = [
  // Africa
  [
    [37, 10], [35, 25], [31, 32], [12, 43], [-2, 41], [-17, 35], [-25, 33], [-34, 20],
    [-33, 18], [-22, 14], [-17, 12], [-10, 13], [4, 9], [5, -2], [10, -14], [15, -16],
    [21, -17], [28, -10], [33, -6], [35, 0],
  ],
  // Eurasia (Europe + Asia, simplified)
  [
    [71, 25], [70, 60], [66, 90], [60, 130], [50, 140], [35, 140], [20, 110], [8, 100],
    [5, 80], [10, 60], [15, 45], [25, 35], [35, 27], [45, 15], [55, 5], [60, 10], [65, 20],
  ],
  // North America
  [
    [70, -160], [68, -130], [60, -95], [49, -95], [30, -97], [25, -97], [18, -95], [15, -92],
    [25, -110], [32, -117], [40, -124], [55, -130], [65, -150],
  ],
  // South America
  [
    [12, -72], [5, -77], [-5, -81], [-18, -70], [-33, -72], [-45, -73], [-55, -68], [-50, -62],
    [-34, -58], [-23, -43], [-8, -35], [0, -50], [5, -60],
  ],
  // Australia
  [
    [-11, 131], [-12, 142], [-17, 146], [-25, 153], [-34, 151], [-38, 145], [-35, 138],
    [-32, 115], [-20, 113], [-15, 123],
  ],
];

function pointInPolygon(lat: number, lon: number, polygon: [number, number][]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [latI, lonI] = polygon[i];
    const [latJ, lonJ] = polygon[j];
    const intersects =
      latI > lat !== latJ > lat && lon < ((lonJ - lonI) * (lat - latI)) / (latJ - latI) + lonI;
    if (intersects) inside = !inside;
  }
  return inside;
}

function isLand(lat: number, lon: number) {
  return CONTINENTS.some((polygon) => pointInPolygon(lat, lon, polygon));
}

function latLonToVector3(lat: number, lon: number, radius: number) {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lon + 180) * Math.PI) / 180;
  return [
    -radius * Math.sin(phi) * Math.cos(theta),
    radius * Math.cos(phi),
    radius * Math.sin(phi) * Math.sin(theta),
  ];
}

function sphereDotPositions(radius: number, step: number, onlyLand: boolean) {
  const points: number[] = [];
  for (let lat = -88; lat <= 88; lat += step) {
    // Fewer samples near the poles, proportional to circle circumference at that latitude.
    const lonStep = step / Math.max(Math.cos((lat * Math.PI) / 180), 0.12);
    for (let lon = -180; lon <= 180; lon += lonStep) {
      if (onlyLand !== isLand(lat, lon)) continue;
      const [x, y, z] = latLonToVector3(lat, lon, radius);
      points.push(x, y, z);
    }
  }
  return new Float32Array(points);
}

// Computed once at module load, off the mount/scroll timeline entirely —
// point-in-polygon land sampling never runs during a render or a scroll frame.
const LAND_POSITIONS = sphereDotPositions(1.5, 2.2, true);
const OCEAN_POSITIONS = sphereDotPositions(1.5, 4, false);

function DotGlobe() {
  const groupRef = useRef<THREE.Group>(null);
  const reducedMotion = useRef(false);

  useEffect(() => {
    reducedMotion.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }, []);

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
          <bufferAttribute attach="attributes-position" args={[OCEAN_POSITIONS, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#8b8580" size={0.016} sizeAttenuation transparent opacity={0.45} />
      </points>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[LAND_POSITIONS, 3]} />
        </bufferGeometry>
        <pointsMaterial color="#a8622f" size={0.03} sizeAttenuation transparent opacity={0.95} />
      </points>
    </group>
  );
}

function useGlobeVisibility() {
  const ref = useRef<HTMLDivElement>(null);
  // Mounts the Canvas well before the section is on screen, so WebGL has
  // already initialized by the time scrolling gets here.
  const [near, setNear] = useState(false);
  // Toggles frameloop between "demand" (mounted but not yet seen — no
  // wasted render cycles) and "always" (actually visible — rotation runs).
  const [visible, setVisible] = useState(false);
  // Fires once, drives the opacity/scale reveal — never resets on scroll-away.
  const [revealed, setRevealed] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const nearObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setNear(true);
          nearObserver.disconnect();
        }
      },
      { rootMargin: '600px 0px' }
    );
    const visibleObserver = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), {
      rootMargin: '0px',
    });
    const revealObserver = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setRevealed(true);
          revealObserver.disconnect();
        }
      },
      { rootMargin: '0px' }
    );

    nearObserver.observe(el);
    visibleObserver.observe(el);
    revealObserver.observe(el);
    return () => {
      nearObserver.disconnect();
      visibleObserver.disconnect();
      revealObserver.disconnect();
    };
  }, []);

  return { ref, near, visible, revealed };
}

export default function LocationGlobe() {
  const { ref, near, visible, revealed } = useGlobeVisibility();

  return (
    <section id="journey" className="px-6 py-20 md:px-10 md:py-28">
      <div className="mx-auto grid max-w-6xl gap-12 md:grid-cols-2 md:items-center">
        <div>
          <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
            Where I&rsquo;ve been. Where I&rsquo;d go next.
          </h2>
          <dl className="mt-10 divide-y divide-line border-y border-line">
            {journeyPoints.map((p) => (
              <div key={p.label} className="grid gap-1 py-4 sm:grid-cols-[10rem_1fr]">
                <dt className="text-soft">{p.label}</dt>
                <dd>
                  <span className="font-semibold">{p.place}</span>
                  <span className="block text-sm text-soft">{p.detail}</span>
                </dd>
              </div>
            ))}
          </dl>

          <h3 className="mt-8 font-semibold">Open to relocate</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {relocationPreference.map((city) => (
              <li key={city} className="rounded-full border border-line px-3.5 py-1.5 text-sm">
                {city}
              </li>
            ))}
          </ul>
          <p className="mt-4 text-sm text-soft">
            {relocationNote} {remoteNote}
          </p>
        </div>

        <div
          ref={ref}
          className={`relative h-[360px] w-full transition-all duration-700 ease-out md:h-[440px] ${
            revealed ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
          }`}
        >
          {near ? (
            <WebGLFallback
              fallback={
                <div
                  className="absolute inset-0 rounded-full"
                  style={{ background: 'radial-gradient(circle at 50% 50%, rgba(168,98,47,0.2), transparent 65%)' }}
                />
              }
            >
              <Canvas
                frameloop={visible ? 'always' : 'demand'}
                camera={{ position: [0, 0, 5.5], fov: 40 }}
                dpr={[1, 2]}
                gl={{ antialias: true, alpha: true }}
              >
                <DotGlobe />
              </Canvas>
            </WebGLFallback>
          ) : null}
        </div>
      </div>
    </section>
  );
}
