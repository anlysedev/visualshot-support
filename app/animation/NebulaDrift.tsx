'use client';

import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';

const PARTICLE_COUNT = 18000;

type Uniforms = {
  uTime: { value: number };
  uPulse: { value: number };
  uSize: { value: number };
  uMouse: { value: THREE.Vector2 };
};

function NebulaParticles({ uniforms }: { uniforms: Uniforms }) {
  const { positions, seeds, colors } = useMemo(() => {
    const positions = new Float32Array(PARTICLE_COUNT * 3);
    const seeds = new Float32Array(PARTICLE_COUNT);
    const colors = new Float32Array(PARTICLE_COUNT * 3);
    const cA = new THREE.Color('#5b8cff');
    const cB = new THREE.Color('#c58bff');
    const cC = new THREE.Color('#ff8bd1');

    for (let i = 0; i < PARTICLE_COUNT; i++) {
      const i3 = i * 3;
      const radius = Math.pow(Math.random(), 0.6) * 9.0 + 0.6;
      const branch = (i % 4) / 4;
      const angle = branch * Math.PI * 2 + radius * 0.55 + Math.random() * 0.4;
      const yJitter = (Math.random() - 0.5) * (1.4 - Math.min(radius / 9, 1) * 0.9);
      positions[i3 + 0] = Math.cos(angle) * radius;
      positions[i3 + 1] = yJitter * 2.0;
      positions[i3 + 2] = Math.sin(angle) * radius;
      seeds[i] = Math.random() * 6.2831;
      const mix = Math.min(1, radius / 9);
      const col = mix < 0.5 ? cA.clone().lerp(cB, mix * 2) : cB.clone().lerp(cC, (mix - 0.5) * 2);
      colors[i3 + 0] = col.r;
      colors[i3 + 1] = col.g;
      colors[i3 + 2] = col.b;
    }
    return { positions, seeds, colors };
  }, []);

  return (
    <points>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} count={PARTICLE_COUNT} />
        <bufferAttribute attach="attributes-aSeed" args={[seeds, 1]} count={PARTICLE_COUNT} />
        <bufferAttribute attach="attributes-aColor" args={[colors, 3]} count={PARTICLE_COUNT} />
      </bufferGeometry>
      <shaderMaterial
        uniforms={uniforms}
        transparent
        depthWrite={false}
        blending={THREE.AdditiveBlending}
        vertexShader={`
          attribute float aSeed;
          attribute vec3 aColor;
          uniform float uTime;
          uniform float uPulse;
          uniform float uSize;
          uniform vec2 uMouse;
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            vec3 pos = position;
            float r = length(pos.xz);
            float swirl = uTime * (0.35 + 0.25 / (r + 0.4));
            float c = cos(swirl);
            float s = sin(swirl);
            pos.xz = mat2(c, -s, s, c) * pos.xz;
            pos.y += sin(uTime * 0.8 + aSeed + r * 0.6) * 0.35;
            pos.x += uMouse.x * (1.5 + r * 0.1);
            pos.y += uMouse.y * (1.0 + r * 0.05);
            pos += normalize(pos + vec3(0.001)) * uPulse * (0.8 + sin(aSeed) * 0.4);
            vec4 mvPosition = modelViewMatrix * vec4(pos, 1.0);
            gl_Position = projectionMatrix * mvPosition;
            float size = uSize * (1.4 + sin(uTime * 1.5 + aSeed) * 0.4);
            gl_PointSize = size * (40.0 / -mvPosition.z);
            vColor = aColor;
            vAlpha = smoothstep(10.0, 1.0, r) * 0.6 + 0.4;
          }
        `}
        fragmentShader={`
          varying vec3 vColor;
          varying float vAlpha;
          void main() {
            vec2 uv = gl_PointCoord - 0.5;
            float d = length(uv);
            float alpha = smoothstep(0.5, 0.0, d);
            alpha *= alpha;
            gl_FragColor = vec4(vColor, alpha * vAlpha);
          }
        `}
      />
    </points>
  );
}

