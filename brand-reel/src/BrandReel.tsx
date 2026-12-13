import React from 'react';
import {
  AbsoluteFill,
  Sequence,
  Img,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
  interpolate,
  spring,
  Easing,
} from 'remotion';

// ---- Palette (dark theme, color-motion: 1 primary + 1 accent + neutrals) ----
const BG = '#16151C';
const SURFACE = '#211F2B';
