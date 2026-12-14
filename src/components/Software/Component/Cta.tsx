
/* ===== CTA SECTION  (from html/06-cta.html) ===== */
export default function Cta() {
  return (
    <>
      {/* CTA */}<section className="cta" id="cta">
        <div className="ring" aria-hidden="true">
          <i>
          </i>
        </div>
        <div className="wrap">{" "}<span className="eyebrow" style={{ color: 'var(--ag)' }}>Custom software</span>{" "}<h2 className="ttl split">{"Need one for "}<em>your business?</em>
          </h2>
          <p data-rv>Tell us how your counter works today — what you weigh, how you bill, what you write down. We’ll design the app around it, like we did for AgriWeigh.</p>
          <div className="row2" data-rv>
            <a className="btn b-ag" href="contact.html">{"Let’s talk "}<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round">
                <path d="M5 12h14M13 6l6 6-6 6" />
              </svg>
            </a>
            <a className="btn b-gold" href="mailto:athira.scale@gmail.com">athira.scale@gmail.com</a>
          </div>
          <div className="cells" data-rv>{"Cell: "}<a href="tel:+919842160989" style={{ color: 'inherit' }}>98421 60989</a>{" · "}<a href="tel:+916374420103" style={{ color: 'inherit' }}>63744 20103</a>
          </div>
        </div>
      </section>
    </>
  );
}
