'use client';

import Image from 'next/image';
import { useRef, type PointerEvent } from 'react';
import { facts } from '@/content/education';

// Every number here must also appear in the resume PDF.
const ROWS = [
  { skill: 'Product Strategy', stat: '50+', unit: 'user stories' },
  { skill: 'Artificial Intelligence', stat: '17+', unit: 'clients' },
  { skill: 'Data and Decision Science', stat: '8+', unit: 'dashboards' },
  { skill: 'Product Execution', stat: '15+', unit: 'features' },
  { skill: 'Technical Fluency', stat: '14+', unit: 'integrations' },
];

const EMBERS = Array.from({ length: 26 }, (_, i) => ({
  left: `${(i * 37 + 5) % 100}%`,
  top: `${(i * 53 + 20) % 100}%`,
  width: 3 + (i % 4) * 2,
  animationDelay: `${-(i * 1.3) % 9}s`,
  animationDuration: `${7 + (i % 5)}s`,
}));

const FACE = 'absolute inset-0 rounded-[1.4rem] p-[7px] [backface-visibility:hidden] gold';

export default function SkillCard({ className = '' }: { className?: string }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const card = useRef<HTMLDivElement>(null);
  const turn = useRef({ spin: 0, from: 0, startX: 0, held: false });

  const pose = (rx: number, ry: number, shine = 50) => {
    card.current!.style.transform = `rotateX(${rx}deg) rotateY(${ry}deg)`;
    card.current!.style.setProperty('--shine', `${shine}%`);
  };

  function flip() {
    turn.current.spin += 180;
    pose(0, turn.current.spin);
  }

  function open() {
    turn.current.spin = 0;
    pose(0, 0);
    dialog.current!.showModal();
  }

  function grab(e: PointerEvent<HTMLDivElement>) {
    const t = turn.current;
    e.currentTarget.setPointerCapture(e.pointerId);
    Object.assign(t, { held: true, from: t.spin, startX: e.clientX });
  }

  function move(e: PointerEvent<HTMLDivElement>) {
    const t = turn.current;
    if (t.held) {
      t.spin = t.from + (e.clientX - t.startX) * 0.7;
      pose(0, t.spin);
      return;
    }
    if (e.pointerType !== 'mouse') return;
    const box = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - box.left) / box.width;
    const py = (e.clientY - box.top) / box.height;
    pose((0.5 - py) * 20, t.spin + (px - 0.5) * 28, px * 100);
  }

  // Lands on whichever face is closer.
  function settle() {
    const t = turn.current;
    t.held = false;
    t.spin = Math.round(t.spin / 180) * 180;
    pose(0, t.spin);
  }

  return (
    <>
      <button type="button" onClick={open} className={className}>
        My skill card
      </button>

      <dialog
        ref={dialog}
        aria-label="Skill card"
        data-lenis-prevent
        className="skill-card fixed inset-0 m-0 h-dvh max-h-none w-screen max-w-none overflow-hidden bg-[#080605] text-[#f2ede8]"
      >
        <div aria-hidden className="absolute inset-0 bg-[radial-gradient(60%_60%_at_50%_100%,#4a2a0c,transparent)]">
          {EMBERS.map((style, i) => (
            <span key={i} className="ember" style={style} />
          ))}
        </div>

        <div className="relative flex h-full flex-col items-center justify-center gap-6 px-6">
          <div className="skill-card-in [perspective:1300px]">
            <div
              ref={card}
              onPointerDown={grab}
              onPointerMove={move}
              onPointerUp={settle}
              onPointerCancel={settle}
              onPointerLeave={() => turn.current.held || settle()}
              onDoubleClick={flip}
              className="relative h-[min(34rem,76dvh)] w-[min(22rem,84vw)] cursor-grab touch-none transition-transform duration-300 ease-out select-none [transform-style:preserve-3d] active:cursor-grabbing"
            >
              <div className={FACE}>
                <div className="flex h-full flex-col gap-3 rounded-[1.05rem] bg-[#24405c] p-4 text-[#1a1817]">
                  <p className="gold rounded-full p-[2px]">
                    <span className="block rounded-full bg-[#f3e7c9] py-1.5 text-center text-lg font-bold">Paridhi Agarwal</span>
                  </p>
                  <div className="gold min-h-0 flex-1 rounded-lg p-[3px]">
                    <div className="relative h-full overflow-hidden rounded-md bg-[radial-gradient(circle_at_70%_25%,#b98b4a,#3a2a1c_65%)]">
                      <Image
                        src="/images/paridhi-cutout.png"
                        alt="Paridhi Agarwal"
                        fill
                        sizes="352px"
                        draggable={false}
                        className="object-contain object-bottom"
                      />
                    </div>
                  </div>
                  <div className="gold rounded-lg p-[3px]">
                    <ul className="divide-y divide-[#1a1817]/15 rounded-md bg-[#f3e7c9] px-3 py-1 text-[13px]">
                      {ROWS.map((r) => (
                        <li key={r.skill} className="flex items-baseline justify-between gap-2 py-1">
                          <span className="font-semibold">{r.skill}</span>
                          <span className="whitespace-nowrap">
                            <b className="text-base">{r.stat}</b> {r.unit}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <p className="gold rounded-full p-[2px]">
                    <span className="flex justify-between rounded-full bg-[#f3e7c9] px-4 py-1 text-xs font-medium">
                      <span>{facts.basedIn}</span>
                      <span>{facts.experience}</span>
                    </span>
                  </p>
                </div>
                <span aria-hidden className="card-shine" />
              </div>

              <div aria-hidden className={`${FACE} [transform:rotateY(180deg)]`}>
                <div className="flex h-full items-center justify-center rounded-[1.05rem] bg-[#14100c]">
                  <svg viewBox="0 0 200 200" fill="none" stroke="#d9ad55" strokeWidth="1.6" strokeLinecap="round" className="w-4/5">
                    <circle cx="100" cy="100" r="94" strokeWidth="5" strokeDasharray="1 5.56" />
                    <circle cx="100" cy="100" r="84" />
                    <circle cx="100" cy="100" r="60" strokeDasharray="10 5.7" />
                    <path d="M76 148V92a24 24 0 0 1 48 0v56Z" />
                    <path d="M82 148V93a18 18 0 0 1 36 0v55M66 148h68" />
                    <circle cx="111" cy="116" r="2.4" fill="#d9ad55" />
                  </svg>
                </div>
                <span className="card-shine" />
              </div>
            </div>
          </div>
          <button type="button" onClick={flip} className="rounded-full border border-white/25 px-5 py-2 text-sm hover:border-white">
            Flip the card
          </button>
        </div>

        <button
          type="button"
          onClick={() => dialog.current!.close()}
          className="absolute top-4 right-4 rounded-full border border-white/25 bg-black/50 px-5 py-2.5 text-sm font-medium hover:border-white"
        >
          Close
        </button>
      </dialog>
    </>
  );
}
