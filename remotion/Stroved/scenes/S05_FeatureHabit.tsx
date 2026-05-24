import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, spring } from 'remotion';
import { brandSpring } from '../easing';
import { PhoneFrame } from './PhoneFrame';
import { brand, features } from '../../../lib/content';

const F = features[2];

export const S05_FeatureHabit: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = brandSpring(frame, fps, 0);
  const phoneY = interpolate(phoneIn, [0, 1], [200, 0]);
  const phoneOpacity = interpolate(phoneIn, [0, 1], [0, 1]);

  const labelOpacity = interpolate(frame, [20, 50], [0, 1], { extrapolateRight: 'clamp' });
  const labelY = interpolate(frame, [20, 50], [40, 0], { extrapolateRight: 'clamp' });
  const outroOpacity = interpolate(frame, [100, 120], [1, 0], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' });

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
            <HabitGrid frame={frame} fps={fps} />
            <NextMilestone />
          </div>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};

const HabitGrid: React.FC<{ frame: number; fps: number }> = ({ frame, fps }) => {
  const cells = Array.from({ length: F.gridCols * F.gridRows }, (_, idx) => idx);
  const size = 54;
  const gap = 12;
  return (
    <div
      style={{
        marginTop: 40,
        display: 'grid',
        gridTemplateColumns: `repeat(${F.gridCols}, ${size}px)`,
        gridAutoRows: `${size}px`,
        gap,
        justifyContent: 'center',
      }}
    >
      {cells.map((idx) => {
        const filled = idx < F.filledCount;
        const recent = idx >= F.recentStart && filled;
        const reveal = spring({
          frame: frame - 15 - idx * 0.6,
          fps,
          config: { damping: 16, stiffness: 130, mass: 0.5 },
        });
        return (
          <div
            key={idx}
            style={{
              borderRadius: 12,
              background: filled ? (recent ? brand.colors.accent2 : brand.colors.accent1) : brand.colors.soft,
              transform: `scale(${reveal})`,
              opacity: reveal,
              boxShadow: recent ? `0 0 14px ${brand.colors.accent2}80` : 'none',
            }}
          />
        );
      })}
    </div>
  );
};

const NextMilestone: React.FC = () => (
  <div
    style={{
      marginTop: 40,
      background: brand.colors.card,
      borderRadius: 22,
      padding: '24px 20px',
      boxShadow: '0 6px 18px -10px rgba(15,23,42,0.15)',
    }}
  >
    <div style={{ fontSize: 20, color: brand.colors.inkSoft }}>{F.nextMilestoneLabel}</div>
    <div style={{ fontSize: 32, fontWeight: 700, marginTop: 6 }}>{F.nextMilestoneValue}</div>
  </div>
);
