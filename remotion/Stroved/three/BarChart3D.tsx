import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { features, brand } from '../../../lib/content';

const F = features[1];

export const BarChart3D: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Camera dolly + tilt
  const camY = interpolate(frame, [0, 90], [2.4, 1.4], { extrapolateRight: 'clamp' });
  const camZ = interpolate(frame, [0, 90], [9, 7.5], { extrapolateRight: 'clamp' });

  const groupW = 6;
  const barW = 0.55;
  const gap = 0.25;
  const totalW = F.bars.length * barW + (F.bars.length - 1) * gap;
  const startX = -totalW / 2 + barW / 2;

  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={1080}
        height={1100}
        camera={{ position: [0, camY, camZ], fov: 38 }}
        linear
      >
        <color attach="background" args={[brand.colors.paper]} />
        <ambientLight intensity={0.55} />
        <directionalLight position={[5, 8, 4]} intensity={1.5} color={'#ffffff'} />
        <directionalLight position={[-4, 3, 2]} intensity={0.7} color={brand.colors.accent2} />

        {/* Floor */}
        <mesh position={[0, -0.05, 0]} rotation={[-Math.PI / 2, 0, 0]} receiveShadow>
          <planeGeometry args={[14, 8]} />
          <meshStandardMaterial color={brand.colors.soft} roughness={0.95} />
        </mesh>

        {/* Bars */}
        {F.bars.map((b, i) => {
          const grow = spring({
            frame: frame - 15 - i * 6,
            fps,
            config: { damping: 14, stiffness: 110, mass: 0.6 },
          });
          const h = Math.max(0.001, b * 3.2 * grow);
          const x = startX + i * (barW + gap);
          // gradient via vertex colors not trivial; just use accent2 fading
          const colorMix = b; // higher bars get more accent3
          const color = colorMix > 0.7 ? brand.colors.accent3 : brand.colors.accent2;
          return (
            <group key={i} position={[x, h / 2, 0]}>
              <mesh castShadow>
                <boxGeometry args={[barW, h, barW]} />
                <meshStandardMaterial color={color} roughness={0.35} metalness={0.1} />
              </mesh>
            </group>
          );
        })}

        {/* Day labels via small flat planes — actually as 3d text we'd need Text3D from drei; skip and show in HTML overlay */}
      </ThreeCanvas>

      {/* HTML label overlay for day initials */}
      <div
        style={{
          position: 'absolute',
          left: 0,
          right: 0,
          bottom: 70,
          display: 'flex',
          justifyContent: 'center',
          gap: 38,
          color: brand.colors.inkSoft,
          fontSize: 28,
          fontWeight: 600,
        }}
      >
        {F.days.map((d, i) => (
          <span key={i} style={{ width: 32, textAlign: 'center' }}>
            {d}
          </span>
        ))}
      </div>
    </AbsoluteFill>
  );
};
