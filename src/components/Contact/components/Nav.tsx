import { useEffect, useState } from 'react';
import { ROUTES } from '../data/routes';
import { Arrow } from './Icons';

/* ===== NAV ===== (turns light once you scroll past the hero) */
export function Nav() {
  const [light, setLight] = useState(false);

  useEffect(() => {
    let ticking = false;
    const onScroll = () => {
      if (ticking) return;
      ticking = true;
      requestAnimationFrame(() => {
        ticking = false;
        const hero = document.getElementById('top');
        if (hero) setLight(scrollY > hero.offsetHeight - 80);
      });
    };
    addEventListener('scroll', onScroll, { passive: true });
    onScroll();
    return () => removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className={'nav' + (light ? ' light' : '')} id="nav">
      <div className="bar">
        <a className="brand" href={ROUTES.home} aria-label="Athiravan Scale home">
          <span className="logo">
            <img className="lg-l" src="/logo/athira-logo-light.webp" alt="Athira logo" width={141} height={32} />
            <img className="lg-d" src="/logo/athira-logo-dark.webp" alt="" width={141} height={32} />
          </span>
          <span className="nm" style={{ display: 'flex', flexDirection: 'column', lineHeight: 1.15 }}>
            <span className="d" style={{ fontSize: 18, letterSpacing: '-.02em' }}>
              Athiravan Scale
            </span>
          </span>
        </a>
        <nav className="nlinks" aria-label="Main">
          <a href={ROUTES.gallery}>Gallery</a>
          <a href={ROUTES.products}>Products</a>
          <a href={ROUTES.finder}>Scale finder</a>
          <a href={ROUTES.software}>Software</a>
          <a href="#visit">Showrooms</a>
          <a href="#enquiry" aria-current="page">
            Contact
          </a>
        </nav>
        <a className="btn b-ghost" href={ROUTES.home} style={{ minHeight: 44, padding: '0 18px' }}>
          <Arrow size={16} style={{ transform: 'rotate(180deg)' }} />
          Home
        </a>
      </div>
    </header>
  );
}
