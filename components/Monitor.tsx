import Image from 'next/image';

export default function Monitor({ src, alt, tilt }: { src: string; alt: string; tilt: number }) {
  return (
    <div style={{ perspective: '1400px' }}>
      <div style={{ transform: `rotateY(${tilt}deg)` }}>
        <div className="rounded-xl bg-[#141211] p-2.5 shadow-2xl md:p-3">
          <Image
            src={src}
            alt={alt}
            width={1200}
            height={675}
            sizes="(min-width: 1024px) 500px, 90vw"
            className="aspect-video w-full rounded-md object-cover object-top"
          />
        </div>
        <div className="mx-auto h-14 w-24 bg-gradient-to-r from-[#a9a5a0] via-[#d8d5d1] to-[#9b9792] [clip-path:polygon(12%_0,88%_0,100%_100%,0_100%)]" />
        <div className="mx-auto h-2 w-44 rounded-full bg-[#b9b5b0] shadow-lg" />
      </div>
    </div>
  );
}
