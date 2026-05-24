import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate, random } from 'remotion';
import { brandSpring } from '../easing';
import { brand, proof } from '../../../lib/content';

export const S06_SocialProof: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerP = brandSpring(frame, fps, 0);
  const headerY = interpolate(headerP, [0, 1], [40, 0]);
  const headerOpacity = interpolate(headerP, [0, 1], [0, 1]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.colors.paper,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <SparkleField frame={frame} />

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
        <h2 style={{ fontSize: 90, fontWeight: 800, letterSpacing: -3, color: brand.colors.ink, marginTop: 20 }}>
          {proof.headline}
        </h2>
        <p style={{ fontSize: 32, color: brand.colors.inkSoft, marginTop: 14 }}>{proof.rating}</p>
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 200,
          width: '100%',
          display: 'flex',
          flexDirection: 'column',
          gap: 20,
          padding: '0 80px',
          perspective: 1600,
        }}
      >
        {proof.testimonials.map((t, i) => {
          const p = brandSpring(frame, fps, 30 + i * 15);
          const x = interpolate(p, [0, 1], [240, 0]);
          const rotY = interpolate(p, [0, 1], [-20, 0]);
          const opacity = interpolate(p, [0, 1], [0, 1]);
          return (
            <div
              key={t.who}
              style={{
                background: brand.colors.card,
                borderRadius: 28,
                padding: '28px 30px',
                boxShadow: '0 10px 30px -16px rgba(15,23,42,0.18)',
                transform: `translateX(${x}px) rotateY(${rotY}deg)`,
                opacity,
                transformStyle: 'preserve-3d',
              }}
            >
              <div style={{ fontSize: 28, color: brand.colors.ink, lineHeight: 1.35, fontWeight: 500 }}>
                {t.body}
              </div>
              <div style={{ marginTop: 14, fontSize: 22, color: brand.colors.inkSoft, fontWeight: 600 }}>
                {t.who}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

const Stars: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ display: 'flex', justifyContent: 'center', gap: 12 }}>
    {[0, 1, 2, 3, 4].map((i) => {
      const p = interpolate(frame, [i * 5, i * 5 + 20], [0, 1], {
        extrapolateLeft: 'clamp',
        extrapolateRight: 'clamp',
      });
      const scale = interpolate(p, [0, 1], [0.6, 1]);
      return (
        <svg key={i} width={70} height={70} viewBox="0 0 24 24" style={{ transform: `scale(${scale})`, opacity: p }}>
          <defs>
            <linearGradient id={`star${i}`} x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor={brand.colors.accent1} />
              <stop offset="100%" stopColor={brand.colors.accent2} />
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

const SparkleField: React.FC<{ frame: number }> = ({ frame }) => {
  const W = 1080;
  const H = 1920;
  const dots = Array.from({ length: 40 }, (_, i) => {
    const seed = i + 1;
    const x = random(`x${seed}`) * W;
    const y = random(`y${seed}`) * H;
    const delay = Math.floor(random(`d${seed}`) * 20);
    const dur = 25;
    const t = Math.max(0, frame - delay);
    const phase = (t % (dur * 2)) / dur;
    const op = phase < 1 ? phase : 2 - phase;
    const size = 4 + random(`s${seed}`) * 6;
    const color =
      random(`c${seed}`) > 0.5 ? brand.colors.accent1 : random(`c2${seed}`) > 0.5 ? brand.colors.accent2 : brand.colors.accent3;
    return { x, y, op, size, color };
  });
  return (
    <svg width={W} height={H} style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
      {dots.map((d, i) => (
        <circle key={i} cx={d.x} cy={d.y} r={d.size} fill={d.color} opacity={d.op * 0.6} />
      ))}
    </svg>
  );
};
