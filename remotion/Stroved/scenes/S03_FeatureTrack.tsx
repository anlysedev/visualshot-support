import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';
import { PhoneFrame } from './PhoneFrame';
import { brand, features } from '../../../lib/content';

const F = features[0];

export const S03_FeatureTrack: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const phoneIn = brandSpring(frame, fps, 0);
  const phoneY = interpolate(phoneIn, [0, 1], [200, 0]);
  const phoneOpacity = interpolate(phoneIn, [0, 1], [0, 1]);
  // subtle 3D tilt on entry
  const tilt = interpolate(phoneIn, [0, 1], [-12, 0]);

  const ringProgress = interpolate(frame, [10, 90], [0, F.progress * 2 * Math.PI], {
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const stepsCount = Math.floor(
    interpolate(frame, [10, 90], [0, F.steps], {
      extrapolateLeft: 'clamp',
      extrapolateRight: 'clamp',
    }),
  );

  const labelOpacity = interpolate(frame, [30, 60], [0, 1], { extrapolateRight: 'clamp' });
  const labelY = interpolate(frame, [30, 60], [40, 0], { extrapolateRight: 'clamp' });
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

      <div
        style={{
          perspective: 1400,
          transform: `translateY(${phoneY + 90}px)`,
          opacity: phoneOpacity,
        }}
      >
        <div style={{ transform: `rotateY(${tilt}deg) rotateX(${tilt * 0.4}deg)`, transformStyle: 'preserve-3d' }}>
          <PhoneFrame>
            <div style={{ padding: '0 36px', color: brand.colors.ink }}>
              <h3 style={{ fontSize: 38, fontWeight: 700 }}>{F.screenTitle}</h3>
              <p style={{ fontSize: 22, color: brand.colors.inkSoft, marginTop: 4 }}>{F.screenSubtitle}</p>
              <ActivityRing progress={ringProgress} steps={stepsCount} frame={frame} />
              <StatsRow />
            </div>
          </PhoneFrame>
        </div>
      </div>
    </AbsoluteFill>
  );
};

const ActivityRing: React.FC<{ progress: number; steps: number; frame: number }> = ({ progress, steps, frame }) => {
  const size = 420;
  const stroke = 36;
  const r = size / 2 - stroke / 2;
  const circ = 2 * Math.PI * r;
  // sparkle dots along the ring tip
  const tipAngle = -Math.PI / 2 + progress;
  const sparkles = [0, 1, 2, 3, 4].map((i) => {
    const offset = (i - 2) * 0.12;
    const a = tipAngle + offset;
    return {
      x: size / 2 + Math.cos(a) * r,
      y: size / 2 + Math.sin(a) * r,
      opacity: Math.max(0, 1 - Math.abs(offset) * 5) * Math.min(1, frame / 30),
    };
  });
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
        {sparkles.map((s, i) => (
          <circle key={i} cx={s.x} cy={s.y} r={6} fill="#fff" opacity={s.opacity} />
        ))}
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
        <text x={size / 2} y={size / 2 + 60} textAnchor="middle" fontSize={26} fill="#52525B">
          steps today
        </text>
      </svg>
    </div>
  );
};

const StatsRow: React.FC = () => (
  <div style={{ display: 'flex', gap: 16, marginTop: 40 }}>
    {F.stats.map((s) => (
      <div
        key={s.label}
        style={{
          flex: 1,
          background: brand.colors.card,
          borderRadius: 22,
          padding: '20px 16px',
          boxShadow: '0 6px 18px -10px rgba(15,23,42,0.15)',
        }}
      >
        <div style={{ fontSize: 18, color: brand.colors.inkSoft }}>{s.label}</div>
        <div style={{ fontSize: 32, fontWeight: 700, marginTop: 4 }}>{s.value}</div>
      </div>
    ))}
  </div>
);
