import { useEffect, useRef } from 'react';

/** Page-load curtain. */
export function Intro() {
  return (
    <div className="intro" aria-hidden="true">
      <span className="t">Athiravan Scale</span>
      <span className="l"></span>
      <span className="pct m"></span>
    </div>
  );
}

/** Thin scroll progress bar at the very top. */
export function ProgressBar() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const h = document.documentElement.scrollHeight - innerHeight;
        if (ref.current) ref.current.style.transform = `scaleX(${(h > 0 ? scrollY / h : 0).toFixed(4)})`;
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return <div className="progress" ref={ref} aria-hidden="true"></div>;
}

/** Custom cursor bubble (positioned by usePointerFx). */
export function Cursor() {
  return <div className="cursor" aria-hidden="true"></div>;
}
