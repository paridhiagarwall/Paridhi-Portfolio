import { Suspense, useMemo } from 'react';
import { Canvas } from '@react-three/fiber';
import { Float, RoundedBox, Environment, PresentationControls, Sparkles } from '@react-three/drei';

const STAGES = [
  { label: 'PRD', x: -1.85, chips: 1 },
  { label: 'Prototype', x: 0, chips: 2 },
  { label: 'Shipped', x: 1.85, chips: 4 },
] as const;

function Chip({ x, y, z, tilt, color }: { x: number; y: number; z: number; tilt: number; color: string }) {
  return (
    <Float speed={1.6} rotationIntensity={0.3} floatIntensity={0.5}>
      <RoundedBox args={[0.56, 0.34, 0.04]} radius={0.05} position={[x, y, z]} rotation={[0, 0, tilt]}>
        <meshStandardMaterial color={color} roughness={0.4} metalness={0.05} />
      </RoundedBox>
    </Float>
  );
}

function Column({ label, x, chips }: { label: string; x: number; chips: number }) {
  const chipOffsets = useMemo(
    () => Array.from({ length: chips }, (_, i) => ({
      y: -0.78 + i * 0.4,
      tilt: ((i * 37) % 11) / 11 * 0.26 - 0.13,
    })),
    [chips]
  );

  return (
    <group position={[x, 0, 0]}>
      <RoundedBox args={[1.5, 1.9, 0.07]} radius={0.09} position={[0, 0, -0.1]}>
        <meshStandardMaterial color="#17150f" roughness={0.6} />
      </RoundedBox>
      <RoundedBox args={[1.42, 1.82, 0.06]} radius={0.08} position={[0, 0, -0.06]}>
        <meshStandardMaterial color="#fbfaf7" roughness={0.5} />
      </RoundedBox>

      {chipOffsets.map((c, i) => (
        <Chip
          key={i}
          x={0}
          y={c.y}
          z={0.35 + i * 0.06}
          tilt={c.tilt}
          color={label === 'Shipped' ? '#8c3b2e' : '#211e1a'}
        />
      ))}
    </group>
  );
}

export default function Hero3D() {
  return (
    <div className="hero-3d" aria-hidden="true">
      <Canvas camera={{ position: [0, 0.3, 8.8], fov: 44 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <ambientLight intensity={0.75} />
          <directionalLight position={[4, 5, 4]} intensity={1.1} />
          <directionalLight position={[-3, 2, 3]} intensity={0.3} />
          <PresentationControls
            global
            snap
            rotation={[0, 0, 0]}
            polar={[-0.18, 0.22]}
            azimuth={[-0.4, 0.4]}
            config={{ mass: 2, tension: 170, friction: 26 }}
          >
            <group position={[0, -0.1, 0]}>
              {STAGES.map((s) => (
                <Column key={s.label} label={s.label} x={s.x} chips={s.chips} />
              ))}
            </group>
          </PresentationControls>
          <Sparkles count={30} scale={[9, 4, 4]} size={1.2} speed={0.2} color="#8c3b2e" opacity={0.25} />
          <Environment preset="city" />
        </Suspense>
      </Canvas>
    </div>
  );
}
