
/* ===== FIDUCIA SECTION  (from html/05-fiducia.html) ===== */
export default function Fiducia() {
  return (
    <>
      {/* FIDUCIA */}<section className="oapp fd" id="fiducia" style={{ '--oc': '#8EA2FF' }}>
        <div className="wrap ogrid">
          <div className="ocopy">{" "}<span className="eyebrow" style={{ color: '#A9B6FF' }}>Retail · Point of sale</span>{" "}<h2 className="d split">{"FIDUCIA "}<span className="serif" style={{ color: '#A9B6FF' }}>POS</span>
            </h2>
            <p className="lead" style={{ color: '#C7CDD6' }} data-rv>Native Android point-of-sale for retail billing — fast counters, item master and receipts from the shop floor.</p>
            <ul className="olist">
              <li data-rv>
                <i>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="6" y="2" width="12" height="20" rx="2" />
                    <path d="M10 18h4" />
                  </svg>
              </i>Native Android app</li>
              <li data-rv style={{ '--dl': '80ms' }}>
                <i>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M13 2L3 14h8l-1 8 10-12h-8z" />
                  </svg>
              </i>Fast billing counters</li>
              <li data-rv style={{ '--dl': '160ms' }}>
                <i>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 6h16M4 12h16M4 18h10" />
                  </svg>
              </i>Item master</li>
              <li data-rv style={{ '--dl': '240ms' }}>
                <i>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M6 2h12v20l-3-2-3 2-3-2-3 2zM9 7h6M9 11h6" />
                  </svg>
              </i>Receipts from the shop floor</li>
            </ul>
            <div className="otags" data-rv>
              <span>Android</span>
              <span>Retail billing</span>
              <span>Reseller ready</span>
            </div>
            <div>
              <a className="btn b-org" href="contact.html">{"Ask about FIDUCIA POS "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                  <path d="M5 12h14M13 6l6 6-6 6" />
                </svg>
              </a>
            </div>
          </div>
          <div className="ophone" data-rv>
            <span className="glow">
            </span>{" "}<div className="phone">
              <div className="dscr">
                <div className="hd">FIDUCIA · New bill<small>Counter 1</small>
                </div>
                <div className="bd" id="fdBill">
                  <div style={{ fontSize: '.72em', fontWeight: '700', letterSpacing: '.1em', color: '#5A6372' }}>ITEM MASTER</div>
                  <div className="qtiles">
                    <span>Item 1</span>
                    <span>Item 2</span>
                    <span>Item 3</span>
                    <span>Item 4</span>
                    <span>Item 5</span>
                    <span>Item 6</span>
                  </div>
                  <div style={{ fontSize: '.72em', fontWeight: '700', letterSpacing: '.1em', color: '#5A6372', marginTop: '.3em' }}>BILL</div>
                  <div className="rw">
                    <span>Item 1 × 2</span>
                    <b>₹ —</b>
                  </div>
                  <div className="rw">
                    <span>Item 2 · 1.250 kg</span>
                    <b>₹ —</b>
                  </div>
                  <div className="rw">
                    <span>Item 3 × 1</span>
                    <b>₹ —</b>
                  </div>
                  <div className="tot" style={{ marginTop: 'auto' }}>
                    <span>Total</span>
                    <b className="m">₹ —</b>
                  </div>
                  <div className="btns" style={{ marginTop: '0' }}>
                    <span className="o">Print bill</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
