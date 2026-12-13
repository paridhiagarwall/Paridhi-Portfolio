'use client';

import { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Environment } from '@react-three/drei';
import * as THREE from 'three';
import { ScrollTrigger } from '@/lib/gsap';

/**
 * An original folded-ribbon path: a diagonal sweep through space with a
 * handful of deliberate folds, not a copied helix/sphere/reference shape.
 */
const FOLD_POINTS: [number, number, number][] = [
  [-3.4, -1.6, -1.2],
  [-2.1, -0.4, -0.3],
  [-2.6, 0.9, 0.6],
  [-0.6, 1.3, 0.1],
  [0.3, 0.1, 0.9],
  [-0.2, -1.1, 0.3],
  [1.4, -1.4, -0.4],
  [2.3, -0.2, 0.4],
  [1.9, 1.2, 1.1],
  [3.3, 1.7, 0.2],
];

function buildRibbonGeometry() {
  const curve = new THREE.CatmullRomCurve3(FOLD_POINTS.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.35);
  const shape = new THREE.Shape();
  const w = 0.32;
  const h = 0.055;
  shape.moveTo(-w, -h);
  shape.lineTo(w, -h);
  shape.lineTo(w, h);
  shape.lineTo(-w, h);
  shape.closePath();

  return new THREE.ExtrudeGeometry(shape, {
    steps: 220,
    extrudePath: curve,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
}

function buildPathwayGeometry() {
  const curve = new THREE.CatmullRomCurve3(FOLD_POINTS.map((p) => new THREE.Vector3(...p)), false, 'catmullrom', 0.35);
  return new THREE.TubeGeometry(curve, 220, 0.016, 8, false);
}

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

function Sculpture() {
  const groupRef = useRef<THREE.Group>(null);
  const current = useRef({ x: 0, y: 0 });
  const pointer = usePointer();

  const ribbonGeo = useMemo(() => buildRibbonGeometry(), []);
  const pathwayGeo = useMemo(() => buildPathwayGeometry(), []);

  useFrame((_, delta) => {
    const group = groupRef.current;
    if (!group) return;

    current.current.x = THREE.MathUtils.lerp(current.current.x, pointer.current.x, 0.04);
    current.current.y = THREE.MathUtils.lerp(current.current.y, pointer.current.y, 0.04);

    group.rotation.y = 0.35 + current.current.x * 0.25;
    group.rotation.x = -0.08 - current.current.y * 0.12;
    group.rotation.z += delta * 0.015;
  });

  return (
    <group ref={groupRef} scale={0.78}>
      <mesh geometry={ribbonGeo}>
        <meshPhysicalMaterial
          color="#0d0d0f"
          metalness={0.9}
          roughness={0.18}
          clearcoat={1}
          clearcoatRoughness={0.1}
          reflectivity={1}
          envMapIntensity={1.4}
        />
      </mesh>
      <mesh geometry={pathwayGeo}>
        <meshStandardMaterial color="#c6a477" emissive="#c6a477" emissiveIntensity={1.4} roughness={0.3} metalness={0.2} />
      </mesh>
    </group>
  );
}

function CameraRig({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  useFrame(({ camera }) => {
    const p = progressRef.current;
    camera.position.z = THREE.MathUtils.lerp(7.2, 10.5, p);
    camera.position.y = THREE.MathUtils.lerp(0.2, 1.4, p);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function DecisionFold() {
  const progressRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const heroEl = document.querySelector('.hero-scene');
    if (!heroEl) return;
    const st = ScrollTrigger.create({
      trigger: heroEl,
      start: 'top top',
      end: 'bottom top',
      scrub: true,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });
    return () => st.kill();
  }, []);

  return (
    <Canvas camera={{ position: [0, 0.2, 7.2], fov: 42 }} dpr={[1, 2]} gl={{ antialias: true, alpha: true }}>
      <ambientLight intensity={0.35} />
      <directionalLight position={[4, 5, 3]} intensity={1.6} color="#ffffff" />
      <directionalLight position={[-4, -2, -2]} intensity={0.6} color="#c6a477" />
      <pointLight position={[2, -2, 3]} intensity={0.8} color="#c8cdd2" />
      <CameraRig progressRef={progressRef} />
      <Sculpture />
      <Environment preset="night" />
    </Canvas>
  );
}
