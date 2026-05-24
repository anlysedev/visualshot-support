import { AbsoluteFill, Sequence, useVideoConfig } from 'remotion';
import { S01_BrandReveal } from './scenes/S01_BrandReveal';
import { S02_Hook } from './scenes/S02_Hook';
import { S03_FeatureTrack } from './scenes/S03_FeatureTrack';
import { S04_FeatureInsight } from './scenes/S04_FeatureInsight';
import { S05_FeatureHabit } from './scenes/S05_FeatureHabit';
import { S06_SocialProof } from './scenes/S06_SocialProof';
import { S07_CTA } from './scenes/S07_CTA';

export const FPS = 30;
export const WIDTH = 1080;
export const HEIGHT = 1920;
export const DURATION_FRAMES = 30 * FPS; // 30s = 900 frames

const sec = (s: number) => s * FPS;

export const StrovedAd: React.FC = () => {
  useVideoConfig();
  return (
    <AbsoluteFill className="bg-paper" style={{ fontFamily: 'Inter, sans-serif' }}>
      <Sequence from={0} durationInFrames={sec(3)}>
        <S01_BrandReveal />
      </Sequence>
      <Sequence from={sec(3)} durationInFrames={sec(5)}>
        <S02_Hook />
      </Sequence>
      <Sequence from={sec(8)} durationInFrames={sec(5)}>
        <S03_FeatureTrack />
      </Sequence>
      <Sequence from={sec(13)} durationInFrames={sec(5)}>
        <S04_FeatureInsight />
      </Sequence>
      <Sequence from={sec(18)} durationInFrames={sec(4)}>
        <S05_FeatureHabit />
      </Sequence>
      <Sequence from={sec(22)} durationInFrames={sec(5)}>
        <S06_SocialProof />
      </Sequence>
      <Sequence from={sec(27)} durationInFrames={sec(3)}>
        <S07_CTA />
      </Sequence>
    </AbsoluteFill>
  );
};
