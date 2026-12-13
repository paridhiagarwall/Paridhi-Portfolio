import { useEffect, useRef, useState } from 'react';
import Hero3D from './components/Hero3D';

function useYear() {
  return new Date().getFullYear();
}

function TaglineReveal() {
  const text = "Good products are not luck. They come from clear requirements, fast prototypes and teams that trust the plan.";
  const words = text.split(' ');
  const ref = useRef<HTMLParagraphElement>(null);
  const [active, setActive] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setActive(true);
          observer.unobserve(el);
        }
      },
      { threshold: 0.4 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return (
