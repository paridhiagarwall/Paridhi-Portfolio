import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, Environment, PresentationControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const STAGES = [
  { label: 'PRD', pos: [-2.1, 0.5, 0] },
  { label: 'Prototype', pos: [0, -0.35, 0.5] },
  { label: 'Shipped', pos: [2.1, 0.45, -0.25] },
] as const;

function Node({ position, color }: { position: readonly [number, number, number]; color: string }) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    if (!ref.current) return;
    ref.current.rotation.y = state.clock.elapsedTime * 0.3;
  });
  return (
    <Float speed={1.4} rotationIntensity={0.4} floatIntensity={0.9}>
      <mesh ref={ref} position={position as unknown as THREE.Vector3}>
        <icosahedronGeometry args={[0.46, 1]} />
        <meshStandardMaterial color={color} roughness={0.25} metalness={0.15} />
      </mesh>
    </Float>
  );
}

function Pipeline() {
  const points = useMemo(
    () => STAGES.map((s) => new THREE.Vector3(...s.pos)),
    []
  );
  const curve = useMemo(() => new THREE.CatmullRomCurve3(points), [points]);
  const curvePoints = useMemo(() => curve.getPoints(60), [curve]);

  return (
    <group>
      <Line points={curvePoints} color="#8c3b2e" lineWidth={1.4} transparent opacity={0.55} />
      {STAGES.map((s, i) => (
        <Node key={s.label} position={s.pos} color={i === 1 ? '#8c3b2e' : '#211e1a'} />
      ))}
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="hero-3d" aria-hidden="true">
      <Canvas camera={{ position: [0, 0.6, 7.8], fov: 40 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.7} />
          <directionalLight position={[4, 4, 4]} intensity={1.1} />
          <PresentationControls
            global
            snap
            rotation={[0, 0, 0]}
            polar={[-0.2, 0.2]}
            azimuth={[-0.35, 0.35]}
            config={{ mass: 2, tension: 170, friction: 26 }}
          >
            <Pipeline />
          </PresentationControls>
          <Sparkles count={40} scale={[8, 4, 4]} size={1.4} speed={0.25} color="#8c3b2e" opacity={0.35} />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
