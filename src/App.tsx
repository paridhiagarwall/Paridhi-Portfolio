import { useEffect, useRef, useState } from 'react';
import Hero3D from './components/Hero3D';

function useYear() {
  return new Date().getFullYear();
}

function TaglineReveal() {
  const text = "Good products are not luck. They come from clear requirements, fast prototypes and teams that trust the plan.";
  const words = text.split(' ');
