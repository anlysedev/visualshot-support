import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';

const WORDS = ['Move', 'with', 'intent.'];

export const S02_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill className="bg-paper items-center justify-center">
      <div style={{ position: 'absolute', top: 380, fontSize: 30, color: '#52525B', letterSpacing: 4, textTransform: 'uppercase' }}>
        Why Stroved
      </div>

      <div style={{ display: 'flex', gap: 36, flexWrap: 'wrap', justifyContent: 'center', maxWidth: 900 }}>
        {WORDS.map((w, i) => {
          const p = brandSpring(frame, fps, 8 + i * 10);
          const opacity = interpolate(p, [0, 1], [0, 1]);
          const tx = interpolate(p, [0, 1], [80, 0]);
          const isAccent = i === WORDS.length - 1;
          return (
            <span
              key={i}
              style={{
                fontSize: 170,
                fontWeight: 800,
                letterSpacing: -4,
                opacity,
                transform: `translateX(${tx}px)`,
                background: isAccent
                  ? 'linear-gradient(135deg,#4F8CFF 0%,#A26BFA 50%,#FF8BD1 100%)'
                  : 'transparent',
                WebkitBackgroundClip: isAccent ? 'text' : 'initial',
                backgroundClip: isAccent ? 'text' : 'initial',
                WebkitTextFillColor: isAccent ? 'transparent' : '#0A0A0A',
                color: isAccent ? 'transparent' : '#0A0A0A',
              }}
            >
              {w}
            </span>
          );
        })}
      </div>

      <div
        style={{
          position: 'absolute',
          bottom: 380,
          fontSize: 40,
          color: '#52525B',
          fontWeight: 500,
          opacity: interpolate(frame, [60, 100], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        Designed in 9:16. Made for the way you scroll.
      </div>
    </AbsoluteFill>
  );
};
