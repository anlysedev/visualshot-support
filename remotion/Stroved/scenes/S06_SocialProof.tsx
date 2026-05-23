import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';

const TESTIMONIALS = [
  { who: 'Mara K.', body: 'Finally a step counter that doesn’t guilt-trip me.' },
  { who: 'Theo R.', body: 'The streaks turned daily walks into a habit I look forward to.' },
  { who: 'Iris P.', body: 'Beautiful design. Stays out of my way. I love it.' },
];

export const S06_SocialProof: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerP = brandSpring(frame, fps, 0);
  const headerY = interpolate(headerP, [0, 1], [40, 0]);
  const headerOpacity = interpolate(headerP, [0, 1], [0, 1]);

  return (
    <AbsoluteFill className="bg-paper items-center justify-center">
      <div
        style={{
          position: 'absolute',
          top: 260,
          textAlign: 'center',
          width: '100%',
          opacity: headerOpacity,
          transform: `translateY(${headerY}px)`,
        }}
      >
        <Stars frame={frame} />
        <h2 style={{ fontSize: 90, fontWeight: 800, letterSpacing: -3, color: '#0A0A0A', marginTop: 20 }}>
          Loved by movers.
        </h2>
        <p style={{ fontSize: 32, color: '#52525B', marginTop: 14 }}>4.9 · App Store</p>
      </div>

      <div style={{ position: 'absolute', bottom: 240, width: '100%', display: 'flex', flexDirection: 'column', gap: 20, padding: '0 80px' }}>
        {TESTIMONIALS.map((t, i) => {
          const p = brandSpring(frame, fps, 30 + i * 15);
          const x = interpolate(p, [0, 1], [200, 0]);
          const opacity = interpolate(p, [0, 1], [0, 1]);
          return (
            <div
              key={t.who}
              style={{
                background: '#fff',
                borderRadius: 28,
                padding: '28px 30px',
                boxShadow: '0 10px 30px -16px rgba(15,23,42,0.18)',
                transform: `translateX(${x}px)`,
                opacity,
              }}
            >
              <div style={{ fontSize: 28, color: '#0A0A0A', lineHeight: 1.35, fontWeight: 500 }}>
                {t.body}
              </div>
              <div style={{ marginTop: 14, fontSize: 22, color: '#52525B', fontWeight: 600 }}>{t.who}</div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Stars: React.FC<{ frame: number }> = ({ frame }) => {
  return (
    <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
      {[0, 1, 2, 3, 4].map((i) => {
        const p = interpolate(frame, [i * 5, i * 5 + 20], [0, 1], {
          extrapolateLeft: 'clamp',
          extrapolateRight: 'clamp',
        });
        const scale = interpolate(p, [0, 1], [0.6, 1]);
        const opacity = p;
        return (
          <svg key={i} width={70} height={70} viewBox="0 0 24 24" style={{ transform: `scale(${scale})`, opacity }}>
            <defs>
              <linearGradient id={`star${i}`} x1="0" y1="0" x2="1" y2="1">
                <stop offset="0%" stopColor="#4F8CFF" />
                <stop offset="100%" stopColor="#A26BFA" />
              </linearGradient>
            </defs>
            <path
              d="M12 2l2.6 6.6L22 9.3l-5.5 4.7L18.4 22 12 18l-6.4 4 1.9-8L2 9.3l7.4-.7L12 2z"
              fill={`url(#star${i})`}
            />
          </svg>
        );
      })}
    </div>
  );
};
