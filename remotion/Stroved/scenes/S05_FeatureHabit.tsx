import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';
import { PhoneFrame } from './PhoneFrame';

const COLS = 7;
const ROWS = 8;
const FILLED_COUNT = 46;
const RECENT_START = 28;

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
    <AbsoluteFill className="bg-paper items-center justify-center" style={{ opacity: outroOpacity }}>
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
        <p style={{ fontSize: 28, color: '#52525B', letterSpacing: 4, textTransform: 'uppercase', marginBottom: 12 }}>
          Feature 03
        </p>
        <h2 style={{ fontSize: 100, fontWeight: 800, letterSpacing: -3, color: '#0A0A0A' }}>
          Build the habit
        </h2>
      </div>

      <div style={{ transform: `translateY(${phoneY + 90}px)`, opacity: phoneOpacity }}>
        <PhoneFrame>
          <div style={{ padding: '0 36px', color: '#0A0A0A' }}>
            <h3 style={{ fontSize: 38, fontWeight: 700 }}>Streak · 18 days</h3>
            <p style={{ fontSize: 22, color: '#52525B', marginTop: 4 }}>You&apos;re on a roll.</p>
            <HabitGrid frame={frame} />
            <NextMilestone />
          </div>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};

const HabitGrid: React.FC<{ frame: number }> = ({ frame }) => {
  const cells = Array.from({ length: COLS * ROWS }, (_, idx) => idx);
  const size = 54;
  const gap = 12;
  return (
    <div
      style={{
        marginTop: 40,
        display: 'grid',
        gridTemplateColumns: `repeat(${COLS}, ${size}px)`,
        gridAutoRows: `${size}px`,
        gap,
        justifyContent: 'center',
      }}
    >
      {cells.map((idx) => {
        const filled = idx < FILLED_COUNT;
        const recent = idx >= RECENT_START && filled;
        const reveal = interpolate(frame, [15 + idx * 0.6, 30 + idx * 0.6], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        return (
          <div
            key={idx}
            style={{
              borderRadius: 12,
              background: filled ? (recent ? '#A26BFA' : '#4F8CFF') : '#F0F1F4',
              transform: `scale(${reveal})`,
              opacity: reveal,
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
      background: '#fff',
      borderRadius: 22,
      padding: '24px 20px',
      boxShadow: '0 6px 18px -10px rgba(15,23,42,0.15)',
    }}
  >
    <div style={{ fontSize: 20, color: '#52525B' }}>Next milestone</div>
    <div style={{ fontSize: 32, fontWeight: 700, marginTop: 6 }}>21 day streak · in 3 days</div>
  </div>
);
