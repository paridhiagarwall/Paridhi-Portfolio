const KEY = 'M4 4 18 18M8.5 8.5 5 12M12 12 8.5 15.5';
const BRASS = 'bg-[linear-gradient(100deg,#b98f45,#f3dc9c_35%,#c79a4c_60%,#ecd08a_80%,#a67c35)]';

export default function Door({ title, paint }: { title: string; paint: string }) {
  return (
    <span
      className="relative block h-88 rounded-t-full border-x-[10px] border-t-[10px] border-trim shadow-[0_0_0_1px_rgb(0_0_0/.18),0_0_22px_rgb(0_0_0/.22),inset_0_0_0_1px_rgb(0_0_0/.3)] lg:h-96"
      style={{
        perspective: '900px',
        background: 'radial-gradient(80% 60% at 50% 70%, #fff3d2, #eebf76 60%, #a8713a)',
      }}
    >
      <span
        className="door-leaf absolute inset-0 rounded-t-full p-3"
        style={{
          backgroundColor: paint,
          backgroundImage: 'linear-gradient(100deg, rgb(255 255 255 / .16), transparent 45%, rgb(0 0 0 / .26))',
        }}
      >
        <span className="block h-full rounded-t-full bg-[repeating-linear-gradient(90deg,rgb(0_0_0/.2)_0_1px,transparent_1px_5px,rgb(255_255_255/.1)_5px_6px,transparent_6px_7px)] shadow-[inset_2px_3px_6px_rgb(0_0_0/.4),1px_1px_0_rgb(255_255_255/.16)]" />

        <span
          className={`absolute inset-x-3.5 top-[25%] flex min-h-12 items-center justify-center rounded-[3px] px-3 py-1.5 text-center text-[15px] leading-tight font-bold text-[#2a1f0e] shadow-[0_2px_5px_rgb(0_0_0/.45),inset_0_1px_0_rgb(255_255_255/.6)] ${BRASS}`}
        >
          {title}
        </span>

        <span className="door-lever absolute top-[calc(56%-16px)] right-1 h-5 w-14">
          <span className={`absolute top-1.5 left-0 h-2 w-12 rounded-full shadow-[0_3px_4px_rgb(0_0_0/.4)] ${BRASS}`} />
          <span className="absolute right-0 h-5 w-5 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe9b0,#b58a45_55%,#6d4d1d)] shadow-md" />
        </span>
        <span className={`absolute top-[calc(56%+18px)] right-1.5 h-6 w-3.5 rounded-full shadow-md ${BRASS}`} />
        <span className="absolute top-[calc(56%+23px)] right-[10px] h-3 w-1.5 rounded-full bg-black/80" />
      </span>

      {/* The tip of the key sits 7px in from its own corner, right on the keyhole. */}
      <svg
        aria-hidden
        viewBox="0 0 32 32"
        fill="none"
        strokeLinecap="round"
        className="door-key absolute top-[calc(56%+22px)] left-[calc(100%-20px)] h-14 w-14"
      >
        {[
          ['#2b2013', 6],
          ['#e3b964', 3],
        ].map(([stroke, width]) => (
          <g key={stroke} stroke={String(stroke)} strokeWidth={width}>
            <path d={KEY} />
            <circle cx="22" cy="22" r="5" />
          </g>
        ))}
      </svg>
    </span>
  );
}
