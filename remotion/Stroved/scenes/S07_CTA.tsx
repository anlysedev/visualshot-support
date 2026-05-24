import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring, popSpring } from '../easing';
import { brand, cta } from '../../../lib/content';

export const S07_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wordmark = brandSpring(frame, fps, 0);
  const wordmarkY = interpolate(wordmark, [0, 1], [40, 0]);
  const wordmarkOp = interpolate(wordmark, [0, 1], [0, 1]);

  // continuous gradient shimmer on the wordmark after it appears
  const shimmer = (frame * 4) % 200;

  const taglineOp = interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' });
  const taglineY = interpolate(frame, [10, 30], [30, 0], { extrapolateRight: 'clamp' });

  const buttonP = popSpring(frame, fps, 24);
  const buttonScale = interpolate(buttonP, [0, 1], [0.7, 1]);
  const buttonOp = interpolate(buttonP, [0, 1], [0, 1]);

  // continuous halo pulse on the button
  const halo = (Math.sin(frame / 6) + 1) / 2;

  const urlOp = interpolate(frame, [50, 75], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: brand.colors.paper,
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <div style={{ textAlign: 'center', maxWidth: 900 }}>
        <h2
          style={{
            fontSize: 140,
            fontWeight: 800,
            letterSpacing: -5,
            background: `linear-gradient(90deg, ${brand.colors.ink} 0%, ${brand.colors.ink} ${shimmer - 50}%, ${brand.colors.accent2} ${shimmer}%, ${brand.colors.ink} ${shimmer + 50}%, ${brand.colors.ink} 100%)`,
            WebkitBackgroundClip: 'text',
            backgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            color: 'transparent',
            opacity: wordmarkOp,
            transform: `translateY(${wordmarkY}px)`,
          }}
        >
          {cta.headline}
        </h2>
        <p
          style={{
            fontSize: 44,
            color: brand.colors.inkSoft,
            fontWeight: 500,
            marginTop: 16,
            opacity: taglineOp,
            transform: `translateY(${taglineY}px)`,
          }}
        >
          {cta.sub}
        </p>

        <div
          style={{
            marginTop: 80,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            padding: '28px 48px',
            borderRadius: 100,
            background: brand.colors.ink,
            color: '#fff',
            fontSize: 42,
            fontWeight: 700,
            transform: `scale(${buttonScale})`,
            opacity: buttonOp,
            boxShadow:
              `0 30px 50px -20px rgba(15,23,42,0.45), 0 0 0 ${10 + halo * 24}px rgba(162,107,250,${0.05 + halo * 0.15})`,
          }}
        >
          <svg width={42} height={42} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M16.365 12.84c-.022-2.27 1.85-3.36 1.934-3.412-1.054-1.54-2.696-1.75-3.28-1.775-1.4-.142-2.73.825-3.443.825-.71 0-1.808-.804-2.973-.78-1.532.022-2.944.89-3.732 2.262-1.59 2.755-.407 6.83 1.142 9.067.757 1.094 1.66 2.323 2.846 2.28 1.143-.046 1.575-.74 2.957-.74 1.38 0 1.77.74 2.974.717 1.227-.022 2.005-1.116 2.756-2.218.87-1.273 1.227-2.51 1.247-2.575-.027-.012-2.391-.918-2.413-3.642zM13.92 6.04c.63-.764 1.054-1.823.937-2.88-.906.036-2.005.604-2.655 1.37-.583.677-1.094 1.757-.956 2.793 1.012.077 2.045-.514 2.674-1.283z" />
          </svg>
          {cta.button}
        </div>

        <p style={{ marginTop: 60, fontSize: 32, color: brand.colors.inkSoft, opacity: urlOp, letterSpacing: 1 }}>
          {cta.url}
        </p>
      </div>
    </AbsoluteFill>
  );
};
