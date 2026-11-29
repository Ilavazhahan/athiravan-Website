import { useEffect, useRef, type RefObject } from 'react';

interface Targets {
  lcd: RefObject<HTMLElement>;
  total: RefObject<HTMLElement>;
  pan: RefObject<HTMLElement>;
}

/**
 * Animates the scale readout towards `target` (0..1) with the same spring the
 * original script used, writing straight to the DOM for 60fps updates.
 */
export function useSpringReadout(target: number, { lcd, total, pan }: Targets): void {
  const t = useRef(0);
  const x = useRef(0);
  const v = useRef(0);
  const raf = useRef(0);

  useEffect(() => {
    t.current = target;
    const step = () => {
      v.current = (v.current + (t.current - x.current) * 0.09) * 0.78;
      x.current += v.current;
      if (Math.abs(t.current - x.current) < 0.0005 && Math.abs(v.current) < 0.0005) {
        x.current = t.current;
        raf.current = 0;
      } else {
        raf.current = requestAnimationFrame(step);
      }
      const val = Math.max(0, x.current);
      if (lcd.current) lcd.current.textContent = val.toFixed(3);
      if (total.current) total.current.textContent = val.toFixed(3) + ' KG';
      if (pan.current) pan.current.style.transform = `translateY(${(val * 10).toFixed(2)}px)`;
    };
    if (!raf.current) raf.current = requestAnimationFrame(step);
  }, [target, lcd, total, pan]);

  useEffect(
    () => () => {
      cancelAnimationFrame(raf.current);
      raf.current = 0;
    },
    [],
  );
}
