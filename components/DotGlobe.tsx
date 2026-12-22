'use client';

import { useEffect, useRef, useState } from 'react';
import { cityCoords, journeyPoints, relocationPreference } from '@/content/journey';

/**
 * Simplified continent outlines ([lat, lon] degrees), coarse but
 * recognisable — enough for a decorative dot-globe, not a map tool.
 */
const CONTINENTS: [number, number][][] = [
  // Africa
  [
    [37, 10],
    [35, 25],
    [31, 32],
    [12, 43],
    [-2, 41],
    [-17, 35],
    [-25, 33],
    [-34, 20],
    [-33, 18],
    [-22, 14],
    [-17, 12],
    [-10, 13],
    [4, 9],
    [5, -2],
    [10, -14],
    [15, -16],
    [21, -17],
    [28, -10],
    [33, -6],
    [35, 0],
  ],
  // Eurasia (Europe + Asia, simplified)
  [
    [71, 25],
    [70, 60],
    [66, 90],
    [60, 130],
    [50, 140],
    [35, 140],
    [20, 110],
    [10, 106],
    [1, 104],
    [8, 98],
    [16, 97],
    [22, 91.5],
    [21.6, 89],
    [21.5, 87],
    [19.8, 86],
    [17.7, 83.3],
    [16, 81.5],
    [13, 80.3],
    [10.3, 79.8],
    [8.1, 77.5],
    [10, 76.2],
    [12.8, 74.8],
    [15.5, 73.8],
    [19, 72.8],
    [21, 72.6],
    [22.3, 70],
    [23, 68.5],
    [24.8, 66.8],
    [25, 61],
    [22, 59],
    [13, 45],
    [25, 35],
    [35, 27],
    [45, 15],
    [55, 5],
    [60, 10],
    [65, 20],
  ],
  // North America
  [
    [70, -160], [71, -156], [70, -140], [69, -120], [72, -95], [68, -80], [62, -75], [60, -65],
    [52, -56], [47, -53], [45, -62], [42, -70], [35, -76], [30, -81], [25, -80], [29, -83],
    [30, -89], [29, -95], [26, -97], [21, -97], [19, -96], [18, -92], [21, -87], [16, -88],
    [15, -84], [9, -83], [8, -77], [7, -80], [10, -86], [13, -88], [15, -93], [18, -103],
    [23, -106], [31, -113], [32, -117], [34, -120], [40, -124], [48, -125], [55, -132],
    [60, -146], [58, -156], [60, -165], [65, -168],
  ],
  // South America
  [
    [12, -72],
    [5, -77],
    [-5, -81],
    [-18, -70],
    [-33, -72],
    [-45, -73],
    [-55, -68],
    [-50, -62],
    [-34, -58],
    [-23, -43],
    [-8, -35],
    [0, -50],
    [5, -60],
  ],
  // Australia
  [
    [-11, 131],
    [-12, 142],
    [-17, 146],
    [-25, 153],
    [-34, 151],
    [-38, 145],
    [-35, 138],
    [-32, 115],
    [-20, 113],
    [-15, 123],
  ],
];

function pointInPolygon(lat: number, lon: number, polygon: [number, number][]) {
  let inside = false;
  for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const [latI, lonI] = polygon[i];
    const [latJ, lonJ] = polygon[j];
    const intersects = latI > lat !== latJ > lat && lon < ((lonJ - lonI) * (lat - latI)) / (latJ - latI) + lonI;
    if (intersects) inside = !inside;
  }
  return inside;
}

function isLand(lat: number, lon: number) {
  return CONTINENTS.some((polygon) => pointInPolygon(lat, lon, polygon));
}

const RAD = Math.PI / 180;
const ACCENT = '#a8622f';

// Two views. "India" is tilted, turned and zoomed so the career pins spread out.
// "World" pulls back to the whole globe and turns slowly, with arcs from Pune to cities everywhere.
const VIEWS = {
  india: { zoom: 1.35, tilt: 21 * RAD },
  world: { zoom: 0.42, tilt: 17 * RAD },
};
const INDIA_FACING = -79 * RAD;
const SWAY = 0.1;
const SWAY_PER_MS = 0.00022;
// The world view faces Africa and Europe and rocks a little, so Pune stays in view while arcs reach every way.
const WORLD_FACING = -30 * RAD;
const WORLD_SWAY = 12 * RAD;
const WORLD_SWAY_PER_MS = 0.00015;
const AUTO_MS = { india: 3500, world: 3500 };
const BLEND_MS = 1200;

