'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { narration } from '@/content/narration';

function hasSpeechSynthesis(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

const noopSubscribe = () => () => {};

function pickFemaleVoice(voices: SpeechSynthesisVoice[]) {
  const femaleNames = /female|zira|samantha|victoria|moira|tessa|susan|karen|fiona|aria|veena|heera|lekha|neerja|priya/i;
  const indianEnglish = voices.filter((v) => v.lang.toLowerCase() === 'en-in');
  return (
    indianEnglish.find((v) => femaleNames.test(v.name)) ||
    voices.find((v) => femaleNames.test(v.name) && v.lang.startsWith('en')) ||
    indianEnglish[0] ||
    voices.find((v) => v.lang.startsWith('en')) ||
    voices[0]
  );
}

function mostCenteredSection(): HTMLElement | null {
  const sections = Array.from(document.querySelectorAll<HTMLElement>('[data-narrate]'));
  const viewportCenter = window.innerHeight / 2;
  let best: HTMLElement | null = null;
  let bestDist = Infinity;
  for (const el of sections) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > window.innerHeight) continue;
    const dist = Math.abs(rect.top + rect.height / 2 - viewportCenter);
    if (dist < bestDist) {
      bestDist = dist;
      best = el;
    }
  }
  return best;
}

export default function VoiceNarrator() {
  const supported = useSyncExternalStore(noopSubscribe, hasSpeechSynthesis, () => false);
  const [enabled, setEnabled] = useState(false);
  const enabledRef = useRef(false);
  const voiceRef = useRef<SpeechSynthesisVoice | undefined>(undefined);
  const lastSpokenRef = useRef<string | null>(null);

  useEffect(() => {
    if (!supported) return;
    const load = () => {
      voiceRef.current = pickFemaleVoice(window.speechSynthesis.getVoices());
    };
    load();
    window.speechSynthesis.onvoiceschanged = load;
  }, [supported]);

  useEffect(() => {
    function speakSection(el: HTMLElement) {
      const id = el.getAttribute('data-narrate');
      if (!id || id === lastSpokenRef.current) return;
      const line = narration[id];
      if (!line) return;
      lastSpokenRef.current = id;
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(line);
      utterance.lang = 'en-IN';
      if (voiceRef.current) utterance.voice = voiceRef.current;
      window.speechSynthesis.speak(utterance);
    }

    let ticking = false;
    function onScroll() {
      if (!enabledRef.current || ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const el = mostCenteredSection();
        if (el) speakSection(el);
      });
    }

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  function toggle() {
    const next = !enabled;
    enabledRef.current = next;
    setEnabled(next);
    if (!next) {
      window.speechSynthesis.cancel();
      lastSpokenRef.current = null;
      return;
    }
    lastSpokenRef.current = null;
    const el = mostCenteredSection();
    if (el) {
      const id = el.getAttribute('data-narrate');
      const line = id && narration[id];
      if (line) {
        lastSpokenRef.current = id;
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(line);
        utterance.lang = 'en-IN';
        if (voiceRef.current) utterance.voice = voiceRef.current;
        window.speechSynthesis.speak(utterance);
      }
    }
  }

  if (!supported) return null;

  return (
    <button
      type="button"
      onClick={toggle}
      aria-pressed={enabled}
      className="fixed bottom-6 right-6 z-40 rounded-full border border-ivory/20 bg-obsidian/80 px-4 py-2 font-mono text-xs uppercase tracking-wider text-ivory backdrop-blur transition-colors hover:border-champagne/60"
    >
      {enabled ? 'Narration on' : 'Narrate page'}
    </button>
  );
}
