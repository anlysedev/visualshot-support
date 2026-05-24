import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { brandSpring } from '../easing';
import { PhoneFrame } from './PhoneFrame';
import { brand, features } from '../../../lib/content';

const F = features[1];

export const S04_FeatureInsight: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = brandSpring(frame, fps, 0);
  const phoneY = interpolate(phoneIn, [0, 1], [200, 0]);
  const phoneOpacity = interpolate(phoneIn, [0, 1], [0, 1]);

  const labelOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateRight: 'clamp' });
  const labelY = interpolate(frame, [20, 50], [40, 0], { extrapolateRight: 'clamp' });
  const outroOpacity = interpolate(frame, [120, 150], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.colors.paper,
        alignItems: 'center',
        justifyContent: 'center',
        opacity: outroOpacity,
      }}
    >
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

      <div style={{ transform: `translateY(${phoneY + 90}px)`, opacity: phoneOpacity }}>
        <PhoneFrame>
          <div style={{ padding: '0 36px', color: brand.colors.ink }}>
            <h3 style={{ fontSize: 38, fontWeight: 700 }}>{F.screenTitle}</h3>
            <p style={{ fontSize: 22, color: brand.colors.inkSoft, marginTop: 4 }}>{F.screenSubtitle}</p>
            <BarChart frame={frame} fps={fps} />
            <SummaryCards />
          </div>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};

const BarChart: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const maxH = 320;
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', marginTop: 50, height: maxH + 50 }}>
      {F.bars.map((b, i) => {
        const grow = spring({
          frame: frame - 15 - i * 5,
          fps,
          config: { damping: 14, stiffness: 110, mass: 0.6 },
        });
        const h = b * maxH * grow;
        return (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              style={{
                width: '100%',
                height: h,
                borderRadius: '12px 12px 0 0',
                background: `linear-gradient(180deg, ${brand.colors.accent1} 0%, ${brand.colors.accent2} 100%)`,
                boxShadow: `0 -8px 24px -8px ${brand.colors.accent2}66`,
              }}
            />
            <div style={{ marginTop: 12, fontSize: 22, color: brand.colors.inkSoft, fontWeight: 600 }}>
              {F.days[i]}
            </div>
          </div>
        );
      })}
    </div>
  );
};

const SummaryCards: React.FC = () => (
  <div style={{ display: 'flex', gap: 16, marginTop: 30 }}>
    {F.summary.map((s) => (
      <div
        key={s.label}
        style={{
          flex: 1,
          background: brand.colors.card,
          borderRadius: 22,
          padding: '20px 18px',
          boxShadow: '0 6px 18px -10px rgba(15,23,42,0.15)',
        }}
      >
        <div style={{ fontSize: 18, color: brand.colors.inkSoft }}>{s.label}</div>
        <div style={{ fontSize: 32, fontWeight: 700, marginTop: 4 }}>{s.value}</div>
      </div>
    ))}
  </div>
);
