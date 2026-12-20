const KEY = 'M4 4 18 18M8.5 8.5 5 12M12 12 8.5 15.5';
const PANEL =
  'border border-black/25 shadow-[inset_2px_2px_5px_rgb(0_0_0/.35),1px_1px_0_rgb(255_255_255/.14)]';

export default function Door({ title, paint }: { title: string; paint: string }) {
  return (
    <span
      className="relative block h-80 rounded-t-full border-x-[9px] border-t-[9px] border-[#f7f4ef] shadow-[0_0_0_1px_rgb(0_0_0/.12)]"
      style={{
        perspective: '900px',
        background: 'radial-gradient(80% 60% at 50% 70%, #fff3d2, #eebf76 60%, #a8713a)',
      }}
    >
      <span
        className="door-leaf absolute inset-0 flex flex-col gap-3 rounded-t-full p-4"
        style={{
          backgroundColor: paint,
          backgroundImage: 'linear-gradient(100deg, rgb(255 255 255 / .14), transparent 45%, rgb(0 0 0 / .22))',
        }}
      >
        <span
          className={`flex flex-[3] items-center justify-center rounded-t-full px-1 pt-6 text-center text-xl leading-tight font-semibold text-white [text-shadow:0_1px_3px_rgb(0_0_0/.45)] lg:text-lg ${PANEL}`}
        >
          {title}
        </span>
        <span className={`flex-[2] ${PANEL}`} />
        <span className="absolute top-[56%] right-1 h-4 w-4 rounded-full bg-[radial-gradient(circle_at_35%_30%,#ffe9b0,#b58a45_55%,#6d4d1d)] shadow-md" />
        <span className="absolute top-[calc(56%+23px)] right-[9px] h-3 w-1.5 rounded-full bg-black/75 shadow-[0_0_0_1.5px_#b58a45]" />
      </span>

      {/* The tip of the key sits 7px in from its own corner, right on the keyhole. */}
      <svg
        aria-hidden
        viewBox="0 0 32 32"
        fill="none"
        strokeLinecap="round"
        className="door-key absolute top-[calc(56%+22px)] left-[calc(100%-19px)] h-14 w-14"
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
