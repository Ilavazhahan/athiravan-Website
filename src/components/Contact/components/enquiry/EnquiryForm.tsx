import type { FormEvent } from 'react';
import { CONTACT } from '../../data/routes';
import type { CSSVars } from '../../types';
import { capHint, capKg, fmtKg } from '../../utils/enquiry';
import { Arrow, Check, Icon } from '../Icons';
import type { BadFlags, FieldId, FormValues } from './types';

/* ---------- static option data ---------- */
const NEEDS = [
  {
    value: 'A new scale',
    title: 'A new scale',
    sub: 'Table-top, platform, poultry or precision',
    icon: <path d="M3 20h18M6 20l2-9h8l2 9M12 11V5M8 5h8" />,
  },
  {
    value: 'Service & calibration',
    title: 'Service & calibration',
    sub: 'Repairs and checks for your scale',
    icon: <path d="M14.7 6.3a4 4 0 0 0-5.4 5.4L3 18v3h3l6.3-6.3a4 4 0 0 0 5.4-5.4l-2.6 2.6-2.4-.6-.6-2.4z" />,
  },
  {
    value: 'Billing software',
    title: 'Billing software',
    sub: 'FIDUCIA, CluckScale, AgriWeigh',
    icon: (
      <>
        <rect x="6" y="2" width="12" height="20" rx="2" />
        <path d="M10 18h4" />
      </>
    ),
  },
  {
    value: 'Full catalogue / price list',
    title: 'Full catalogue',
    sub: '79+ models and weighbridges',
    icon: (
      <>
        <path d="M4 4h12l4 4v12H4z" />
        <path d="M8 12h8M8 16h5" />
      </>
    ),
  },
];
const USES = ['Shop counter', 'Poultry & meat', 'Farm & livestock', 'Godown & factory', 'Jewellery & lab'];
const ROOMS = ['Madurai', 'Tuticorin', 'Tirunelveli'];
const REPLIES = ['Phone call', 'WhatsApp', 'Email'];

/* ---------- small reusable pieces ---------- */
interface FieldProps {
  id: FieldId | 'town';
  label: string;
  type: string;
  autoComplete: string;
  inputMode?: 'tel';
  required?: boolean;
  dataReq?: boolean;
  value: string;
  valid: boolean;
  bad?: boolean;
  error?: string;
  onChange: (v: string) => void;
  onBlur?: () => void;
}

function Field({ id, label, type, autoComplete, inputMode, required, dataReq, value, valid, bad, error, onChange, onBlur }: FieldProps) {
  return (
    <div className={'fl' + (valid ? ' valid' : '') + (bad ? ' bad' : '')} {...(dataReq ? { 'data-req': '' } : {})}>
      <input
        id={id}
        name={id}
        type={type}
        autoComplete={autoComplete}
        inputMode={inputMode}
        placeholder=" "
        required={required}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        onBlur={onBlur}
        aria-invalid={bad ? 'true' : undefined}
        aria-describedby={bad && error ? `${id}-err` : undefined}
      />
      <label htmlFor={id}>
        {label}
        {required && (
          <>
            {' '}
            <span className="req">*</span>
          </>
        )}
      </label>
      <span className="ok" aria-hidden="true">
        <Check />
      </span>
      {error && (
        <span className="err" id={`${id}-err`}>
          {error}
        </span>
      )}
    </div>
  );
}

function Legend({ title, note }: { title: string; note: string }) {
  return (
    <legend className="lg">
      <b>{title}</b>
      <span>{note}</span>
    </legend>
  );
}

/* ---------- the form ---------- */
interface Props {
  values: FormValues;
  bad: BadFlags;
  valid: Record<FieldId | 'town', boolean>;
  set: <K extends keyof FormValues>(key: K, value: FormValues[K]) => void;
  onFieldBlur: (id: FieldId) => void;
  onSubmit: (e: FormEvent<HTMLFormElement>) => void;
}

