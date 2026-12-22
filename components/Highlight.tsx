// Bolds the facts a recruiter scans for: numbers, company names, and MeitY.
const FACTS = /(Geta AI Labs|LiaPlus AI|Synoriq|MeitY Mitra|MeitY|Geta|\b\d[\d,.]*\+?%?|\bseven\b)/g;

export default function Highlight({ text, className = 'font-semibold text-ink' }: { text: string; className?: string }) {
  return text.split(FACTS).map((part, i) =>
    i % 2 ? (
      <strong key={i} className={className}>
        {part}
      </strong>
    ) : (
      part
    )
  );
}
