import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';

const WORD = 'Stroved';

export const S01_BrandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // background gradient sweep
  const sweep = interpolate(frame, [0, 60], [-100, 100], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill className="bg-paper items-center justify-center">
      {/* subtle gradient backdrop wash */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(900px circle at 50% 40%, rgba(162,107,250,0.08) 0%, transparent 60%)',
        }}
      />

      <div style={{ position: 'relative', display: 'flex' }}>
        {WORD.split('').map((ch, i) => {
          const p = brandSpring(frame, fps, i * 3);
          const opacity = interpolate(p, [0, 1], [0, 1]);
          const ty = interpolate(p, [0, 1], [60, 0]);
          return (
            <span
              key={i}
              style={{
                display: 'inline-block',
                fontSize: 220,
                fontWeight: 800,
                letterSpacing: -6,
                color: '#0A0A0A',
                opacity,
                transform: `translateY(${ty}px)`,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>

      {/* underline gradient sweep */}
      <div
        style={{
          marginTop: 30,
          width: 600,
          height: 6,
          borderRadius: 3,
          overflow: 'hidden',
          background: '#F0F1F4',
          opacity: interpolate(frame, [25, 50], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background:
              'linear-gradient(90deg,#4F8CFF 0%,#A26BFA 50%,#FF8BD1 100%)',
            transform: `translateX(${sweep}%)`,
          }}
        />
      </div>

      <div
        style={{
          marginTop: 36,
          fontSize: 36,
          color: '#52525B',
          fontWeight: 500,
          letterSpacing: 1,
          opacity: interpolate(frame, [50, 80], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        The mindful movement app
      </div>
    </AbsoluteFill>
  );
};
