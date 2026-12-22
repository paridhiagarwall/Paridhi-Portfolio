'use client';

import { useEffect, useRef } from 'react';
import { cityCoords, journeyPoints, relocationPreference } from '@/content/journey';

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
    [71, 25], [70, 60], [66, 90], [60, 130], [50, 140], [35, 140], [20, 110], [10, 106],
    [1, 104], [8, 98], [16, 97], [22, 91.5], [21.6, 89], [21.5, 87], [19.8, 86], [17.7, 83.3], [16, 81.5], [13, 80.3],
    [10.3, 79.8], [8.1, 77.5], [10, 76.2], [12.8, 74.8], [15.5, 73.8], [19, 72.8], [21, 72.6],
    [22.3, 70], [23, 68.5], [24.8, 66.8],
    [25, 61], [22, 59], [13, 45], [25, 35], [35, 27], [45, 15], [55, 5], [60, 10], [65, 20],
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
// Tilted and turned so central India sits in the middle, then zoomed so the pins spread out.
const TILT = 21 * RAD;
const ZOOM = 1.35;
const INDIA_FACING = -79 * RAD;
// The globe rocks gently around India instead of spinning, so the marked cities stay in view.
const SWAY = 0.1;
const SWAY_PER_MS = 0.00022;
const ACCENT = '#a8622f';

const JOURNEY = journeyPoints.map((p) => ({ name: p.pin, lat: p.lat * RAD, lon: p.lon * RAD }));
const PREFERRED = relocationPreference
  .filter((city) => !journeyPoints.some((p) => p.pin === city))
  .map((city) => ({ name: city, lat: cityCoords[city][0] * RAD, lon: cityCoords[city][1] * RAD }));
// Labels sit to the side with the most room, so the three close-together pins don't collide.
const LABEL_OFFSET: Record<string, [number, number]> = { Jaipur: [-1, -10], 'New Delhi': [1, -12], Pune: [-1, 10] };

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
      { dots: sampleDots(2.4, false), color: 'rgb(139 133 128 / 0.5)', size: 1.4 },
      { dots: sampleDots(1, true), color: 'rgb(168 98 47 / 0.75)', size: 2.2 },
    ];
    const sinTilt = Math.sin(TILT);
    const cosTilt = Math.cos(TILT);
    let width = 0;
    let height = 0;
    let spin = INDIA_FACING;
    let clock = 0;
    let last = 0;
    let frame = 0;

    /** Screen position of a [lat, lon] in radians, lifted off the surface by `lift`, or null on the far side. */
    function project(lat: number, lon: number, radius: number, lift = 1) {
      const s = Math.sin(lat);
      const c = Math.cos(lat);
      const angle = lon + spin;
      const depth = c * Math.cos(angle);
      if (s * sinTilt + depth * cosTilt < 0) return null;
      return {
        x: width / 2 + radius * lift * c * Math.sin(angle),
        y: height / 2 - radius * lift * (s * cosTilt - depth * sinTilt),
      };
    }

    function drawMarkers(radius: number) {
      if (!ctx) return;
      const css = getComputedStyle(document.documentElement);
      const ink = css.getPropertyValue('--ink').trim() || '#1a1818';
      const paper = css.getPropertyValue('--paper').trim() || '#f7f4ef';
      const soft = css.getPropertyValue('--soft').trim() || '#6b655f';

      // The career path, Jaipur to New Delhi to Pune, as arcs lifted off the surface.
      ctx.strokeStyle = ACCENT;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      for (let i = 0; i < JOURNEY.length - 1; i++) {
        const a = JOURNEY[i];
        const b = JOURNEY[i + 1];
        ctx.beginPath();
        let started = false;
        for (let t = 0; t <= 1.0001; t += 0.05) {
          const p = project(a.lat + (b.lat - a.lat) * t, a.lon + (b.lon - a.lon) * t, radius, 1 + 0.06 * Math.sin(Math.PI * t));
          if (!p) continue;
          if (started) ctx.lineTo(p.x, p.y);
          else ctx.moveTo(p.x, p.y);
          started = true;
        }
        ctx.stroke();
      }
      ctx.setLineDash([]);

      // Cities I'd move to: small open rings.
      const pins = JOURNEY.map((pin) => project(pin.lat, pin.lon, radius));
      ctx.lineWidth = 1.4;
      ctx.font = '500 12px Onest, ui-sans-serif, system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';
      for (const city of PREFERRED) {
        const p = project(city.lat, city.lon, radius);
        if (!p) continue;
        ctx.strokeStyle = ink;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.stroke();
        // Noida and Gurugram sit under the New Delhi pin, so they go unnamed. A city just beside a pin
        // (Mumbai next to Pune) is named on its far side.
        const near = Math.min(...pins.map((q) => (q ? Math.hypot(q.x - p.x, q.y - p.y) : Infinity)));
        if (near < 8) continue;
        ctx.fillStyle = soft;
        const w = ctx.measureText(city.name).width;
        ctx.fillText(city.name, near < 20 ? p.x - 8 - w : p.x + 8, p.y);
      }

      // Where I've been: solid pins with a soft pulse and a name.
      const pulse = (clock % 2400) / 2400;
      ctx.font = '600 13px Onest, ui-sans-serif, system-ui, sans-serif';
      ctx.textBaseline = 'middle';
      for (const pin of JOURNEY) {
        const p = project(pin.lat, pin.lon, radius);
        if (!p) continue;
        ctx.strokeStyle = `rgb(168 98 47 / ${0.6 * (1 - pulse)})`;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 5 + pulse * 10, 0, Math.PI * 2);
        ctx.stroke();
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 4.5, 0, Math.PI * 2);
        ctx.fill();
        ctx.fillStyle = ACCENT;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2.5, 0, Math.PI * 2);
        ctx.fill();

        // A small pill label on a short leader line.
        const [side, dy] = LABEL_OFFSET[pin.name] ?? [1, 0];
        const text = pin.name;
        const tw = ctx.measureText(text).width;
        const lx = p.x + side * 22;
        const ly = p.y + dy;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x + side * 5, p.y + dy * 0.25);
        ctx.lineTo(lx, ly);
        ctx.stroke();
        const bx = side > 0 ? lx : lx - tw - 16;
        ctx.fillStyle = ink;
        ctx.beginPath();
        ctx.roundRect(bx, ly - 11, tw + 16, 22, 11);
        ctx.fill();
        ctx.fillStyle = paper;
        ctx.textAlign = 'left';
        ctx.fillText(text, bx + 8, ly + 0.5);
      }
    }

    function draw() {
      if (!ctx) return;
      const radius = Math.min(width, height) * ZOOM;
      ctx.clearRect(0, 0, width, height);
      ctx.globalAlpha = 1;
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
      drawMarkers(radius);
    }

    function tick(now: number) {
      // A long gap means the globe was off screen; don't jump ahead.
      clock += Math.min(now - last, 50);
      spin = INDIA_FACING + SWAY * Math.sin(clock * SWAY_PER_MS);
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

  return <canvas ref={ref} aria-hidden className="h-[360px] w-full [mask-image:radial-gradient(closest-side,#000_86%,transparent)] md:h-[440px]" />;
}
