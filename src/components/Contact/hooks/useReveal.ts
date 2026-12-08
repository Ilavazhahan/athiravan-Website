import { useEffect } from 'react';

/**
 * Adds `.is-in` to headings, eyebrows, [data-rv] blocks and the map when they
 * scroll into view (drives the reveal animations in the CSS).
 * Call once from <App/> after the sections have mounted.
 */
export function useReveal(): void {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const els = document.querySelectorAll<HTMLElement>('.split, .eyebrow, [data-rv], .map');
    if (reduce) {
      els.forEach((el) => el.classList.add('is-in'));
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add('is-in');
            io.unobserve(e.target);
          }
        });
      },
      { rootMargin: '0px 0px -6% 0px', threshold: 0.05 },
    );
    els.forEach((el) => {
      if (!el.classList.contains('is-in')) io.observe(el);
    });
    return () => io.disconnect();
  }, []);
}
