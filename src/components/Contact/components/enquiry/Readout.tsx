import { useEffect, useMemo, useRef, type RefObject } from 'react';
import { CONTACT } from '../../data/routes';
import { useSpringReadout } from '../../hooks/useSpringReadout';
import type { CSSVars } from '../../types';
import { istNow, pad2 } from '../../utils/time';
import type { ReceiptRowData } from './types';

/* [confetti] colour, dx, dy, delay — shown on the "Weighed & ready" overlay */
const CONFETTI: [string, number, number, number][] = [
  ['#F26A1B', 130, 90, 0], ['#29E07F', 164, 119, 23], ['#FFFFFF', 192, 160, 46], ['#FFC53D', 113, 156, 69],
  ['#7FD3F2', 129, 198, 92], ['#F26A1B', 132, 247, 115], ['#29E07F', 66, 204, 138], ['#FFFFFF', 58, 249, 161],
  ['#FFC53D', 36, 293, 184], ['#7FD3F2', 0, 223, 207], ['#F26A1B', -30, 257, 10], ['#29E07F', -71, 285, 33],
  ['#FFFFFF', -67, 206, 56], ['#FFC53D', -110, 221, 79], ['#7FD3F2', -159, 224, 102], ['#F26A1B', -117, 158, 125],
  ['#29E07F', -162, 149, 148], ['#FFFFFF', -206, 126, 171], ['#FFC53D', -136, 90, 194], ['#7FD3F2', -170, 60, 217],
  ['#F26A1B', -197, 18, 20], ['#29E07F', -119, 21, 43], ['#FFFFFF', -133, -22, 66], ['#FFC53D', -136, -72, 89],
  ['#7FD3F2', -69, -30, 112], ['#F26A1B', -60, -74, 135], ['#29E07F', -37, -119, 158], ['#FFFFFF', 0, -49, 181],
  ['#FFC53D', 31, -83, 204], ['#7FD3F2', 73, -110, 7], ['#F26A1B', 70, -31, 30], ['#29E07F', 114, -46, 53],
  ['#FFFFFF', 164, -48, 76], ['#FFC53D', 122, 19, 99], ['#7FD3F2', 167, 29, 122], ['#F26A1B', 212, 53, 145],
];

const VU_COUNT = 24;

/** One line on the printed slip. Types itself out whenever its value changes. */
function ReceiptRow({ label, value }: ReceiptRowData) {
  const val = value ? value.toUpperCase() : '';
  const ref = useRef<HTMLDivElement>(null);
  const prev = useRef<string | undefined>(undefined);

  useEffect(() => {
    if (prev.current === val) return;
    prev.current = val;
    const r = ref.current;
    if (!r) return;
    r.classList.remove('print');
    if (val) {
      void r.offsetWidth; // restart the CSS animation
      r.classList.add('print');
    }
  }, [val]);

  return (
    <div className={'rc-r' + (val ? ' on' : '')} ref={ref}>
      <span>{label}</span>
      <i></i>
      <b style={val ? ({ '--n': Math.max(4, Math.min(24, val.length)) } as CSSVars) : undefined}>{val || '……'}</b>
    </div>
  );
}

function Receipt({ rows, totalRef }: { rows: ReceiptRowData[]; totalRef: RefObject<HTMLElement> }) {
  const stamp = useMemo(() => {
    const ist = istNow();
    return (
      ist.toLocaleDateString('en-IN', { day: '2-digit', month: 'short', year: 'numeric' }).toUpperCase() +
      ' · ' + pad2(ist.getHours()) + ':' + pad2(ist.getMinutes()) + ' IST'
    );
  }, []);

  const bars = useMemo(
    () =>
      Array.from({ length: 46 }, (_, i) => ({
        i,
        w: [1, 1, 2, 1, 3, 1, 2, 2][(i * 7 + (i >> 2)) % 8],
      })),
    [],
  );

  return (
    <div className="receipt" aria-hidden="true">
      <div className="paper">
        <div className="rc-h">
          <b>ATHIRAVAN SCALE</b>
          <span>ENQUIRY SLIP · MADURAI</span>
          <span id="rcDate">{stamp}</span>
        </div>
        <div className="rc-rows">
          {rows.map((r) => (
            <ReceiptRow key={r.label} {...r} />
          ))}
        </div>
        <div className="rc-tot">
          <span>GROSS</span>
          <b id="rcTot" ref={totalRef}>0.000 KG</b>
        </div>
        <div className="bars" id="bars">
          {bars.map((b) => (
            <i key={b.i} style={{ width: b.w }}></i>
          ))}
        </div>
        <div className="rc-f">THANK YOU · நன்றி</div>
        <div className="stamp">
          READY
          <br />
          TO SEND
        </div>
      </div>
    </div>
  );
}

