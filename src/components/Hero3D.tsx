import { Suspense, useEffect, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, MeshTransmissionMaterial, Sparkles, Environment, PresentationControls } from '@react-three/drei';
import * as THREE from 'three';
import { ScrollTrigger } from '../lib/gsap';

function GlassCore() {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((_, delta) => {
    if (!ref.current) return;
    ref.current.rotation.y += delta * 0.18;
    ref.current.rotation.x += delta * 0.05;
  });
  return (
    <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.7}>
      <mesh ref={ref}>
        <icosahedronGeometry args={[1.3, 1]} />
        <MeshTransmissionMaterial
          thickness={0.3}
          roughness={0.04}
          transmission={1}
          ior={1.3}
          chromaticAberration={0.03}
          samples={10}
          resolution={512}
          color="#ffffff"
        />
      </mesh>
    </Float>
  );
}

function OrbitShard({
  radius,
  speed,
  yOffset,
  scale,
  color,
}: {
  radius: number;
  speed: number;
  yOffset: number;
  scale: number;
  color: string;
}) {
  const ref = useRef<THREE.Mesh>(null);
  useFrame((state) => {
    const t = state.clock.elapsedTime * speed;
    const el = ref.current;
    if (!el) return;
    el.position.set(Math.cos(t) * radius, yOffset + Math.sin(t * 1.3) * 0.3, Math.sin(t) * radius);
    el.rotation.y = t;
    el.rotation.x = t * 0.6;
  });
  return (
    <mesh ref={ref} scale={scale}>
      <octahedronGeometry args={[0.22, 0]} />
      <meshStandardMaterial color={color} roughness={0.25} metalness={0.6} />
    </mesh>
  );
}

function CameraRig({ progressRef }: { progressRef: React.MutableRefObject<number> }) {
  useFrame(({ camera }) => {
    const p = progressRef.current;
    camera.position.z = THREE.MathUtils.lerp(6.4, 8.2, p);
    camera.position.y = THREE.MathUtils.lerp(0.2, 1.0, p);
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function Hero3D() {
  const progressRef = useRef(0);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const heroEl = document.querySelector('.hero');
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
    <div className="hero-3d" aria-hidden="true">
      <Canvas camera={{ position: [0, 0.2, 6.4], fov: 42 }} dpr={[1, 2]}>
        <Suspense fallback={null}>
          <color attach="background" args={['#f2f1ed']} />
          <ambientLight intensity={0.9} />
          <directionalLight position={[4, 5, 4]} intensity={1.4} />
          <directionalLight position={[-3, -1, -3]} intensity={0.4} color="#8c3b2e" />
          <CameraRig progressRef={progressRef} />
          <PresentationControls
            global
            snap
            polar={[-0.3, 0.3]}
            azimuth={[-0.5, 0.5]}
            config={{ mass: 2, tension: 170, friction: 26 }}
          >
            <GlassCore />
            <OrbitShard radius={2.1} speed={0.35} yOffset={0.4} scale={1} color="#8c3b2e" />
            <OrbitShard radius={1.6} speed={-0.5} yOffset={-0.5} scale={0.6} color="#211e1a" />
          </PresentationControls>
          <Sparkles count={120} scale={[7, 5, 5]} size={1.6} speed={0.3} color="#8c3b2e" opacity={0.5} />
          <Sparkles count={60} scale={[9, 6, 6]} size={0.8} speed={0.15} color="#ffffff" opacity={0.25} />
          <Environment preset="studio" />
        </Suspense>
      </Canvas>
    </div>
  );
}
