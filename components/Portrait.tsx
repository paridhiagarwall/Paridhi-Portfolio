import Image from 'next/image';

const photo = { src: '/images/paridhi-cutout.png', width: 800, height: 800, sizes: '(min-width: 1024px) 620px, 90vw' };

export default function Portrait() {
  return (
    <div className="relative w-full max-w-[26rem] lg:absolute lg:-right-8 lg:bottom-0 lg:w-[min(116%,calc(100svh-9rem))] lg:max-w-none">
      <Image {...photo} alt="Paridhi Agarwal, smiling, in glasses and a blazer" priority className="w-full grayscale" />
    </div>
  );
}
