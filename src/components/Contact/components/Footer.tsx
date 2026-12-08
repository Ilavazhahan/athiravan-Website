import { CONTACT, ROUTES } from '../data/routes';

/* ===== FOOTER ===== */
export function Footer() {
  return (
    <footer className="foot" id="foot">
      <div className="wrap">
        <span className="eyebrow" style={{ color: '#8E97A4' }}>
          Prefer email?
        </span>
        <div style={{ marginTop: 22 }}>
          <a className="d mail" href={`mailto:${CONTACT.email}`} data-label="Write">
            {CONTACT.email}
          </a>
        </div>
        <div className="d fbig" aria-hidden="true">
          Athiravan · Athira ·
        </div>
        <div className="fbar">
          <span>© Athiravan Scale · ISO 9001:2015</span>
          <span>
            <a href={ROUTES.home}>Home</a> · <a href={ROUTES.products}>Products</a> · <a href="#visit">Showrooms</a>
          </span>
          <span>Madurai · Tuticorin · Tirunelveli</span>
        </div>
      </div>
    </footer>
  );
}
