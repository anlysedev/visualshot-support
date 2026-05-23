import { Composition, registerRoot } from 'remotion';
import { StrovedAd, FPS, DURATION_FRAMES, WIDTH, HEIGHT } from './Stroved/Composition';
import './tailwind.css';

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Composition
        id="Stroved"
        component={StrovedAd}
        durationInFrames={DURATION_FRAMES}
        fps={FPS}
        width={WIDTH}
        height={HEIGHT}
      />
    </>
  );
};

registerRoot(RemotionRoot);
