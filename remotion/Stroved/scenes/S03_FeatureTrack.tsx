import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';
import { PhoneFrame } from './PhoneFrame';

export const S03_FeatureTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Phone enters from below
  const phoneIn = brandSpring(frame, fps, 0);
  const phoneY = interpolate(phoneIn, [0, 1], [200, 0]);
  const phoneOpacity = interpolate(phoneIn, [0, 1], [0, 1]);

  // Ring progress
  const ringProgress = interpolate(frame, [10, 90], [0, 1.6 * Math.PI], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stepsCount = Math.floor(interpolate(frame, [10, 90], [0, 8420], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }));

  // Label fade in
  const labelOpacity = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });
  const labelY = interpolate(frame, [30, 60], [40, 0], { extrapolateRight: 'clamp' });

  // Outro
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
          Feature 01
        </p>
        <h2 style={{ fontSize: 100, fontWeight: 800, letterSpacing: -3, color: '#0A0A0A' }}>
          Track every stride
        </h2>
      </div>

      <div style={{ transform: `translateY(${phoneY + 90}px)`, opacity: phoneOpacity }}>
        <PhoneFrame>
          <div style={{ padding: '0 36px', color: '#0A0A0A' }}>
            <h3 style={{ fontSize: 38, fontWeight: 700 }}>Today</h3>
            <p style={{ fontSize: 22, color: '#52525B', marginTop: 4 }}>Saturday, May 23</p>
            <ActivityRing progress={ringProgress} steps={stepsCount} />
            <StatsRow />
          </div>
        </PhoneFrame>
      </div>
    </AbsoluteFill>
  );
};

const ActivityRing: React.FC<{ progress: number; steps: number }> = ({ progress, steps }) => {
  const size = 420;
  const stroke = 36;
  const r = size / 2 - stroke / 2;
  const circ = 2 * Math.PI * r;
  return (
    <div style={{ display: 'flex', justifyContent: 'center', marginTop: 60 }}>
      <svg width={size} height={size} viewBox={`0 0 ${size} ${size}`}>
        <defs>
          <linearGradient id="ringGrad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#4F8CFF" />
            <stop offset="100%" stopColor="#A26BFA" />
          </linearGradient>
        </defs>
        <circle cx={size / 2} cy={size / 2} r={r} fill="none" stroke="#F0F1F4" strokeWidth={stroke} />
        <circle
          cx={size / 2}
          cy={size / 2}
          r={r}
          fill="none"
          stroke="url(#ringGrad)"
          strokeWidth={stroke}
          strokeLinecap="round"
          strokeDasharray={circ}
          strokeDashoffset={circ - (progress / (2 * Math.PI)) * circ}
          transform={`rotate(-90 ${size / 2} ${size / 2})`}
        />
        <text
          x={size / 2}
          y={size / 2}
          textAnchor="middle"
          dominantBaseline="middle"
          fontSize={86}
          fontWeight={800}
          fill="#0A0A0A"
          letterSpacing={-2}
        >
          {steps.toLocaleString()}
        </text>
        <text
          x={size / 2}
          y={size / 2 + 60}
          textAnchor="middle"
          fontSize={26}
          fill="#52525B"
        >
          steps today
        </text>
      </svg>
    </div>
  );
};

const StatsRow: React.FC = () => (
  <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
    {[
      { label: 'Distance', value: '6.2 km' },
      { label: 'Active', value: '47 min' },
      { label: 'Calories', value: '412' },
    ].map((s) => (
      <div
        key={s.label}
        style={{
          flex: 1,
          background: '#fff',
          borderRadius: 22,
          padding: '20px 16px',
          boxShadow: '0 6px 18px -10px rgba(15,23,42,0.15)',
        }}
      >
        <div style={{ fontSize: 18, color: '#52525B' }}>{s.label}</div>
        <div style={{ fontSize: 32, fontWeight: 700, marginTop: 4 }}>{s.value}</div>
      </div>
    ))}
  </div>
);