export function EnquiryForm({ values: v, bad, valid, set, onFieldBlur, onSubmit }: Props) {
  const kg = capKg(v.cap);

  return (
    <form className="formcard" id="form" noValidate data-rv onSubmit={onSubmit}>
      {/* [form] what do you need */}
      <fieldset>
        <Legend title="What do you need?" note="REQUIRED" />
        <div className="need" id="need">
          {NEEDS.map((n) => (
            <label className="opt" key={n.value}>
              <input type="radio" name="need" value={n.value} checked={v.need === n.value} onChange={() => set('need', n.value)} />
              <span className="ic">
                <Icon>{n.icon}</Icon>
              </span>
              <b>{n.title}</b>
              <small>{n.sub}</small>
            </label>
          ))}
        </div>
      </fieldset>

      {/* [form] where it will be used */}
      <fieldset>
        <Legend title="Where will it be used?" note="OPTIONAL" />
        <div className="chips">
          {USES.map((u) => (
            <label className="chip" key={u}>
              <input type="radio" name="use" value={u} checked={v.use === u} onChange={() => set('use', u)} />
              {u}
            </label>
          ))}
        </div>
      </fieldset>

      {/* [form] about you */}
      <fieldset>
        <Legend title="About you" note="NAME & PHONE REQUIRED" />
        <div className="grid2">
          <Field id="name" label="Your name" type="text" autoComplete="name" required dataReq value={v.name} valid={valid.name} bad={bad.name && !valid.name} error="Please tell us your name." onChange={(x) => set('name', x)} onBlur={() => onFieldBlur('name')} />
          <Field id="phone" label="Phone or WhatsApp" type="tel" inputMode="tel" autoComplete="tel" required dataReq value={v.phone} valid={valid.phone} bad={bad.phone && !valid.phone} error="Enter a 10-digit number so we can call you back." onChange={(x) => set('phone', x)} onBlur={() => onFieldBlur('phone')} />
          <Field id="email" label="Email (optional)" type="email" autoComplete="email" value={v.email} valid={valid.email} bad={bad.email && !valid.email} error="That email doesn’t look right — check for a missing @ or dot." onChange={(x) => set('email', x)} onBlur={() => onFieldBlur('email')} />
          <Field id="town" label="Town or city" type="text" autoComplete="address-level2" value={v.town} valid={valid.town} onChange={(x) => set('town', x)} />
        </div>
      </fieldset>

      {/* [form] rough capacity slider */}
      <fieldset>
        <Legend title="Rough capacity" note="DRAG TO SET" />
        <div className="cap">
          <div className="capv">
            <span className="d" id="capOut">{fmtKg(kg)}</span>
            <span className="m" id="capHint">{capHint(kg)}</span>
          </div>
          <input
            type="range"
            id="cap"
            min={0}
            max={100}
            value={v.cap}
            style={{ '--fill': `${v.cap}%` } as CSSVars}
            aria-label="Rough capacity"
            aria-valuetext={fmtKg(kg)}
            onChange={(e) => set('cap', Number(e.target.value))}
          />
          <div className="capt">
            <span>1 KG</span>
            <span>30 KG</span>
            <span>300 KG</span>
            <span>3 T</span>
          </div>
        </div>
      </fieldset>

      {/* [form] nearest showroom */}
      <fieldset>
        <Legend title="Nearest showroom" note="OPTIONAL" />
        <div className="chips">
          {ROOMS.map((r) => (
            <label className="pill" key={r}>
              <input type="radio" name="room" value={r} checked={v.room === r} onChange={() => set('room', r)} />
              <i></i>
              {r}
            </label>
          ))}
        </div>
      </fieldset>

      {/* [form] message */}
      <div className="fl">
        <textarea id="msg" name="msg" maxLength={600} placeholder=" " value={v.msg} onChange={(e) => set('msg', e.target.value)}></textarea>
        <label htmlFor="msg">What do you weigh? Capacity, quantity or questions</label>
        <span className="counter" id="count">{v.msg.length} / 600</span>
      </div>

      {/* [form] reply preference */}
      <fieldset>
        <Legend title="How should we reply?" note="OPTIONAL" />
        <div className="chips">
          {REPLIES.map((r) => (
            <label className="chip" key={r}>
              <input type="radio" name="reply" value={r} checked={v.reply === r} onChange={() => set('reply', r)} />
              {r}
            </label>
          ))}
        </div>
      </fieldset>

      {/* [form] submit */}
      <div className="submit">
        <p>Sending opens your email app with everything filled in, addressed to {CONTACT.email}.</p>
        <button className="btn b-ink" type="submit">
          Send enquiry <Arrow />
        </button>
      </div>
    </form>
  );
}
