import { useEffect } from 'react';

/**
 * Desktop-only pointer effects: custom cursor label, magnetic buttons and the
 * spotlight glows on the hero, quick tiles, readout and footer.
 * Needs <Cursor/> and the hero (#top) to be mounted.
 */
export function usePointerFx(): void {
  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const fine = matchMedia('(pointer: fine)').matches;
    if (reduce || !fine) return;

    const cur = document.querySelector<HTMLElement>('.cursor');
    const hero = document.getElementById('top');
    if (!cur || !hero) return;

    let mag: HTMLElement | null = null;
    let tx = -200, ty = -200, cx = -200, cy = -200, raf = 0;

    const onMove = (e: PointerEvent) => {
      if (e.pointerType !== 'mouse') return;
      tx = e.clientX;
      ty = e.clientY;
      const t = e.target instanceof Element ? e.target : null;
      const m = t ? t.closest<HTMLElement>('.btn, .arr, .pm') : null;

      if (mag && mag !== m) {
        mag.style.translate = '';
        mag = null;
      }
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.translate =
          ((e.clientX - r.left - r.width / 2) * 0.22).toFixed(1) + 'px ' +
          ((e.clientY - r.top - r.height / 2) * 0.3).toFixed(1) + 'px';
        mag = m;
      }

      const lb = t && !m ? t.closest<HTMLElement>('[data-label]') : null;
      const lab = lb ? lb.getAttribute('data-label') ?? '' : '';
      if (lab) cur.setAttribute('data-label', lab);
      cur.classList.toggle('big', !!lab);

      const rd = t ? t.closest<HTMLElement>('.readout') : null;
      if (rd) {
        const rb = rd.getBoundingClientRect();
        rd.style.setProperty('--rx', e.clientX - rb.left + 'px');
        rd.style.setProperty('--ry', e.clientY - rb.top + 'px');
      }
      const q = t ? t.closest<HTMLElement>('.qt') : null;
      if (q) {
        const qr = q.getBoundingClientRect();
        q.style.setProperty('--qx', e.clientX - qr.left + 'px');
        q.style.setProperty('--qy', e.clientY - qr.top + 'px');
      }
      if (t && hero.contains(t)) {
        const hr = hero.getBoundingClientRect();
        hero.style.setProperty('--hx', (((e.clientX - hr.left) / hr.width) * 100).toFixed(1) + '%');
        hero.style.setProperty('--hy', (((e.clientY - hr.top) / hr.height) * 100).toFixed(1) + '%');
      }
      const f = t ? t.closest<HTMLElement>('.foot') : null;
      if (f) {
        const fr = f.getBoundingClientRect();
        f.style.setProperty('--sx', e.clientX - fr.left + 'px');
        f.style.setProperty('--sy', e.clientY - fr.top + 'px');
      }
    };
    const onLeave = () => cur.classList.remove('big');

    const loop = () => {
      cx += (tx - cx) * 0.2;
      cy += (ty - cy) * 0.2;
      cur.style.transform = `translate3d(${cx.toFixed(1)}px,${cy.toFixed(1)}px,0)`;
      raf = requestAnimationFrame(loop);
    };

    document.addEventListener('pointermove', onMove, { passive: true });
    document.addEventListener('pointerleave', onLeave);
    raf = requestAnimationFrame(loop);

    return () => {
      document.removeEventListener('pointermove', onMove);
      document.removeEventListener('pointerleave', onLeave);
      cancelAnimationFrame(raf);
      if (mag) mag.style.translate = '';
    };
  }, []);
}