function Core({ pulseRef }: { pulseRef: React.MutableRefObject<number> }) {
  const meshRef = useRef<THREE.Mesh>(null);
  const glowUniforms = useMemo(() => ({ uTime: { value: 0 } }), []);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    glowUniforms.uTime.value = t;
    if (meshRef.current) {
      meshRef.current.rotation.x = t * 0.25;
      meshRef.current.rotation.y = t * 0.35;
      const scale = 1 + Math.sin(t * 2.0) * 0.06 + pulseRef.current * 0.3;
      meshRef.current.scale.setScalar(scale);
    }
  });

  return (
    <group>
      <mesh ref={meshRef} renderOrder={10}>
        <icosahedronGeometry args={[1.4, 1]} />
        <meshBasicMaterial color="#ffffff" wireframe transparent opacity={0.95} depthTest={false} />
      </mesh>
      <mesh>
        <sphereGeometry args={[1.2, 32, 32]} />
        <shaderMaterial
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
          uniforms={glowUniforms}
          vertexShader={`
            varying vec3 vNormal;
            void main() {
              vNormal = normalize(normalMatrix * normal);
              gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
            }
          `}
          fragmentShader={`
            varying vec3 vNormal;
            uniform float uTime;
            void main() {
              float intensity = pow(0.7 - dot(vNormal, vec3(0.0, 0.0, 1.0)), 2.5);
              vec3 col = mix(vec3(0.36, 0.55, 1.0), vec3(1.0, 0.55, 0.82), 0.5 + 0.5 * sin(uTime));
              gl_FragColor = vec4(col * intensity, intensity);
            }
          `}
        />
      </mesh>
    </group>
  );
}

function Driver({
  uniforms,
  mouseRef,
  pulseRef,
}: {
  uniforms: Uniforms;
  mouseRef: React.MutableRefObject<{ x: number; y: number }>;
  pulseRef: React.MutableRefObject<number>;
}) {
  const { camera } = useThree();
  useFrame((_, delta) => {
    uniforms.uTime.value += delta;
    uniforms.uMouse.value.x += (mouseRef.current.x - uniforms.uMouse.value.x) * 0.04;
    uniforms.uMouse.value.y += (mouseRef.current.y - uniforms.uMouse.value.y) * 0.04;
    uniforms.uPulse.value = pulseRef.current;
    pulseRef.current *= 0.92;

    camera.position.x += (mouseRef.current.x * 2.5 - camera.position.x) * 0.03;
    camera.position.y += (4.5 + mouseRef.current.y * 1.5 - camera.position.y) * 0.03;
    camera.lookAt(0, 0, 0);
  });
  return null;
}

export default function NebulaDrift() {
  const mouseRef = useRef({ x: 0, y: 0 });
  const pulseRef = useRef(0);
  const [dpr, setDpr] = useState(1.5);

  const uniforms = useMemo<Uniforms>(
    () => ({
      uTime: { value: 0 },
      uPulse: { value: 0 },
      uSize: { value: 2.4 },
      uMouse: { value: new THREE.Vector2(0, 0) },
    }),
    [],
  );

  useEffect(() => {
    setDpr(Math.min(window.devicePixelRatio, 2));
    const onMove = (e: PointerEvent) => {
      mouseRef.current.x = (e.clientX / window.innerWidth) * 2 - 1;
      mouseRef.current.y = -((e.clientY / window.innerHeight) * 2 - 1);
    };
    const onDown = () => {
      pulseRef.current = 1.0;
    };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerdown', onDown);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerdown', onDown);
    };
  }, []);

  return (
    <div className="fixed inset-0 bg-[#05060d]">
      <Canvas
        camera={{ position: [0, 4.5, 13], fov: 55, near: 0.1, far: 200 }}
        dpr={dpr}
        gl={{ antialias: true, powerPreference: 'high-performance' }}
        onCreated={({ scene }) => {
          scene.fog = new THREE.FogExp2(0x05060d, 0.045);
          scene.background = new THREE.Color(0x05060d);
        }}
      >
        <Driver uniforms={uniforms} mouseRef={mouseRef} pulseRef={pulseRef} />
        <NebulaParticles uniforms={uniforms} />
        <Core pulseRef={pulseRef} />
      </Canvas>
      <div className="pointer-events-none fixed inset-0 z-[5] bg-[radial-gradient(ellipse_at_center,transparent_55%,rgba(0,0,0,0.55)_100%)]" />
      <div className="pointer-events-none fixed top-6 left-6 z-10 select-none">
        <h1
          className="text-3xl font-bold tracking-wide bg-clip-text text-transparent"
          style={{ backgroundImage: 'linear-gradient(135deg,#8ab4ff 0%,#c58bff 50%,#ff8bd1 100%)' }}
        >
          Nebula Drift
        </h1>
        <p className="text-sm text-white/55">Three.js · GPU particles · mouse to steer</p>
      </div>
      <div className="pointer-events-none fixed bottom-5 left-1/2 -translate-x-1/2 z-10 text-xs tracking-[0.18em] uppercase text-white/35 select-none">
        move your cursor · click to pulse
      </div>
    </div>
  );
}
