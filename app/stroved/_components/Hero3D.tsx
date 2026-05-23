'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';
import { PhoneMockup } from '@/components/three/PhoneMockup';

function FloatingPhone() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = Math.sin(t * 0.8) * 0.08;
    ref.current.rotation.y = -0.25 + pointer.x * 0.25 + Math.sin(t * 0.4) * 0.05;
    ref.current.rotation.x = pointer.y * -0.12 + Math.sin(t * 0.6) * 0.02;
  });
  return (
    <group ref={ref}>
      <PhoneMockup screen="ring" />
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 32 }}
      gl={{ antialias: true, preserveDrawingBuffer: false }}
      dpr={[1, 2]}
    >
      <color attach="background" args={['#FAFAFA']} />
      <ambientLight intensity={0.7} />
      <directionalLight position={[3, 4, 5]} intensity={1.4} castShadow />
      <directionalLight position={[-3, 2, 2]} intensity={0.45} color="#A26BFA" />
      <directionalLight position={[0, -2, 3]} intensity={0.2} color="#4F8CFF" />
      <Suspense fallback={null}>
        <FloatingPhone />
        <ContactShadows position={[0, -2.0, 0]} opacity={0.25} blur={2.5} far={4} resolution={512} />
      </Suspense>
    </Canvas>
  );
}
