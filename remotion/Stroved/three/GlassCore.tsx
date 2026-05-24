import { AbsoluteFill, useCurrentFrame, useVideoConfig } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { brand } from '../../../lib/content';

export const GlassCore: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const t = frame / fps;

  return (
    <AbsoluteFill>
      <ThreeCanvas width={1080} height={600} linear>
        <color attach="background" args={[brand.colors.paper]} />
        <ambientLight intensity={0.7} />
        {/* Brand-coloured rim lights */}
        <pointLight position={[4, 4, 5]} intensity={3} color={brand.colors.accent1} />
        <pointLight position={[-5, -3, 4]} intensity={2.5} color={brand.colors.accent3} />
        <pointLight position={[0, 5, -3]} intensity={2} color={brand.colors.accent2} />
        {/* Front fill to keep the wireframe overlay visible */}
        <pointLight position={[0, 0, 6]} intensity={1.2} color={'#ffffff'} />

        {/* Solid gradient core */}
        <mesh rotation={[t * 0.4, t * 0.6, 0]}>
          <icosahedronGeometry args={[1.55, 0]} />
          <meshStandardMaterial
            color={brand.colors.accent2}
            roughness={0.25}
            metalness={0.4}
            emissive={brand.colors.accent1}
            emissiveIntensity={0.08}
          />
        </mesh>

        {/* Outer wireframe shell */}
        <mesh rotation={[t * 0.4 + 0.1, t * 0.6 - 0.05, 0]}>
          <icosahedronGeometry args={[1.7, 1]} />
          <meshBasicMaterial color={'#ffffff'} wireframe transparent opacity={0.45} />
        </mesh>

        {/* Inner accent shell for depth */}
        <mesh rotation={[-t * 0.3, t * 0.4, t * 0.2]}>
          <icosahedronGeometry args={[1.3, 0]} />
          <meshBasicMaterial color={brand.colors.accent3} wireframe transparent opacity={0.6} />
        </mesh>
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
