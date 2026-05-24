import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { ThreeCanvas } from '@remotion/three';
import { features, brand } from '../../../lib/content';

const F = features[2];

export const StreakCubes: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const total = F.gridCols * F.gridRows;
  const cubeSize = 0.45;
  const gap = 0.12;
  const gridW = F.gridCols * cubeSize + (F.gridCols - 1) * gap;
  const gridH = F.gridRows * cubeSize + (F.gridRows - 1) * gap;
  const startX = -gridW / 2 + cubeSize / 2;
  const startY = gridH / 2 - cubeSize / 2;

  // Camera dolly in toward last (recent) cells
  const camZ = interpolate(frame, [0, 90], [7.5, 5.5], { extrapolateRight: 'clamp' });
  const camY = interpolate(frame, [0, 90], [0.4, -0.4], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill>
      <ThreeCanvas
        width={1080}
        height={1240}
        camera={{ position: [0, camY, camZ], fov: 40 }}
        linear
      >
        <color attach="background" args={[brand.colors.paper]} />
        <ambientLight intensity={0.6} />
        <directionalLight position={[4, 6, 5]} intensity={1.2} />
        <directionalLight position={[-3, 2, 3]} intensity={0.6} color={brand.colors.accent2} />

        {Array.from({ length: total }, (_, idx) => {
          const col = idx % F.gridCols;
          const row = Math.floor(idx / F.gridCols);
          const x = startX + col * (cubeSize + gap);
          const y = startY - row * (cubeSize + gap);

          const filled = idx < F.filledCount;
          const recent = idx >= F.recentStart && filled;
          const delay = 10 + idx * 0.8;
          const rise = spring({
            frame: frame - delay,
            fps,
            config: { damping: 16, stiffness: 130, mass: 0.5 },
          });
          const z = interpolate(rise, [0, 1], [-1.5, 0]);
          const opacity = filled ? rise : interpolate(rise, [0, 1], [0, 0.35]);
          // recent cubes get a subtle pulse glow
          const pulse = recent ? Math.sin((frame - delay) / 6) * 0.05 + 1 : 1;

          const color = filled ? (recent ? brand.colors.accent2 : brand.colors.accent1) : brand.colors.soft;
          return (
            <group key={idx} position={[x, y, z]} scale={pulse}>
              <mesh>
                <boxGeometry args={[cubeSize, cubeSize, cubeSize * 0.6]} />
                <meshStandardMaterial
                  color={color}
                  roughness={0.4}
                  metalness={recent ? 0.3 : 0.05}
                  transparent
                  opacity={opacity}
                  emissive={recent ? brand.colors.accent2 : '#000000'}
                  emissiveIntensity={recent ? 0.15 : 0}
                />
              </mesh>
            </group>
          );
        })}
      </ThreeCanvas>
    </AbsoluteFill>
  );
};
