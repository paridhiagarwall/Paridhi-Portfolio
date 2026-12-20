/** Label for a solid button that ends in a round arrow. The button needs `group` and `arrow-button`. */
export default function ArrowLabel({ children }: { children: React.ReactNode }) {
  return (
    <>
      {children}
      <span aria-hidden className="flex h-10 w-10 items-center justify-center rounded-full bg-paper text-ink">
        <svg
          viewBox="0 0 16 16"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.6"
          strokeLinecap="round"
          strokeLinejoin="round"
          className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
        >
          <path d="M2.5 8h11M9 3.5 13.5 8 9 12.5" />
        </svg>
      </span>
    </>
  );
}
