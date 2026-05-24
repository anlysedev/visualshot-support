import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring } from '../easing';
import { brand } from '../../../lib/content';
import { GlassCore } from '../three/GlassCore';

export const S01_BrandReveal: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const sweep = interpolate(frame, [0, 60], [-100, 100], { extrapolateRight: 'clamp' });
  const coreOpacity = interpolate(frame, [0, 30], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill style={{ backgroundColor: brand.colors.paper, alignItems: 'center', justifyContent: 'center' }}>
      <div
        style={{
          position: 'absolute',
          inset: 0,
          background: `radial-gradient(900px circle at 50% 35%, ${brand.colors.accent2}1A 0%, transparent 60%)`,
        }}
      />

      {/* Three.js glass core behind the wordmark */}
      <div style={{ position: 'absolute', top: 320, left: 0, right: 0, height: 600, opacity: coreOpacity }}>
        <GlassCore />
      </div>

      <div style={{ position: 'relative', display: 'flex', zIndex: 2 }}>
        {brand.name.split('').map((ch, i) => {
          const p = brandSpring(frame, fps, 12 + i * 3);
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
                color: brand.colors.ink,
                opacity,
                transform: `translateY(${ty}px)`,
              }}
            >
              {ch}
            </span>
          );
        })}
      </div>

      <div
        style={{
          marginTop: 30,
          width: 600,
          height: 6,
          borderRadius: 3,
          overflow: 'hidden',
          background: brand.colors.soft,
          opacity: interpolate(frame, [35, 60], [0, 1], { extrapolateRight: 'clamp' }),
          zIndex: 2,
        }}
      >
        <div
          style={{
            width: '100%',
            height: '100%',
            background: `linear-gradient(90deg,${brand.colors.accent1} 0%,${brand.colors.accent2} 50%,${brand.colors.accent3} 100%)`,
            transform: `translateX(${sweep}%)`,
          }}
        />
      </div>

      <div
        style={{
          marginTop: 36,
          fontSize: 36,
          color: brand.colors.inkSoft,
          fontWeight: 500,
          letterSpacing: 1,
          opacity: interpolate(frame, [55, 85], [0, 1], { extrapolateRight: 'clamp' }),
          zIndex: 2,
        }}
      >
        {brand.subTagline}
      </div>
    </AbsoluteFill>
  );
};
