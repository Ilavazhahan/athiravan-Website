import { useState, type ReactNode } from 'react';
import { ROUTES } from '../data/routes';
import { Words } from './Words';

interface FaqItem {
  q: string;
  a: ReactNode;
}

const FAQS: FaqItem[] = [
  {
    q: 'Which scale is right for me?',
    a: (
      <>
        Try the <a href={ROUTES.finder}>scale finder</a> on our home page — a few taps and it suggests a model. Or tell us what you weigh in the form above and we’ll match the capacity and pan size.
      </>
    ),
  },
  {
    q: 'Do you service and calibrate scales?',
    a: 'Yes. Our scales are designed, fabricated and calibrated in-house, and each of our showrooms in Madurai, Tuticorin and Tirunelveli handles service. Pick “Service & calibration” in the form.',
  },
  {
    q: 'Can the scale work with billing software?',
    a: (
      <>
        We write our own apps: FIDUCIA POS for retail billing, CluckScale &amp; BlueWeigh for poultry weighing that reads the scale over Bluetooth, and AgriWeigh for produce. See them on the <a href={ROUTES.softwareSection}>software</a> section.
      </>
    ),
  },
  {
    q: 'Do you make more models than the website shows?',
    a: 'Yes — there are 79+ models in the full price list, plus weighbridges. Choose “Full catalogue” in the form and we’ll send it over.',
  },
];

/* ===== FAQ ===== */
export function Faq() {
  const [open, setOpen] = useState<boolean[]>(() => FAQS.map((_, i) => i === 0));
  const toggle = (i: number) => setOpen((o) => o.map((v, k) => (k === i ? !v : v)));

  return (
    <section className="sec" id="faq">
      <div className="wrap faq">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 18, position: 'sticky', top: 110 }}>
          <span className="eyebrow" style={{ color: 'var(--muted-2)' }}>
            03 · Before you call
          </span>
          <h2 className="d h2 split">
            <Words text="Quick " />
            <span className="serif">
              <Words text="answers." start={1} />
            </span>
          </h2>
          <p className="lead" style={{ color: 'var(--muted)' }} data-rv>
            Still unsure? Put your question in the enquiry — a person who builds the scales will answer.
          </p>
        </div>

        {/* [faq] accordion list */}
        <div id="faqList" data-rv>
          {FAQS.map((item, i) => (
            <div className={'qa' + (open[i] ? ' open' : '')} key={i}>
              <button type="button" aria-expanded={open[i]} aria-controls={`a${i + 1}`} id={`q${i + 1}`} onClick={() => toggle(i)}>
                {item.q}
                <span className="pm" aria-hidden="true"></span>
              </button>
              <div className="ans" id={`a${i + 1}`} role="region" aria-labelledby={`q${i + 1}`}>
                <div>
                  <p>{item.a}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
