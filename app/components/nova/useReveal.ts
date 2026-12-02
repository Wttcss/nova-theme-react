import { useEffect, useRef } from 'react';

/** True unless the visitor asked for reduced motion. */
export function motionAllowed(): boolean {
  if (typeof window === 'undefined') return false;
  return !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Adds `n-in` to every `.n-reveal` inside the ref once it scrolls into view.
 * Content stays visible when motion is off or the observer is missing.
 */
export function useReveal<T extends HTMLElement>() {
  const ref = useRef<T>(null);
  useEffect(() => {
    const root = ref.current;
    if (!root) return;
    const items = [...root.querySelectorAll<HTMLElement>('.n-reveal')];
    if (!motionAllowed() || !('IntersectionObserver' in window)) {
      items.forEach((el) => el.classList.add('n-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (!e.isIntersecting) return;
          (e.target as HTMLElement).classList.add('n-in');
          io.unobserve(e.target);
        }),
      { rootMargin: '0px 0px -8% 0px' }
    );
    items.forEach((el, i) => {
      el.style.setProperty('--n-delay', `${(i % 6) * 70}ms`);
      io.observe(el);
    });
    return () => io.disconnect();
  }, []);
  return ref;
}
