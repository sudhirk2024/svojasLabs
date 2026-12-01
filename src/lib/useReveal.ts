import { useLayoutEffect, useRef } from 'react';

/**
 * Fades an element up once, the first time it scrolls into view.
 *
 * The element starts visible: the `pending` state is only written from an
 * effect, after confirming the observer exists and the user has not asked for
 * reduced motion. A browser without IntersectionObserver, or a page where the
 * script never runs, therefore shows the content instead of hiding it.
 */
export function useReveal<T extends HTMLElement = HTMLDivElement>() {
  const ref = useRef<T>(null);

  // Layout effect, so the hidden state is applied before the first paint rather
  // than flashing the content and then hiding it.
  useLayoutEffect(() => {
    const element = ref.current;
    if (!element) return;

    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReducedMotion || typeof IntersectionObserver === 'undefined') return;

    element.dataset.reveal = 'pending';

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          element.dataset.reveal = 'shown';
          observer.disconnect();
        }
      },
      { rootMargin: '0px 0px -8% 0px', threshold: 0.15 }
    );

    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return ref;
}