const JOURNEY = journeyPoints.map((p) => ({ name: p.pin, lat: p.lat * RAD, lon: p.lon * RAD }));
const PREFERRED = relocationPreference
  .filter((city) => !journeyPoints.some((p) => p.pin === city))
  .map((city) => ({ name: city, lat: cityCoords[city][0] * RAD, lon: cityCoords[city][1] * RAD }));
const HOME = JOURNEY[JOURNEY.length - 1];
// A spread of cities on every continent, to show "anywhere" at a glance.
const WORLD = (
  [
    ['London', 51.5, -0.1],
    ['Dubai', 25.2, 55.3],
    ['Singapore', 1.35, 103.8],
    ['Tokyo', 35.7, 139.7],
    ['Sydney', -33.9, 151.2],
    ['Nairobi', -1.3, 36.8],
    ['New York', 40.7, -74],
    ['San Francisco', 37.8, -122.4],
    ['São Paulo', -23.5, -46.6],
  ] as const
).map(([name, lat, lon]) => ({ name, lat: lat * RAD, lon: lon * RAD }));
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

/** Point a fraction `t` of the way along the great circle from a to b. */
function along(a: { lat: number; lon: number }, b: { lat: number; lon: number }, t: number) {
  const va = [Math.cos(a.lat) * Math.cos(a.lon), Math.cos(a.lat) * Math.sin(a.lon), Math.sin(a.lat)];
  const vb = [Math.cos(b.lat) * Math.cos(b.lon), Math.cos(b.lat) * Math.sin(b.lon), Math.sin(b.lat)];
  const dot = Math.min(1, Math.max(-1, va[0] * vb[0] + va[1] * vb[1] + va[2] * vb[2]));
  const omega = Math.acos(dot) || 1e-6;
  const ka = Math.sin((1 - t) * omega) / Math.sin(omega);
  const kb = Math.sin(t * omega) / Math.sin(omega);
  const x = ka * va[0] + kb * vb[0];
  const y = ka * va[1] + kb * vb[1];
  const z = ka * va[2] + kb * vb[2];
  return { lat: Math.atan2(z, Math.hypot(x, y)), lon: Math.atan2(y, x) };
}

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - (-2 * t + 2) ** 3 / 2);
const wrap = (a: number) => Math.atan2(Math.sin(a), Math.cos(a));

type View = keyof typeof VIEWS;