interface Props {
  sent: boolean;
  stable: boolean;
  reqCount: number;
  /** 0..1 — live fill of the scale. */
  target: number;
  /** Number of lit VU segments. */
  lit: number;
  rows: ReceiptRowData[];
  onEdit: () => void;
}

/* ===== ENQUIRY: right column — dark scale readout + printed slip ===== */
export function Readout({ sent, stable, reqCount, target, lit, rows, onEdit }: Props) {
  const asideRef = useRef<HTMLElement>(null);
  const lcdRef = useRef<HTMLSpanElement>(null);
  const totalRef = useRef<HTMLElement>(null);
  const panRef = useRef<HTMLImageElement>(null);

  useSpringReadout(target, { lcd: lcdRef, total: totalRef, pan: panRef });

  // `.sent` is toggled on the DOM node (not via className) so it never clobbers
  // the `.is-in` class that the reveal observer adds to this element.
  useEffect(() => {
    asideRef.current?.classList.toggle('sent', sent);
  }, [sent]);

  return (
    <aside className="rcol" id="rcol" ref={asideRef} aria-label="Enquiry readout" data-rv style={{ '--dl': '150ms' } as CSSVars}>
      <div className={'readout' + (stable ? ' stable' : '') + (sent ? ' sent' : '')} id="readout">
        <div className="rhead">
          <span className="m">ENQUIRY SCALE · ATHIRA</span>
          <span className="live">
            <i></i>
            <span id="stab">{stable ? 'STABLE' : 'WEIGHING'}</span>
          </span>
        </div>

        <div className="inst">
          <div className="pan">
            <img id="panImg" ref={panRef} src="/assets/img/scale-pan.webp" alt="" />
          </div>
          <div className="lcdcol">
            <div className="lcd" aria-live="polite">
              <span className="lbl">NET</span>
              <span className="v" id="lcd" ref={lcdRef}>0.000</span>
              <span className="u">KG</span>
            </div>
            <div className="vu" id="vu" aria-hidden="true">
              {Array.from({ length: VU_COUNT }, (_, i) => (
                <i key={i} className={i < lit ? 'on' : undefined} style={{ '--k': i } as CSSVars}></i>
              ))}
            </div>
            <div className="rfoot">
              <span id="reqTxt">{reqCount} OF 3 REQUIRED</span>
              <span className="keys3">
                <b>ZERO</b>
                <b>TARE</b>
                <b className="pr">PRINT</b>
              </span>
            </div>
          </div>
        </div>

        <div className="slot" aria-hidden="true">
          <i></i>
        </div>

        {/* [readout] success overlay */}
        <div className="done" id="done" role="status">
          {CONFETTI.map(([color, dx, dy, dl], i) => (
            <i key={i} className="cf" style={{ background: color, '--dx': `${dx}px`, '--dy': `${dy}px`, '--dl': `${dl}ms` } as CSSVars}></i>
          ))}
          <svg className="tick" viewBox="0 0 84 84" aria-hidden="true">
            <circle cx="42" cy="42" r="38" fill="none" stroke="#29E07F" strokeWidth="3" />
            <path d="M26 43l11 11 21-23" fill="none" stroke="#29E07F" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          <div className="d">Weighed &amp; ready.</div>
          <p>
            Your email app should open with the enquiry filled in — just press send. If nothing opened, write to{' '}
            <b style={{ color: '#fff' }}>{CONTACT.email}</b>.
          </p>
          <button type="button" className="btn b-ghost" id="again" onClick={onEdit}>
            Edit enquiry
          </button>
        </div>
      </div>

      {/* [readout] printed slip */}
      <Receipt rows={rows} totalRef={totalRef} />
    </aside>
  );
}
