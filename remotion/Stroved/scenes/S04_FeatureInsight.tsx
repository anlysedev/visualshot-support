import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';
import { brand, features } from '../../../lib/content';
import { BarChart3D } from '../three/BarChart3D';

const F = features[1];

export const S04_FeatureInsight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const labelOpacity = interpolate(frame, [10, 40], [0, 1], { extrapolateRight: 'clamp' });
  const labelY = interpolate(frame, [10, 40], [40, 0], { extrapolateRight: 'clamp' });
  const chartOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateRight: 'clamp' });
  const outroOpacity = interpolate(frame, [120, 150], [1, 0], {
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

      <div style={{ position: 'absolute', inset: '500px 0 200px 0', opacity: chartOpacity }}>
        <BarChart3D />
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 200,
          width: '100%',
          textAlign: 'center',
          opacity: interpolate(frame, [60, 90], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <p style={{ fontSize: 30, color: brand.colors.inkSoft, marginBottom: 24 }}>
          {F.screenSubtitle}
        </p>
        <div style={{ display: 'inline-flex', gap: 18 }}>
          {F.summary.map((s) => (
            <div
              key={s.label}
              style={{
                background: brand.colors.card,
                borderRadius: 22,
                padding: '18px 28px',
                boxShadow: '0 10px 30px -18px rgba(15,23,42,0.18)',
              }}
            >
              <div style={{ fontSize: 18, color: brand.colors.inkSoft }}>{s.label}</div>
              <div style={{ fontSize: 36, fontWeight: 700, color: brand.colors.ink, marginTop: 4 }}>
                {s.value}
              </div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};
