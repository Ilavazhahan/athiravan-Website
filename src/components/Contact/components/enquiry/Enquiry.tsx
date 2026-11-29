import { useEffect, useRef, useState, type FormEvent } from 'react';
import { flushSync } from 'react-dom';
import { CONTACT } from '../../data/routes';
import { capKg, emailOk, fmtKg, maskPhone, phoneOk } from '../../utils/enquiry';
import { useToast } from '../Toast';
import { Words } from '../Words';
import { EnquiryForm } from './EnquiryForm';
import { Readout } from './Readout';
import { INITIAL_VALUES, type BadFlags, type FieldId, type FormValues, type ReceiptRowData } from './types';

const VU_COUNT = 24;
const reduceMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/** Restart the CSS shake animation on an element. */
function shake(el: HTMLElement | null) {
  if (!el) return;
  el.classList.remove('bad-shake');
  void el.offsetWidth;
  el.classList.add('bad-shake');
}

/** Is this field currently invalid? (empty optional email is fine) */
function isBad(id: FieldId, value: string): boolean {
  if (id === 'name') return value.trim().length < 2;
  if (id === 'phone') return !phoneOk(value);
  return value.trim() ? !emailOk(value.trim()) : false;
}

/* ===== ENQUIRY (section 01) ===== */
export function Enquiry() {
  const say = useToast();
  const [v, setV] = useState<FormValues>(INITIAL_VALUES);
  const [bad, setBad] = useState<BadFlags>({ name: false, phone: false, email: false });
  const [sent, setSent] = useState(false);
  const mailTimer = useRef(0);

  useEffect(() => () => window.clearTimeout(mailTimer.current), []);

  const set = <K extends keyof FormValues>(key: K, value: FormValues[K]) => setV((p) => ({ ...p, [key]: value }));

  /* ---------- derived state (replaces the old update()) ---------- */
  const name = v.name.trim();
  const phone = v.phone.trim();
  const email = v.email.trim();
  const town = v.town.trim();
  const msg = v.msg.trim();
  const capText = fmtKg(capKg(v.cap));

  const done = { need: !!v.need, name: name.length > 1, phone: phoneOk(phone), msg: msg.length >= 8 };
  const valid = {
    name: name.length > 1,
    phone: phoneOk(v.phone),
    email: !!v.email && emailOk(v.email),
    town: town.length > 1,
  };

  const weight =
    (done.need ? 0.3 : 0) + (done.name ? 0.2 : 0) + (done.phone ? 0.25 : 0) + (done.msg ? 0.15 : 0) +
    (v.use ? 0.04 : 0) + (email && emailOk(email) ? 0.03 : 0) + (town ? 0.03 : 0);
  const liveTarget = Math.min(1, weight);
  const lit = Math.round(liveTarget * VU_COUNT);
  const reqCount = [done.need, done.name, done.phone].filter(Boolean).length;
  const stable = done.need && done.name && done.phone;

  const rows: ReceiptRowData[] = [
    { label: 'NEED', value: v.need },
    { label: 'USED FOR', value: v.use },
    { label: 'NAME', value: done.name ? name : '' },
    { label: 'PHONE', value: done.phone ? maskPhone(phone) : '' },
    { label: 'CAPACITY', value: 'UP TO ~' + capText },
    { label: 'SHOWROOM', value: v.room },
    { label: 'REPLY BY', value: v.reply },
  ];

  /* ---------- handlers ---------- */
  const onFieldBlur = (id: FieldId) => setBad((b) => ({ ...b, [id]: isBad(id, v[id]) }));

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    let firstBad: HTMLElement | null = null;

    if (!v.need) {
      const n = document.getElementById('need');
      shake(n);
      firstBad = firstBad ?? n?.querySelector<HTMLElement>('input') ?? null;
      say('Pick what you need first');
    }

    const ids: FieldId[] = ['name', 'phone', 'email'];
    const flags: BadFlags = { name: isBad('name', v.name), phone: isBad('phone', v.phone), email: isBad('email', v.email) };
    // Commit the `.bad` classes first so the shake isn't wiped by the re-render.
    flushSync(() => setBad(flags));
    for (const id of ids) {
      if (!flags[id]) continue;
      const input = document.getElementById(id);
      shake(input?.parentElement ?? null);
      firstBad = firstBad ?? input;
    }

    if (firstBad) {
      const target: HTMLElement = firstBad;
      target.focus({ preventScroll: true });
      target.closest<HTMLElement>('fieldset, .fl')?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
      return;
    }

    const body = [
      'Need: ' + v.need,
      v.use && 'Used for: ' + v.use,
      'Rough capacity: ' + capText,
      'Nearest showroom: ' + v.room,
      'Reply by: ' + v.reply,
      '',
      'Name: ' + name,
      'Phone: ' + phone,
      email && 'Email: ' + email,
      town && 'Town: ' + town,
      '',
      msg,
    ]
      .filter((l) => l !== '' && l !== false)
      .join('\n');

    setSent(true);
    if (innerWidth < 1100) {
      document.getElementById('readout')?.scrollIntoView({ behavior: reduceMotion() ? 'auto' : 'smooth', block: 'center' });
    }
    mailTimer.current = window.setTimeout(() => {
      location.href =
        `mailto:${CONTACT.email}?subject=` + encodeURIComponent(`Enquiry — ${v.need} — ${name}`) + '&body=' + encodeURIComponent(body);
    }, 900);
  };

  return (
    <section className="sec" id="enquiry" style={{ paddingTop: 'clamp(60px,8vw,110px)' }}>
      <div className="eqbig d" aria-hidden="true">
        ENQUIRY
      </div>
      <div className="wrap">
        <div className="head">
          <div>
            <span className="eyebrow" style={{ color: 'var(--muted-2)' }}>
              01 · Enquiry
            </span>
            <h2 className="d h2 split">
              <Words text="Put it on " />
              <span className="serif">
                <Words text="the pan." start={3} />
              </span>
            </h2>
          </div>
          <p className="lead" style={{ color: 'var(--muted)' }} data-rv>
            Fill in what you can. The readout weighs your enquiry as you go — once it reads stable, we have all we need to call you back.
          </p>
        </div>

        <div className="eq">
          {/* [enquiry] LEFT: form card */}
          <EnquiryForm values={v} bad={bad} valid={valid} set={set} onFieldBlur={onFieldBlur} onSubmit={onSubmit} />

          {/* [enquiry] RIGHT: live readout + printed slip */}
          <Readout
            sent={sent}
            stable={stable}
            reqCount={reqCount}
            target={sent ? 1 : liveTarget}
            lit={lit}
            rows={rows}
            onEdit={() => setSent(false)}
          />
        </div>
      </div>
    </section>
  );
}
