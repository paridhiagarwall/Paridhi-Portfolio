'use client';

import { useEffect, useRef } from 'react';

/**
 * Simplified continent outlines ([lat, lon] degrees), coarse but
 * recognisable — enough for a decorative dot-globe, not a map tool.
 */
const CONTINENTS: [number, number][][] = [
  // Africa
  [
    [37, 10], [35, 25], [31, 32], [12, 43], [-2, 41], [-17, 35], [-25, 33], [-34, 20],
    [-33, 18], [-22, 14], [-17, 12], [-10, 13], [4, 9], [5, -2], [10, -14], [15, -16],
    [21, -17], [28, -10], [33, -6], [35, 0],
  ],
  // Eurasia (Europe + Asia, simplified)
  [
    [71, 25], [70, 60], [66, 90], [60, 130], [50, 140], [35, 140], [20, 110], [8, 100],
    [5, 80], [10, 60], [15, 45], [25, 35], [35, 27], [45, 15], [55, 5], [60, 10], [65, 20],
  ],
  // North America
  [
    [70, -160], [68, -130], [60, -95], [49, -95], [30, -97], [25, -97], [18, -95], [15, -92],
    [25, -110], [32, -117], [40, -124], [55, -130], [65, -150],
  ],
  // South America
  [
    [12, -72], [5, -77], [-5, -81], [-18, -70], [-33, -72], [-45, -73], [-55, -68], [-50, -62],
    [-34, -58], [-23, -43], [-8, -35], [0, -50], [5, -60],
  ],
  // Australia
  [
    [-11, 131], [-12, 142], [-17, 146], [-25, 153], [-34, 151], [-38, 145], [-35, 138],
    [-32, 115], [-20, 113], [-15, 123],
  ],
];

function pointInPolygon(lat: number, lon: number, polygon: [number, number][]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [latI, lonI] = polygon[i];
    const [latJ, lonJ] = polygon[j];
    const intersects =
      latI > lat !== latJ > lat && lon < ((lonJ - lonI) * (lat - latI)) / (latJ - latI) + lonI;
    if (intersects) inside = !inside;
  }
  return inside;
}

function isLand(lat: number, lon: number) {
  return CONTINENTS.some((polygon) => pointInPolygon(lat, lon, polygon));
}

const RAD = Math.PI / 180;
const TILT = 0.3;
const SPIN_PER_MS = 0.00012;
const INDIA_FACING = -78 * RAD;

/** Flat [sin(lat), cos(lat), lon] triples, so each frame only needs the spin angle. */
function sampleDots(step: number, land: boolean) {
  const dots: number[] = [];
  for (let lat = -88; lat <= 88; lat += step) {
    const lonStep = step / Math.max(Math.cos(lat * RAD), 0.12);
    for (let lon = -180; lon < 180; lon += lonStep) {
      if (isLand(lat, lon) === land) dots.push(Math.sin(lat * RAD), Math.cos(lat * RAD), lon * RAD);
    }
  }
  return new Float32Array(dots);
}

export default function DotGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    const layers = [
      { dots: sampleDots(4, false), color: 'rgb(139 133 128 / 0.45)', size: 1.4 },
      { dots: sampleDots(2.2, true), color: '#a8622f', size: 2.2 },
    ];
    const sinTilt = Math.sin(TILT);
    const cosTilt = Math.cos(TILT);
    let width = 0;
    let height = 0;
    let spin = INDIA_FACING;
    let last = 0;
    let frame = 0;

    function draw() {
      if (!ctx) return;
      const radius = Math.min(width, height) * 0.42;
      ctx.clearRect(0, 0, width, height);
      for (const { dots, color, size } of layers) {
        ctx.fillStyle = color;
        for (let i = 0; i < dots.length; i += 3) {
          const angle = dots[i + 2] + spin;
          const depth = dots[i + 1] * Math.cos(angle);
          if (dots[i] * sinTilt + depth * cosTilt < 0) continue;
          const x = width / 2 + radius * dots[i + 1] * Math.sin(angle);
          const y = height / 2 - radius * (dots[i] * cosTilt - depth * sinTilt);
          ctx.fillRect(x - size / 2, y - size / 2, size, size);
        }
      }
    }

    function tick(now: number) {
      // A long gap means the globe was off screen; don't jump ahead.
      spin += Math.min(now - last, 50) * SPIN_PER_MS;
      last = now;
      draw();
      frame = requestAnimationFrame(tick);
    }

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.scale(dpr, dpr);
      draw();
    });
    resize.observe(canvas);

    const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (entry.isIntersecting && !still) frame = requestAnimationFrame(tick);
    });
    visible.observe(canvas);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="h-[360px] w-full md:h-[440px]" />;
}
