
/* ===== HERO SECTION  (from html/02-hero.html) ===== */
export default function Hero() {
  return (
    <>
      {/* PAGE HERO */}<section className="hero" id="top">
        <div className="aurora" aria-hidden="true">
          <i>
          </i>
          <i>
          </i>
        </div>
        <div className="hgrid" aria-hidden="true">
        </div>
        <div className="hbig d" aria-hidden="true">SOFTWARE</div>
        <div className="wrap">{" "}<span className="eyebrow" style={{ color: 'var(--accent-2)' }}>Software · Designed &amp; developed in Madurai</span>{" "}<h1 className="d h1 split" style={{ '--base': '1100ms', marginTop: '22px' }}>
            <span className="hl">The scale talks.</span>
            <span className="hl serif grad">Our apps listen.</span>
          </h1>
          <p className="lead" data-rv style={{ '--dl': '1500ms' }}>Billing and weighing apps written in-house, so the scale, the printer and the bill work as one — and custom apps built around how your counter actually works.</p>
          <div className="hstats" data-rv style={{ '--dl': '1650ms' }}>
            <span>
              <i>
            </i>Bluetooth, USB &amp; serial scales</span>
            <span>
              <i>
            </i>PDF &amp; Excel reports</span>
            <span>
              <i>
            </i>Thermal printing</span>
            <span>
              <i>
            </i>Works offline</span>
          </div>
          <div className="apps">{" "}<a className="appc" href="#agriweigh" data-rv style={{ '--dl': '1700ms', '--bg': 'linear-gradient(160deg,#3A5E38,#22391F)' }} data-label="Open">{" "}<span className="tagp gold">CLIENT PROJECT</span>{" "}<h3 className="pj" style={{ fontWeight: '800', letterSpacing: '-.04em' }}>AgriWeigh</h3>
              <p>Live scale readings, trader records and reports for a grain trading client — all on one phone.</p>{" "}<span className="go">See the case study<b>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </b>
              </span>{" "}<span className="mini" aria-hidden="true" style={{ '--scr': 'linear-gradient(180deg,#2D4A2C 0 22%,#F1E6D3 22%)' }}>
                <i>
                </i>
            </span>{" "}</a>{" "}<a className="appc" href="#cluckscale" data-rv style={{ '--dl': '1800ms', '--bg': 'linear-gradient(160deg,#4A2414,#1A0F0A)' }} data-label="Open">{" "}<span className="tagp">POULTRY · FARM</span>{" "}<h3 className="d">CluckScale &amp; BlueWeigh</h3>
              <p>Poultry weighing and farm billing that reads the scale over Bluetooth and prints on the spot.</p>{" "}<span className="go">Explore<b>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </b>
              </span>{" "}<span className="mini" aria-hidden="true" style={{ '--scr': 'linear-gradient(180deg,#0B0D10 0 22%,#F4F5F7 22%)' }}>
                <i>
                </i>
            </span>{" "}</a>{" "}<a className="appc" href="#fiducia" data-rv style={{ '--dl': '1900ms', '--bg': 'linear-gradient(160deg,#25306A,#0D1024)' }} data-label="Open">{" "}<span className="tagp">RETAIL · POS</span>{" "}<h3 className="d">FIDUCIA POS</h3>
              <p>Native Android point-of-sale for retail billing — fast counters, item master and receipts.</p>{" "}<span className="go">Explore<b>
                  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                    <path d="M5 12h14M13 6l6 6-6 6" />
                  </svg>
                </b>
              </span>{" "}<span className="mini" aria-hidden="true" style={{ '--scr': 'linear-gradient(180deg,#0B0D10 0 22%,#F4F5F7 22%)' }}>
                <i>
                </i>
          </span>{" "}</a>{" "}</div>
        </div>
      </section>
    </>
  );
}
