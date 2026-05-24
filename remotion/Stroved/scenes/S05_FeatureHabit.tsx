import { AbsoluteFill, useCurrentFrame, interpolate } from 'remotion';
import { brand, features } from '../../../lib/content';
import { StreakCubes } from '../three/StreakCubes';

const F = features[2];

export const S05_FeatureHabit: React.FC = () => {
  const frame = useCurrentFrame();

  const labelOpacity = interpolate(frame, [10, 40], [0, 1], { extrapolateRight: 'clamp' });
  const labelY = interpolate(frame, [10, 40], [40, 0], { extrapolateRight: 'clamp' });
  const cubesOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateRight: 'clamp' });
  const outroOpacity = interpolate(frame, [100, 120], [1, 0], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  return (
    <AbsoluteFill style={{ backgroundColor: brand.colors.paper, opacity: outroOpacity }}>
      <div
        style={{
          position: 'absolute',
          top: 220,
          textAlign: 'center',
          width: '100%',
          opacity: labelOpacity,
          transform: `translateY(${labelY}px)`,
        }}
      >
        <p style={{ fontSize: 28, color: brand.colors.inkSoft, letterSpacing: 4, textTransform: 'uppercase', marginBottom: 12 }}>
          {F.eyebrow}
        </p>
        <h2 style={{ fontSize: 100, fontWeight: 800, letterSpacing: -3, color: brand.colors.ink }}>
          {F.headline}
        </h2>
      </div>

      <div style={{ position: 'absolute', inset: '440px 0 240px 0', opacity: cubesOpacity }}>
        <StreakCubes />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 180,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [60, 90], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <p style={{ fontSize: 30, color: brand.colors.inkSoft }}>{F.nextMilestoneLabel}</p>
        <p style={{ fontSize: 40, fontWeight: 700, color: brand.colors.ink, marginTop: 4 }}>
          {F.nextMilestoneValue}
        </p>
      </div>
    </AbsoluteFill>
  );
};
