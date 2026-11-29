import { CONTACT } from '../data/routes';
import type { CSSVars } from '../types';
import { Dial } from './Dial';
import { MailIcon, PhoneIcon } from './Icons';
import { useToast } from './Toast';
import { Words } from './Words';

/* ===== HERO ===== */
export function Hero() {
  const say = useToast();

  const copyEmail = () => {
    const v = CONTACT.email;
    (navigator.clipboard ? navigator.clipboard.writeText(v) : Promise.reject()).then(
      () => say('Email copied — ' + v),
      () => {
        location.href = 'mailto:' + v;
      },
    );
  };

  return (
    <section className="hero" id="top">
      {/* [hero] background layers */}
      <div className="aurora" aria-hidden="true">
        <i></i>
        <i></i>
        <i></i>
      </div>
      <div className="hgrid" aria-hidden="true"></div>
      <div className="grain" aria-hidden="true"></div>

      <div className="wrap hgridL">
        {/* [hero] LEFT: heading + quick contact tiles */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: 'clamp(20px,2.4vw,30px)' }}>
          <span className="eyebrow" style={{ color: 'var(--accent)' }}>
            Contact · Madurai · Tuticorin · Tirunelveli
          </span>
          <h1 className="d h1 split" style={{ '--base': '1100ms' } as CSSVars}>
            <span className="hl">
              <Words text="Let’s talk" />
            </span>
            <span className="hl serif grad">
              <Words text="weight." start={2} />
            </span>
          </h1>
          <p className="lead" data-rv style={{ '--dl': '1500ms' } as CSSVars}>
            Shop, farm, factory or godown — tell us what goes on the pan. We’ll suggest the right capacity and send you a quote.
          </p>
          <p className="ta" data-rv style={{ '--dl': '1600ms', margin: 0, color: '#8E97A4' } as CSSVars}>
            துல்லியமான எடை, நம்பகமான சேவை
          </p>

          <div className="quick">
            <button
              type="button"
              className="qt"
              data-rv
              style={{ '--dl': '1650ms' } as CSSVars}
              data-label="Copy"
              aria-label={`Copy email address ${CONTACT.email}`}
              onClick={copyEmail}
            >
              <span className="ic">
                <MailIcon />
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0, textAlign: 'left' }}>
                <span className="k">Email</span>
                <span className="v">{CONTACT.email}</span>
              </span>
              <span className="act">COPY</span>
            </button>

            <a className="qt" data-rv style={{ '--dl': '1750ms' } as CSSVars} href={CONTACT.phone1.href} data-label="Call">
              <span className="ic">
                <PhoneIcon />
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                <span className="k">Phone</span>
                <span className="v">{CONTACT.phone1.label}</span>
              </span>
              <span className="act">CALL</span>
            </a>

            <a className="qt" data-rv style={{ '--dl': '1850ms' } as CSSVars} href={CONTACT.phone2.href} data-label="Call">
              <span className="ic">
                <PhoneIcon />
              </span>
              <span style={{ display: 'flex', flexDirection: 'column', gap: 4, minWidth: 0 }}>
                <span className="k">Phone 2</span>
                <span className="v">{CONTACT.phone2.label}</span>
              </span>
              <span className="act">CALL</span>
            </a>
          </div>
        </div>

        {/* [hero] RIGHT: live IST clock dial */}
        <Dial />
      </div>

      <a href="#enquiry" className="scue">
        SCROLL<i></i>
      </a>
    </section>
  );
}
