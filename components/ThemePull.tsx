'use client';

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
      Switch light or dark
    </button>
  );
}
