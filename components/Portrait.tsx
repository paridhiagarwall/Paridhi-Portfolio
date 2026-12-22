'use client';

import Image from 'next/image';
import type { PointerEvent } from 'react';

const photo = { src: '/images/paridhi-cutout.png', width: 800, height: 800, sizes: '(min-width: 1024px) 620px, 90vw' };

/** The photo is shown in grey. The original color comes back in a soft circle under the mouse. */
export default function Portrait() {
  function follow(e: PointerEvent<HTMLDivElement>) {
    const box = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty('--x', `${e.clientX - box.left}px`);
    e.currentTarget.style.setProperty('--y', `${e.clientY - box.top}px`);
  }

  return (
    <div
      onPointerMove={follow}
      className="portrait relative w-full max-w-[26rem] lg:absolute lg:-right-8 lg:bottom-0 lg:w-[min(116%,calc(100svh-9rem))] lg:max-w-none"
    >
      <Image {...photo} alt="Paridhi Agarwal, smiling, in glasses and a blazer" priority className="w-full grayscale" />
      <Image {...photo} alt="" className="portrait-color absolute inset-0 w-full" />
    </div>
  );
}
