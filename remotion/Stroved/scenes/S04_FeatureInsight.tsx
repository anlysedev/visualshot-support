import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';
import { PhoneFrame } from './PhoneFrame';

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
          Feature 02
        </p>
        <h2 style={{ fontSize: 100, fontWeight: 800, letterSpacing: -3, color: '#0A0A0A' }}>
          See your patterns
        </h2>
      </div>

      <div style={{ transform: `translateY(${phoneY + 90}px)`, opacity: phoneOpacity }}>
        <PhoneFrame>
          <div style={{ padding: '0 36px', color: '#0A0A0A' }}>
            <h3 style={{ fontSize: 38, fontWeight: 700 }}>Weekly trend</h3>
            <p style={{ fontSize: 22, color: '#52525B', marginTop: 4 }}>+24% vs last week</p>
            <BarChart frame={frame} />
            <SummaryCards />
          </div>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};

const BarChart: React.FC<{ frame: number }> = ({ frame }) => {
  const bars = [0.4, 0.55, 0.3, 0.7, 0.6, 0.85, 0.95];
  const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
  const maxH = 320;
  return (
    <div style={{ display: 'flex', gap: 16, alignItems: 'flex-end', marginTop: 50, height: maxH + 50 }}>
      {bars.map((b, i) => {
        const reveal = interpolate(frame, [20 + i * 6, 50 + i * 6], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const h = b * maxH * reveal;
        return (
          <div key={i} style={{ flex: 1, display: 'flex', flexDirection: 'column', alignItems: 'center' }}>
            <div
              style={{
                width: '100%',
                height: h,
                borderRadius: '12px 12px 0 0',
                background: 'linear-gradient(180deg,#4F8CFF 0%,#A26BFA 100%)',
              }}
            />
            <div style={{ marginTop: 12, fontSize: 22, color: '#52525B', fontWeight: 600 }}>{days[i]}</div>
          </div>
        );
      })}
    </div>
  );
};

const SummaryCards: React.FC = () => (
  <div style={{ display: 'flex', gap: 16, marginTop: 30 }}>
    {[
      { label: 'Best day', value: 'Sat' },
      { label: 'Avg / day', value: '7.4k' },
    ].map((s) => (
      <div
        key={s.label}
        style={{
          flex: 1,
          background: '#fff',
          borderRadius: 22,
          padding: '20px 18px',
          boxShadow: '0 6px 18px -10px rgba(15,23,42,0.15)',
        }}
      >
        <div style={{ fontSize: 18, color: '#52525B' }}>{s.label}</div>
        <div style={{ fontSize: 32, fontWeight: 700, marginTop: 4 }}>{s.value}</div>
      </div>
    ))}
  </div>
);
