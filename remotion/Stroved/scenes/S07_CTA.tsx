import { AbsoluteFill, useCurrentFrame, useVideoConfig, interpolate } from 'remotion';
import { brandSpring, popSpring } from '../easing';

export const S07_CTA: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const wordmark = brandSpring(frame, fps, 0);
  const wordmarkY = interpolate(wordmark, [0, 1], [40, 0]);
  const wordmarkOp = interpolate(wordmark, [0, 1], [0, 1]);

  const taglineOp = interpolate(frame, [10, 30], [0, 1], { extrapolateRight: 'clamp' });
  const taglineY = interpolate(frame, [10, 30], [30, 0], { extrapolateRight: 'clamp' });

  const buttonP = popSpring(frame, fps, 24);
  const buttonScale = interpolate(buttonP, [0, 1], [0.7, 1]);
  const buttonOp = interpolate(buttonP, [0, 1], [0, 1]);

  // pulse on the button after appearing
  const pulse = interpolate(frame, [60, 70, 80], [0, 1, 0], { extrapolateRight: 'clamp' });

  const urlOp = interpolate(frame, [50, 75], [0, 1], { extrapolateRight: 'clamp' });

  return (
    <AbsoluteFill className="bg-paper items-center justify-center">
      <div style={{ textAlign: 'center', maxWidth: 900 }}>
        <h2
          style={{
            fontSize: 140,
            fontWeight: 800,
            letterSpacing: -5,
            color: '#0A0A0A',
            opacity: wordmarkOp,
            transform: `translateY(${wordmarkY}px)`,
          }}
        >
          Stroved.
        </h2>
        <p
          style={{
            fontSize: 44,
            color: '#52525B',
            fontWeight: 500,
            marginTop: 16,
            opacity: taglineOp,
            transform: `translateY(${taglineY}px)`,
          }}
        >
          Move with intent.
        </p>

        <div
          style={{
            marginTop: 80,
            display: 'inline-flex',
            alignItems: 'center',
            gap: 18,
            padding: '28px 48px',
            borderRadius: 100,
            background: '#0A0A0A',
            color: '#fff',
            fontSize: 42,
            fontWeight: 700,
            transform: `scale(${buttonScale + pulse * 0.05})`,
            opacity: buttonOp,
            boxShadow:
              '0 30px 50px -20px rgba(15,23,42,0.45), 0 0 0 ' +
              `${pulse * 18}px rgba(162,107,250,${0.15 * (1 - pulse)})`,
          }}
        >
          <svg width={42} height={42} viewBox="0 0 24 24" fill="currentColor" aria-hidden>
            <path d="M16.365 12.84c-.022-2.27 1.85-3.36 1.934-3.412-1.054-1.54-2.696-1.75-3.28-1.775-1.4-.142-2.73.825-3.443.825-.71 0-1.808-.804-2.973-.78-1.532.022-2.944.89-3.732 2.262-1.59 2.755-.407 6.83 1.142 9.067.757 1.094 1.66 2.323 2.846 2.28 1.143-.046 1.575-.74 2.957-.74 1.38 0 1.77.74 2.974.717 1.227-.022 2.005-1.116 2.756-2.218.87-1.273 1.227-2.51 1.247-2.575-.027-.012-2.391-.918-2.413-3.642zM13.92 6.04c.63-.764 1.054-1.823.937-2.88-.906.036-2.005.604-2.655 1.37-.583.677-1.094 1.757-.956 2.793 1.012.077 2.045-.514 2.674-1.283z" />
          </svg>
          Download for iPhone
        </div>

        <p style={{ marginTop: 60, fontSize: 32, color: '#52525B', opacity: urlOp, letterSpacing: 1 }}>
          stroved.com
        </p>
      </div>
    </AbsoluteFill>
  );
};
