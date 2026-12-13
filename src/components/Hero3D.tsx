import { Suspense, useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Line, Environment, PresentationControls, Sparkles } from '@react-three/drei';
import * as THREE from 'three';

const STAGES = [
  { label: 'PRD', pos: [-2.1, 0.5, 0] },
  { label: 'Prototype', pos: [0, -0.35, 0.5] },