export default function DotGlobe() {
  const ref = useRef<HTMLCanvasElement>(null);
  const [view, setView] = useState<View>('india');
  const [auto, setAuto] = useState(true);
  const viewRef = useRef<View>('india');

  useEffect(() => {
    viewRef.current = view;
  }, [view]);

  // Switch views on a timer until a visitor picks one.
  useEffect(() => {
    if (!auto || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const id = setTimeout(() => setView((v) => (v === 'india' ? 'world' : 'india')), AUTO_MS[view]);
    return () => clearTimeout(id);
  }, [auto, view]);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext('2d');
    if (!canvas || !ctx) return;

    // Dense land dots for the close-up of India, coarser ones for the whole globe; they cross-fade.
    const layers = [
      { dots: sampleDots(2.4, false), color: 'rgb(139 133 128 / 0.5)', size: 1.4, view: 'both' },
      { dots: sampleDots(1, true), color: 'rgb(168 98 47 / 0.75)', size: 2.2, view: 'india' },
      { dots: sampleDots(2.2, true), color: 'rgb(168 98 47 / 0.75)', size: 2, view: 'world' },
    ] as const;
    let width = 0;
    let height = 0;
    let clock = 0;
    let last = 0;
    let frame = 0;
    let blend = 0; // 0 = India view, 1 = world view
    let worldSpin = WORLD_FACING;
    let spin = INDIA_FACING;
    let sinTilt = 0;
    let cosTilt = 1;
    let radius = 0;
    // Drag to turn the globe: sideways spins it, up and down tips it. Let go and it coasts to a stop.
    let dragSpin = 0;
    let dragTilt = 0;
    let velocity = 0;
    let dragging = false;
    let recentre = false;
    let lastX = 0;
    let lastY = 0;

    /** Screen position of a [lat, lon] in radians, lifted off the surface by `lift`, or null on the far side. */
    function project(lat: number, lon: number, lift = 1) {
      const s = Math.sin(lat);
      const c = Math.cos(lat);
      const angle = lon + spin;
      const depth = c * Math.cos(angle);
      if (s * sinTilt + depth * cosTilt < -0.02) return null;
      return {
        x: width / 2 + radius * lift * c * Math.sin(angle),
        y: height / 2 - radius * lift * (s * cosTilt - depth * sinTilt),
      };
    }

    function arc(a: { lat: number; lon: number }, b: { lat: number; lon: number }, height: number, upTo = 1) {
      if (!ctx) return;
      ctx.beginPath();
      let started = false;
      for (let t = 0; t <= upTo + 1e-4; t += 0.04) {
        const q = along(a, b, Math.min(t, upTo));
        const p = project(q.lat, q.lon, 1 + height * Math.sin(Math.PI * t));
        if (!p) {
          started = false;
          continue;
        }
        if (started) ctx.lineTo(p.x, p.y);
        else ctx.moveTo(p.x, p.y);
        started = true;
      }
      ctx.stroke();
    }

    function pill(text: string, x: number, y: number, side: number, ink: string, paper: string) {
      if (!ctx) return;
      const tw = ctx.measureText(text).width;
      const bx = side > 0 ? x : x - tw - 16;
      ctx.fillStyle = ink;
      ctx.beginPath();
      ctx.roundRect(bx, y - 11, tw + 16, 22, 11);
      ctx.fill();
      ctx.fillStyle = paper;
      ctx.fillText(text, bx + 8, y + 0.5);
    }

    function drawMarkers() {
      if (!ctx) return;
      const css = getComputedStyle(document.documentElement);
      const ink = css.getPropertyValue('--ink').trim() || '#1a1818';
      const paper = css.getPropertyValue('--paper').trim() || '#f7f4ef';
      const soft = css.getPropertyValue('--soft').trim() || '#6b655f';
      const india = 1 - Math.min(1, blend * 2); // fades out over the first half of the move
      const world = Math.max(0, blend * 2 - 1); // fades in over the second half
      ctx.textBaseline = 'middle';
      ctx.textAlign = 'left';

      // Worldwide: arcs from Pune out to cities everywhere, each with a travelling spark.
      if (world > 0) {
        ctx.globalAlpha = world;
        ctx.strokeStyle = ACCENT;
        ctx.lineWidth = 1.4;
        ctx.setLineDash([3, 4]);
        WORLD.forEach((city) => arc(HOME, city, 0.07));
        ctx.setLineDash([]);
        ctx.font = '500 12px Onest, ui-sans-serif, system-ui, sans-serif';
        WORLD.forEach((city, i) => {
          const spark = ((clock / 2600 + i / WORLD.length) % 1) ** 0.9;
          const q = along(HOME, city, spark);
          const s = project(q.lat, q.lon, 1 + 0.07 * Math.sin(Math.PI * spark));
          if (s) {
            ctx.fillStyle = ACCENT;
            ctx.beginPath();
            ctx.arc(s.x, s.y, 2.6, 0, Math.PI * 2);
            ctx.fill();
          }
          const p = project(city.lat, city.lon);
          if (!p) return;
          ctx.strokeStyle = ink;
          ctx.beginPath();
          ctx.arc(p.x, p.y, 3, 0, Math.PI * 2);
          ctx.stroke();
          ctx.fillStyle = soft;
          const w = ctx.measureText(city.name).width;
          // Dubai sits just left of Pune, so its name goes on the far side.
          ctx.fillText(city.name, city.name === 'Dubai' ? p.x - 7 - w : p.x + 7, p.y);
        });
        const home = project(HOME.lat, HOME.lon);
        if (home) {
          ctx.fillStyle = ink;
          ctx.beginPath();
          ctx.arc(home.x, home.y, 4.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.font = '600 13px Onest, ui-sans-serif, system-ui, sans-serif';
          pill('Based in Pune', home.x - 8, home.y + 20, -1, ink, paper);
        }
        ctx.globalAlpha = 1;
      }

      if (india <= 0) return;
      ctx.globalAlpha = india;

      // The career path, Jaipur to New Delhi to Pune.
      ctx.strokeStyle = ACCENT;
      ctx.lineWidth = 1.5;
      ctx.setLineDash([4, 4]);
      for (let i = 0; i < JOURNEY.length - 1; i++) arc(JOURNEY[i], JOURNEY[i + 1], 0.06);
      ctx.setLineDash([]);

      // Preferred cities: open rings, named unless hidden under a career pin.
      const pins = JOURNEY.map((pin) => project(pin.lat, pin.lon));
      ctx.lineWidth = 1.4;
      ctx.font = '500 12px Onest, ui-sans-serif, system-ui, sans-serif';
      for (const city of PREFERRED) {
        const p = project(city.lat, city.lon);
        if (!p) continue;
        ctx.strokeStyle = ink;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 3.5, 0, Math.PI * 2);
        ctx.stroke();
        const near = Math.min(...pins.map((q) => (q ? Math.hypot(q.x - p.x, q.y - p.y) : Infinity)));
        if (near < 8) continue;
        ctx.fillStyle = soft;
        const w = ctx.measureText(city.name).width;
        ctx.fillText(city.name, near < 20 ? p.x - 8 - w : p.x + 8, p.y);
      }

      // Where I've been: solid pins with a soft pulse and a name.
      const pulse = (clock % 2400) / 2400;
      ctx.font = '600 13px Onest, ui-sans-serif, system-ui, sans-serif';
      JOURNEY.forEach((pin, i) => {
        const p = pins[i];
        if (!p) return;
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
        const [side, dy] = LABEL_OFFSET[pin.name] ?? [1, 0];
        const lx = p.x + side * 22;
        const ly = p.y + dy;
        ctx.strokeStyle = ink;
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.moveTo(p.x + side * 5, p.y + dy * 0.25);
        ctx.lineTo(lx, ly);
        ctx.stroke();
        pill(pin.name, lx, ly, side, ink, paper);
      });
      ctx.globalAlpha = 1;
    }

    function draw() {
      if (!ctx) return;
      const k = ease(blend);
      const zoom = VIEWS.india.zoom + (VIEWS.world.zoom - VIEWS.india.zoom) * k;
      const tilt = VIEWS.india.tilt + (VIEWS.world.tilt - VIEWS.india.tilt) * k + dragTilt;
      sinTilt = Math.sin(tilt);
      cosTilt = Math.cos(tilt);
      const indiaSpin = INDIA_FACING + SWAY * Math.sin(clock * SWAY_PER_MS);
      spin = indiaSpin + k * wrap(worldSpin - indiaSpin) + dragSpin;
      radius = Math.min(width, height) * zoom;

      ctx.clearRect(0, 0, width, height);
      for (const { dots, color, size, view: only } of layers) {
        const alpha = only === 'india' ? 1 - k : only === 'world' ? k : 1;
        if (alpha < 0.02) continue;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = color;
        const sz = only === 'both' ? size * (1 - 0.3 * k) : size;
        for (let i = 0; i < dots.length; i += 3) {
          const angle = dots[i + 2] + spin;
          const depth = dots[i + 1] * Math.cos(angle);
          if (dots[i] * sinTilt + depth * cosTilt < 0) continue;
          const x = width / 2 + radius * dots[i + 1] * Math.sin(angle);
          const y = height / 2 - radius * (dots[i] * cosTilt - depth * sinTilt);
          if (x < -4 || y < -4 || x > width + 4 || y > height + 4) continue;
          ctx.fillRect(x - sz / 2, y - sz / 2, sz, sz);
        }
      }
      ctx.globalAlpha = 1;
      drawMarkers();
    }

    const still = matchMedia('(prefers-reduced-motion: reduce)').matches;

    function tick(now: number) {
      // A long gap means the globe was off screen; don't jump ahead.
      const dt = Math.min(now - last, 50);
      last = now;
      clock += dt;
      const goal = viewRef.current === 'world' ? 1 : 0;
      if (blend < goal) blend = Math.min(goal, blend + dt / BLEND_MS);
      else if (blend > goal) blend = Math.max(goal, blend - dt / BLEND_MS);
      worldSpin = WORLD_FACING + WORLD_SWAY * Math.sin(clock * WORLD_SWAY_PER_MS);
      if (!dragging) {
        dragSpin += velocity;
        velocity *= 0.94;
        if (Math.abs(velocity) < 1e-4) velocity = 0;
      }
      // After a view button is pressed, ease back so the chosen view lines up again.
      if (recentre && !dragging) {
        dragSpin = wrap(dragSpin) * 0.88;
        dragTilt *= 0.88;
        if (Math.abs(dragSpin) + Math.abs(dragTilt) < 1e-3) dragSpin = dragTilt = 0;
      }
      draw();
      frame = requestAnimationFrame(tick);
    }

    const resize = new ResizeObserver(() => {
      const dpr = Math.min(window.devicePixelRatio, 2);
      width = canvas.clientWidth;
      height = canvas.clientHeight;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
    });
    resize.observe(canvas);

    // Reduced motion: no animation, jump straight to the chosen view.
    const redrawStill = () => {
      blend = viewRef.current === 'world' ? 1 : 0;
      draw();
    };
    const visible = new IntersectionObserver(([entry]) => {
      cancelAnimationFrame(frame);
      if (!entry.isIntersecting) return;
      if (still) redrawStill();
      else {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    });
    visible.observe(canvas);
    canvas.addEventListener('globe:redraw', redrawStill);

    function onDown(e: PointerEvent) {
      dragging = true;
      recentre = false;
      velocity = 0;
      lastX = e.clientX;
      lastY = e.clientY;
      canvas!.setPointerCapture(e.pointerId);
      setAuto(false);
    }
    function onMove(e: PointerEvent) {
      if (!dragging) return;
      const per = 1 / Math.max(radius, 1); // so the surface follows the cursor
      const dx = (e.clientX - lastX) * per;
      dragSpin += dx;
      velocity = dx;
      if (e.pointerType === 'mouse') dragTilt = Math.max(-0.6, Math.min(0.6, dragTilt - (e.clientY - lastY) * per));
      lastX = e.clientX;
      lastY = e.clientY;
      if (still) draw();
    }
    function onUp() {
      dragging = false;
      if (still) velocity = 0;
    }
    const onRecentre = () => {
      recentre = true;
      if (still) {
        dragSpin = dragTilt = 0;
        draw();
      }
    };
    canvas.addEventListener('pointerdown', onDown);
    canvas.addEventListener('pointermove', onMove);
    canvas.addEventListener('pointerup', onUp);
    canvas.addEventListener('pointercancel', onUp);
    canvas.addEventListener('globe:recentre', onRecentre);

    return () => {
      cancelAnimationFrame(frame);
      resize.disconnect();
      visible.disconnect();
      canvas.removeEventListener('globe:redraw', redrawStill);
      canvas.removeEventListener('pointerdown', onDown);
      canvas.removeEventListener('pointermove', onMove);
      canvas.removeEventListener('pointerup', onUp);
      canvas.removeEventListener('pointercancel', onUp);
      canvas.removeEventListener('globe:recentre', onRecentre);
    };
  }, []);

  function choose(next: View) {
    setAuto(false);
    ref.current?.dispatchEvent(new Event('globe:recentre'));
    setView(next);
    viewRef.current = next;
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) ref.current?.dispatchEvent(new Event('globe:redraw'));
  }

  return (
    <div>
      <div role="group" aria-label="Globe view" className="flex justify-center gap-2">
        {(
          [
            ['india', 'My path in India'],
            ['world', 'Open worldwide'],
          ] as const
        ).map(([key, label]) => (
          <button
            key={key}
            type="button"
            aria-pressed={view === key}
            onClick={() => choose(key)}
            className={`rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
              view === key ? 'border-ink bg-ink text-paper' : 'border-line hover:border-ink'
            }`}
          >
            {label}
          </button>
        ))}
      </div>
      <canvas
        ref={ref}
        aria-label={
          view === 'india'
            ? 'Map of India marking Jaipur, New Delhi, and Pune, and the cities I would move to'
            : 'Globe with lines from Pune to cities on every continent: open to work anywhere'
        }
        role="img"
        className="mt-2 h-[360px] w-full cursor-grab touch-pan-y active:cursor-grabbing [mask-image:radial-gradient(closest-side,#000_86%,transparent)] md:h-[440px] lg:h-[min(440px,48svh)]"
      />
      <p className="mt-1 text-center text-xs text-soft">Drag the globe to look around</p>
    </div>
  );
}
