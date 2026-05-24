'use client';

import { Canvas, useFrame } from '@react-three/fiber';
import { ContactShadows, RoundedBox, Html } from '@react-three/drei';
import { Suspense, useRef } from 'react';
import * as THREE from 'three';
import { brand, features } from '@/lib/content';

const F = features[0];

function PhoneScreen() {
  return (
    <div
      style={{
        width: 380,
        height: 820,
        borderRadius: 46,
        background: `linear-gradient(180deg, ${brand.colors.paper} 0%, ${brand.colors.soft} 100%)`,
        padding: '24px 28px',
        color: brand.colors.ink,
        fontFamily: 'Inter, ui-sans-serif, system-ui, sans-serif',
        overflow: 'hidden',
        boxSizing: 'border-box',
      }}
    >
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 14, fontWeight: 600 }}>
        <span>9:41</span>
        <span style={{ letterSpacing: 3 }}>●●●●</span>
      </div>
      <div style={{ marginTop: 36 }}>
        <h3 style={{ fontSize: 28, fontWeight: 700, margin: 0 }}>{F.screenTitle}</h3>
        <p style={{ fontSize: 14, color: brand.colors.inkSoft, marginTop: 2 }}>{F.screenSubtitle}</p>
      </div>
      <div style={{ display: 'flex', justifyContent: 'center', marginTop: 48 }}>
        <svg width={260} height={260} viewBox="0 0 260 260">
          <defs>
            <linearGradient id="hr" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={brand.colors.accent1} />
              <stop offset="100%" stopColor={brand.colors.accent2} />
            </linearGradient>
          </defs>
          <circle cx={130} cy={130} r={110} fill="none" stroke={brand.colors.soft} strokeWidth={26} />
          <circle
            cx={130}
            cy={130}
            r={110}
            fill="none"
            stroke="url(#hr)"
            strokeWidth={26}
            strokeLinecap="round"
            strokeDasharray={2 * Math.PI * 110}
            strokeDashoffset={2 * Math.PI * 110 * (1 - F.progress)}
            transform="rotate(-90 130 130)"
          />
          <text x={130} y={132} textAnchor="middle" dominantBaseline="middle" fontSize={48} fontWeight={800} fill={brand.colors.ink}>
            {F.steps.toLocaleString()}
          </text>
          <text x={130} y={170} textAnchor="middle" fontSize={16} fill={brand.colors.inkSoft}>
            steps today
          </text>
        </svg>
      </div>
      <div style={{ display: 'flex', gap: 10, marginTop: 36 }}>
        {F.stats.map((s) => (
          <div
            key={s.label}
            style={{
              flex: 1,
              background: '#fff',
              borderRadius: 14,
              padding: '10px 12px',
              boxShadow: '0 6px 16px -10px rgba(15,23,42,0.18)',
            }}
          >
            <div style={{ fontSize: 11, color: brand.colors.inkSoft }}>{s.label}</div>
            <div style={{ fontSize: 18, fontWeight: 700, marginTop: 2 }}>{s.value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function FloatingPhone() {
  const ref = useRef<THREE.Group>(null);
  useFrame(({ clock, pointer }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.position.y = Math.sin(t * 0.8) * 0.08;
    ref.current.rotation.y = -0.25 + pointer.x * 0.25 + Math.sin(t * 0.4) * 0.05;
    ref.current.rotation.x = pointer.y * -0.12 + Math.sin(t * 0.6) * 0.02;
  });

  // Phone body dimensions
  const W = 1.7;
  const H = 3.5;
  const D = 0.22;
  const R = 0.34;

  return (
    <group ref={ref}>
      <RoundedBox args={[W, H, D]} radius={R} smoothness={8} castShadow>
        <meshPhysicalMaterial
          color={brand.colors.ink}
          roughness={0.35}
          metalness={0.7}
          clearcoat={0.6}
          clearcoatRoughness={0.2}
        />
      </RoundedBox>
      {/* HTML screen overlay - perspective transformed onto the phone front */}
      <Html
        transform
        position={[0, 0, D / 2 + 0.001]}
        distanceFactor={2.4}
        occlude={false}
        style={{ pointerEvents: 'none' }}
      >
        <PhoneScreen />
      </Html>
    </group>
  );
}

export default function Hero3D() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5.5], fov: 32 }}
      gl={{ antialias: true }}
      dpr={[1, 2]}
      shadows
    >
      <color attach="background" args={[brand.colors.paper]} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 5]} intensity={1.3} castShadow />
      <directionalLight position={[-3, 2, 2]} intensity={0.4} color={brand.colors.accent2} />
      <directionalLight position={[0, -2, 3]} intensity={0.2} color={brand.colors.accent1} />
      <Suspense fallback={null}>
        <FloatingPhone />
        <ContactShadows position={[0, -2.0, 0]} opacity={0.25} blur={2.5} far={4} resolution={512} />
      </Suspense>
    </Canvas>
  );
}
