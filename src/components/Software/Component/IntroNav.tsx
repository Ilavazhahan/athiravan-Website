
/* ===== INTRONAV SECTION  (from html/01-intro-nav.html) ===== */
export default function IntroNav() {
  return (
    <>
      <a className="skip" href="#agriweigh">Skip to AgriWeigh</a>{" "}<div className="intro" aria-hidden="true">
        <span className="t">Athiravan Software</span>
        <span className="l">
        </span>
        <span className="pct m">
        </span>
      </div>
      <div className="progress" aria-hidden="true">
      </div>
      <div className="cursor" aria-hidden="true">
      </div>
      <header className="nav" id="nav">
        <div className="bar">{" "}<a className="brand" href="athiravan-scale-website.html" aria-label="Athiravan Scale home">{" "}<span className="logo">
              <img className="lg-l" src="logo/athira-logo-light.webp" alt="Athira logo" width="141" height="32" />
              <img className="lg-d" src="logo/athira-logo-dark.webp" alt="" width="141" height="32" />
            </span>{" "}<span className="nm" style={{ display: 'flex', flexDirection: 'column', lineHeight: '1.15' }}>
              <span className="d" style={{ fontSize: '18px', letterSpacing: '-.02em' }}>Athiravan Scale</span>
          </span>{" "}</a>{" "}<nav className="nlinks" aria-label="Main">
            <a href="gallery.html">Gallery</a>
            <a href="athiravan-scale-website.html#range">Scales</a>
            <a href="#agriweigh">AgriWeigh</a>
            <a href="#cluckscale">CluckScale</a>
            <a href="#fiducia">FIDUCIA POS</a>
            <a href="contact.html">Contact</a>
          </nav>{" "}<a className="btn b-ghost" href="contact.html" style={{ minHeight: '44px', padding: '0 18px' }}>Get a custom app</a>{" "}</div>
      </header>
    </>
  );
}
