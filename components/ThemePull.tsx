'use client';

import { useEffect, useRef } from 'react';

function toggleTheme() {
  const root = document.documentElement;
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  root.dataset.theme = next;
  try {
    localStorage.setItem('theme', next);
  } catch {}
}

export function ThemeButton({ className = '' }: { className?: string }) {
  return (
    <button type="button" onClick={toggleTheme} className={className}>
      Light / dark
    </button>
  );
}

type Point = { x: number; y: number; px: number; py: number; w: number };

const SEGMENTS = 24;
const GRAVITY = 4400; // px/s², gives a slow, lifelike swing
const STEP = 1 / 120;
const PASSES = 14;
const clamp = (n: number, min: number, max: number) => Math.max(min, Math.min(max, n));

/**
 * A ceiling pull-cord drawn on a canvas. It hangs from above the top edge, sways a little,
 * can be grabbed and swung, and switches light/dark when pulled past its click point.
 */
export default function ThemePull() {
  const wrapRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const iconRef = useRef<HTMLButtonElement>(null);
  const knobRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const wrap = wrapRef.current!;
    const canvas = canvasRef.current!;
    const knob = knobRef.current!;
    const icon = iconRef.current!;
    const ctx = canvas.getContext('2d')!;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;

    let pts: Point[] = [];
    let W = 320;
    let H = 400;
    let dpr = 1;
    let anchorX = 0;
    let length = 200; // visible cord below the top edge
    let travel = 60; // how far the switch gives before it clicks
    let hidden = 78; // cord above the top edge
    let seg = 10;
    let thick = 3.4;
    let knobScale = 1.2;

    let pull = 0;
    let pullV = 0;
    let armed = true;
    let grab = -1;
    let offset = { x: 0, y: 0 };
    let ptr: { x: number; y: number } | null = null;
    let ptrPrev: { x: number; y: number } | null = null;
    let target: { x: number; y: number } | null = null;
    let downAt = 0;
    let downPos = { x: 0, y: 0 };
    let moved = 0;
    let brushLast: { x: number; y: number } | null = null;

    let acc = 0;
    let lastT = 0;
    let time = 0;
    let frame = 0;
    let asleep = true;
    let still = 0;
    let touchedAt = 0;
    let dropped = false;
    // The cord belongs to the first screen. Past it, it slides up out of the way.
    let away = false;

    function layout() {
      const vw = innerWidth;
      const vh = innerHeight;
      if (vw >= 1024) {
        length = clamp(vh * 0.3, 190, 270);
        travel = 72;
        thick = 3.7;
        knobScale = 1.3;
      } else if (vw >= 640) {
        length = clamp(vh * 0.2, 160, 220);
        travel = 62;
        thick = 3.4;
        knobScale = 1.2;
      } else {
        length = 70;
        travel = 54;
        thick = 3.1;
        knobScale = 1.1;
      }
      hidden = travel + 18;
      W = Math.min(vw, 320);
      H = Math.round(length + travel + 170);
      wrap.style.width = `${W}px`;
      wrap.style.height = `${H}px`;
      dpr = Math.min(devicePixelRatio || 1, 2);
      canvas.width = Math.round(W * dpr);
      canvas.height = Math.round(H * dpr);

      // Wide screens: hang just right of the Resume button. Otherwise: in the page's right margin.
      const resume = document.querySelector('[data-cord-anchor]');
      let fromRight = 16;
      if (vw >= 1200 && resume) fromRight = Math.max(22, vw - resume.getBoundingClientRect().right - 26);
      anchorX = W - fromRight;
      // Below the first screen a sun/moon button stands where the cord hangs.
      icon.style.left = `${Math.min(vw - fromRight - 20, vw - 56)}px`;
      icon.style.top = vw >= 1200 ? '12px' : '76px';

      seg = (length + hidden) / SEGMENTS;
      const lift = dropped ? 0 : length + 40;
      pts = Array.from({ length: SEGMENTS + 1 }, (_, i) => {
        const y = -hidden + i * seg - (i ? lift : 0);
        return { x: anchorX, y, px: anchorX, py: y, w: i === 0 ? 0 : i === SEGMENTS ? 0.3 : 1 };
      });
    }

    function step(dt: number) {
      time += dt;
      if (grab < 0) {
        pullV += (-720 * pull - 20 * pullV) * dt;
        pull += pullV * dt;
      }
      if (pull > travel * 0.8 && armed) {
        armed = false;
        toggleTheme();
        try {
          navigator.vibrate?.(12);
        } catch {}
      }
      if (pull < travel * 0.22) armed = true;

      const top = pts[0];
      top.x = top.px = anchorX;
      top.y = top.py = -hidden + pull;

      const wind = reduced ? 0 : Math.sin(time * 0.6) * 15 + Math.sin(time * 1.7 + 1.3) * 7;
      const damp = grab >= 0 ? 0.992 : 0.987;
      for (let i = 1; i <= SEGMENTS; i++) {
        if (i === grab) continue;
        const p = pts[i];
        const vx = (p.x - p.px) * damp;
        const vy = (p.y - p.py) * damp;
        p.px = p.x;
        p.py = p.y;
        p.x += vx + wind * dt * dt * (i / SEGMENTS);
        p.y += vy + GRAVITY * dt * dt;
      }
      if (grab >= 0 && target) {
        const g = pts[grab];
        g.px = g.x;
        g.py = g.y;
        g.x = target.x;
        g.y = target.y;
      }
      for (let k = 0; k < PASSES; k++) {
        for (let i = 0; i < SEGMENTS; i++) {
          const a = pts[i];
          const b = pts[i + 1];
          const wa = i === grab ? 0 : a.w;
          const wb = i + 1 === grab ? 0 : b.w;
          const sum = wa + wb;
          if (!sum) continue;
          const dx = b.x - a.x;
          const dy = b.y - a.y;
          const d = Math.hypot(dx, dy) || 1e-6;
          const diff = (d - seg) / d / sum;
          a.x += dx * diff * wa;
          a.y += dy * diff * wa;
          b.x -= dx * diff * wb;
          b.y -= dy * diff * wb;
        }
      }
      for (let i = 1; i <= SEGMENTS; i++) {
        const p = pts[i];
        p.x = clamp(p.x, 14, W - 14);
        p.y = Math.min(p.y, H - 46);
      }
    }

    // While held, the pointer drives the grabbed point and the switch gives way up to its end stop.
    function followPointer() {
      if (grab < 0 || !ptr) return;
      let tx = ptr.x - offset.x;
      let ty = ptr.y - offset.y;
      const bx = anchorX;
      const by = -hidden;
      const reach = grab * seg;
      const dx = tx - bx;
      const dy = ty - by;
      const d = Math.hypot(dx, dy) || 1e-6;
      let need = d - reach;
      if (need > travel) {
        const over = need - travel;
        const allowed = reach + travel + (over * 0.15) / (1 + over / 150);
        tx = bx + (dx / d) * allowed;
        ty = by + (dy / d) * allowed;
        need = travel;
      }
      const before = pull;
      pull += (Math.max(0, need) - pull) * 0.55;
      pullV = (pull - before) * 60;
      target = { x: clamp(tx, 14, W - 14), y: Math.min(ty, H - 46) };
    }

    const local = (e: PointerEvent) => {
      const r = wrap.getBoundingClientRect();
      return { x: e.clientX - r.left, y: e.clientY - r.top };
    };

    function startDrag(e: PointerEvent, index: number) {
      wake();
      grab = index;
      const p = local(e);
      offset = { x: p.x - pts[index].x, y: p.y - pts[index].y };
      ptr = ptrPrev = p;
      target = { x: pts[index].x, y: pts[index].y };
      downAt = performance.now();
      downPos = p;
      moved = 0;
      wrap.classList.add('cursor-grabbing');
      addEventListener('pointermove', onDragMove, { passive: false });
      addEventListener('pointerup', endDrag);
      addEventListener('pointercancel', endDrag);
    }

    function onDragMove(e: PointerEvent) {
      if (grab < 0) return;
      e.preventDefault();
      ptrPrev = ptr;
      ptr = local(e);
      moved = Math.max(moved, Math.hypot(ptr.x - downPos.x, ptr.y - downPos.y));
    }

    function endDrag() {
      if (grab < 0) return;
      const g = pts[grab];
      if (ptr && ptrPrev) {
        g.px = g.x - (ptr.x - ptrPrev.x) * 0.5;
        g.py = g.y - (ptr.y - ptrPrev.y) * 0.5;
      }
      const tap = moved < 6 && performance.now() - downAt < 300;
      grab = -1;
      target = ptr = ptrPrev = null;
      wrap.classList.remove('cursor-grabbing');
      removeEventListener('pointermove', onDragMove);
      removeEventListener('pointerup', endDrag);
      removeEventListener('pointercancel', endDrag);
      if (tap) tug();
    }

    // A click, tap, or key press gives the cord one firm tug, enough to click the switch.
    function tug() {
      wake();
      pullV = travel * 44;
      pts[SEGMENTS].px = pts[SEGMENTS].x + 1.5;
    }

    function onKnobDown(e: PointerEvent) {
      if (!dropped || away) return;
      e.preventDefault();
      try {
        knob.setPointerCapture(e.pointerId);
      } catch {}
      startDrag(e, SEGMENTS);
    }

    function onKnobKey(e: KeyboardEvent) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        tug();
      }
    }

    // With a mouse, the cord can be grabbed anywhere along its length.
    function onPageDown(e: PointerEvent) {
      if (!dropped || away || e.pointerType !== 'mouse' || e.button !== 0 || grab >= 0 || e.target === knob) return;
      const p = local(e);
      if (p.x < 0 || p.y < 0 || p.x > W || p.y > H) return;
      let best = -1;
      let bestD = 11;
      for (let i = 2; i <= SEGMENTS; i++) {
        if (pts[i].y < 0) continue;
        const d = Math.hypot(pts[i].x - p.x, pts[i].y - p.y);
        if (d < bestD) {
          bestD = d;
          best = i;
        }
      }
      if (best > 0) {
        e.preventDefault();
        startDrag(e, best);
      }
    }

    // Brushing past the cord with the mouse nudges it.
    function onBrush(e: PointerEvent) {
      if (grab >= 0 || away || e.pointerType !== 'mouse') return;
      const p = local(e);
      if (p.x < -20 || p.y < -20 || p.x > W + 20 || p.y > H + 20) {
        brushLast = null;
        return;
      }
      if (brushLast) {
        const vx = p.x - brushLast.x;
        const vy = p.y - brushLast.y;
        let hitAny = false;
        for (let i = 2; i <= SEGMENTS; i++) {
          const q = pts[i];
          const d = Math.hypot(q.x - p.x, q.y - p.y);
          if (d < 16) {
            const f = (1 - d / 16) * 0.35;
            q.x += vx * f;
            q.y += vy * f * 0.5;
            hitAny = true;
          }
        }
        if (hitAny) wake();
      }
      brushLast = p;
    }

    function smoothPath(ps: Point[]) {
      ctx.beginPath();
      ctx.moveTo(ps[0].x, ps[0].y);
      for (let i = 1; i < ps.length - 1; i++) {
        ctx.quadraticCurveTo(ps[i].x, ps[i].y, (ps[i].x + ps[i + 1].x) / 2, (ps[i].y + ps[i + 1].y) / 2);
      }
      const end = ps[ps.length - 1];
      ctx.lineTo(end.x, end.y);
    }

    function knobShape() {
      ctx.beginPath();
      ctx.moveTo(-2.8, 6);
      ctx.bezierCurveTo(-3.4, 11, -9.4, 14, -9.4, 22.5);
      ctx.bezierCurveTo(-9.4, 30, -5.2, 34.5, 0, 34.5);
      ctx.bezierCurveTo(5.2, 34.5, 9.4, 30, 9.4, 22.5);
      ctx.bezierCurveTo(9.4, 14, 3.4, 11, 2.8, 6);
      ctx.closePath();
    }

    function drawKnob(x: number, y: number, angle: number, shadow: boolean) {
      ctx.save();
      ctx.translate(x, y);
      ctx.rotate(angle - Math.PI / 2);
      ctx.scale(knobScale, knobScale);
      if (shadow) {
        knobShape();
        ctx.fill();
        ctx.restore();
        return;
      }
      const brass = ctx.createLinearGradient(-3.5, 0, 3.5, 0);
      brass.addColorStop(0, '#5f4b29');
      brass.addColorStop(0.35, '#f0d48f');
      brass.addColorStop(1, '#6f5426');
      ctx.fillStyle = brass;
      ctx.fillRect(-3.4, -0.5, 6.8, 7.4);
      knobShape();
      const wood = ctx.createLinearGradient(-9.4, 0, 9.4, 0);
      wood.addColorStop(0, '#2a170b');
      wood.addColorStop(0.3, '#8a4f2b');
      wood.addColorStop(0.45, '#b07044');
      wood.addColorStop(0.75, '#5a3219');
      wood.addColorStop(1, '#221208');
      ctx.fillStyle = wood;
      ctx.fill();
      ctx.fillStyle = 'rgb(255 236 210 / .35)';
      ctx.beginPath();
      ctx.ellipse(-4.2, 20, 1.2, 5, -0.08, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    }

    function draw() {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      const end = pts[SEGMENTS];
      const before = pts[SEGMENTS - 1];
      const angle = Math.atan2(end.y - before.y, end.x - before.x);
      const shade = document.documentElement.dataset.theme === 'dark' ? 0.55 : 0.2;

      ctx.save();
      ctx.translate(7, 11);
      ctx.filter = 'blur(3px)';
      ctx.strokeStyle = `rgb(0 0 0 / ${shade * 0.8})`;
      ctx.lineWidth = thick + 1;
      ctx.lineCap = 'round';
      smoothPath(pts);
      ctx.stroke();
      ctx.fillStyle = `rgb(0 0 0 / ${shade})`;
      drawKnob(end.x, end.y, angle, true);
      ctx.restore();

      ctx.lineCap = 'round';
      ctx.lineJoin = 'round';
      smoothPath(pts);
      ctx.strokeStyle = '#8f7a55';
      ctx.lineWidth = thick + 1.2;
      ctx.stroke();
      ctx.strokeStyle = '#e6d7b5';
      ctx.lineWidth = thick;
      ctx.setLineDash([thick, thick * 0.45]);
      ctx.stroke();
      ctx.setLineDash([]);

      drawKnob(end.x, end.y, angle, false);
      const kx = end.x + Math.cos(angle) * 20 * knobScale;
      const ky = end.y + Math.sin(angle) * 20 * knobScale;
      knob.style.transform = `translate(${kx}px, ${ky}px)`;
    }

    // The cord sleeps once it hangs still, so it costs nothing while you read.
    function wake() {
      still = 0;
      touchedAt = performance.now();
      if (!asleep) return;
      asleep = false;
      lastT = 0;
      acc = 0;
      frame = requestAnimationFrame(loop);
    }

    function loop(now: number) {
      if (!lastT) lastT = now;
      const dt = Math.min((now - lastT) / 1000, 1 / 20);
      lastT = now;
      followPointer();
      acc += dt;
      while (acc >= STEP) {
        step(STEP);
        acc -= STEP;
      }
      // Left alone, the swing calms down so the cord can come to rest.
      if (dropped && grab < 0 && now - touchedAt > 2500) {
        for (const q of pts) {
          q.px += (q.x - q.px) * 0.06;
          q.py += (q.y - q.py) * 0.06;
        }
      }
      draw();
      let motion = Math.abs(pullV) + Math.abs(pull);
      for (const q of pts) motion = Math.max(motion, Math.abs(q.x - q.px) + Math.abs(q.y - q.py));
      if (dropped && grab < 0 && motion < 0.06 && ++still > 30) {
        asleep = true;
        return;
      }
      frame = requestAnimationFrame(loop);
    }

    const onResize = () => {
      layout();
      draw();
      wake();
    };
    const redraw = new MutationObserver(() => draw());

    layout();
    draw();
    redraw.observe(document.documentElement, { attributes: true, attributeFilter: ['data-theme'] });
    addEventListener('resize', onResize);
    function onScroll() {
      const next = scrollY > innerHeight * 0.5;
      if (next === away) return;
      away = next;
      wrap.style.transform = away ? 'translateY(-100%)' : '';
      wrap.style.opacity = away ? '0' : '';
      knob.tabIndex = away ? -1 : 0;
      icon.dataset.show = String(away);
      icon.tabIndex = away ? 0 : -1;
    }
    onScroll();
    addEventListener('scroll', onScroll, { passive: true });
    addEventListener('pointermove', onBrush, { passive: true });
    document.addEventListener('pointerdown', onPageDown);
    knob.addEventListener('pointerdown', onKnobDown);
    knob.addEventListener('keydown', onKnobKey);

    // Drop in once the opening screen has cleared.
    const intro = document.documentElement.dataset.intro === 'off' ? 300 : 2700;
    const dropTimer = setTimeout(() => {
      dropped = true;
      if (reduced) {
        layout();
        draw();
        return;
      }
      wake();
    }, intro);

    return () => {
      clearTimeout(dropTimer);
      cancelAnimationFrame(frame);
      redraw.disconnect();
      removeEventListener('resize', onResize);
      removeEventListener('scroll', onScroll);
      removeEventListener('pointermove', onBrush);
      document.removeEventListener('pointerdown', onPageDown);
      removeEventListener('pointermove', onDragMove);
      removeEventListener('pointerup', endDrag);
      removeEventListener('pointercancel', endDrag);
      knob.removeEventListener('pointerdown', onKnobDown);
      knob.removeEventListener('keydown', onKnobKey);
    };
  }, []);

  return (
    <>
      <button
        ref={iconRef}
        type="button"
        data-show="false"
        tabIndex={-1}
        onClick={toggleTheme}
        aria-label="Switch light or dark"
        title="Switch light or dark"
        className="theme-icon fixed z-[60] grid h-10 w-10 place-items-center rounded-full border border-line bg-paper text-ink shadow-sm transition-[opacity,transform] duration-500 hover:border-ink"
      >
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="theme-moon h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        </svg>
        <svg
          aria-hidden
          viewBox="0 0 24 24"
          className="theme-sun h-5 w-5"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.7"
          strokeLinecap="round"
        >
          <circle cx="12" cy="12" r="4" />
          <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
        </svg>
      </button>
      <div
        ref={wrapRef}
        className="pointer-events-none fixed top-0 right-0 z-[60] overflow-hidden transition-[transform,opacity] duration-500 ease-out"
      >
        <canvas ref={canvasRef} aria-hidden className="absolute inset-0 h-full w-full" />
        <button
          ref={knobRef}
          type="button"
          aria-label="Switch light or dark (pull the cord)"
          title="Pull for light or dark"
          onClick={(e) => e.preventDefault()}
          className="pointer-events-auto absolute top-0 left-0 -mt-8 -ml-8 h-16 w-16 cursor-grab touch-none rounded-full focus-visible:outline-2 focus-visible:-outline-offset-[10px] focus-visible:outline-ink"
        />
      </div>
    </>
  );
}
