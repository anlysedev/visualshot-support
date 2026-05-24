import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';
import { brand, hook } from '../../../lib/content';

export const S02_Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // animated gradient angle for the accent word
  const gradAngle = (frame * 3) % 360;

  return (
    <AbsoluteFill style={{ backgroundColor: brand.colors.paper, alignItems: 'center', justifyContent: 'center' }}>
      {/* soft noise/gradient backdrop */}
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(1100px circle at 20% 90%, ${brand.colors.accent1}14 0%, transparent 60%),
                       radial-gradient(1100px circle at 80% 10%, ${brand.colors.accent3}14 0%, transparent 60%)`,
        }}
      />

      <div
        style={{
          position: 'absolute',
          top: 360,
          fontSize: 30,
          color: brand.colors.inkSoft,
          letterSpacing: 6,
          textTransform: 'uppercase',
          opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        {hook.eyebrow}
      </div>

      <div
        style={{
          display: 'flex',
          gap: 36,
          flexWrap: 'wrap',
          justifyContent: 'center',
          maxWidth: 900,
        }}
      >
        {hook.headline.map((w, i) => {
          const p = brandSpring(frame, fps, 12 + i * 10);
          const opacity = interpolate(p, [0, 1], [0, 1]);
          // alternate entry direction per word
          const tx = interpolate(p, [0, 1], [i % 2 === 0 ? -120 : 120, 0]);
          const isAccent = i === hook.accentIndex;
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
                  ? `conic-gradient(from ${gradAngle}deg, ${brand.colors.accent1}, ${brand.colors.accent2}, ${brand.colors.accent3}, ${brand.colors.accent1})`
                  : 'transparent',
                WebkitBackgroundClip: isAccent ? 'text' : 'initial',
                backgroundClip: isAccent ? 'text' : 'initial',
                WebkitTextFillColor: isAccent ? 'transparent' : brand.colors.ink,
                color: isAccent ? 'transparent' : brand.colors.ink,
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
          color: brand.colors.inkSoft,
          fontWeight: 500,
          opacity: interpolate(frame, [70, 110], [0, 1], { extrapolateRight: 'clamp' }),
        }}
      >
        {hook.sub}
      </div>
    </AbsoluteFill>
  );
};
