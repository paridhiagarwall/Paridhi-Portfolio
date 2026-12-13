import React from 'react';
import {Composition} from 'remotion';
import {BrandReel} from './BrandReel';

const FPS = 30;
const DURATION_SECONDS = 25;

export const RemotionRoot: React.FC = () => {
  return (
    <Composition
      id="BrandReel"
      component={BrandReel}
      durationInFrames={FPS * DURATION_SECONDS}
      fps={FPS}
      width={1920}
      height={1080}
    />
  );
};
