import { useEffect, useRef, useState, type ReactElement, type RefObject } from 'react';
import { istNow, pad2 } from '../utils/time';

const f = (n: number) => n.toFixed(1);

/** 120 tick marks (every 3°), bold every 30° with a 0–55 label. Same geometry as the original SVG. */
function Ticks() {
  const els: ReactElement[] = [];
  for (let k = 0; k < 120; k++) {
    const a = (k * 3 * Math.PI) / 180;
    const s = Math.sin(a);
    const c = Math.cos(a);
    const major = k % 10 === 0;
    const mid = !major && k % 5 === 0;
    const r2 = major ? 180 : mid ? 187 : 191;
    els.push(
      <line
        key={'l' + k}
        x1={f(200 + 196 * s)}
        y1={f(200 - 196 * c)}
        x2={f(200 + r2 * s)}
        y2={f(200 - r2 * c)}
        stroke={major ? '#F26A1B' : '#FFFFFF'}
        strokeOpacity={major ? 1 : mid ? 0.45 : 0.22}
        strokeWidth={major ? 2 : 1}
      />,
    );
    if (major) {
      els.push(
        <text
          key={'t' + k}
          x={f(200 + 166 * s)}
          y={f(200 - 166 * c + 4)}
          textAnchor="middle"
          fill="#8E97A4"
          fontFamily="JetBrains Mono, monospace"
          fontSize="11"
        >
          {k / 2}
        </text>,
      );
    }
  }
  return (
    <g className="ticks">
      {els}
      <circle cx="200" cy="200" r="150" fill="none" stroke="#fff" strokeOpacity=".06" strokeDasharray="2 6" />
    </g>
  );
}

/** Live IST clock inside the dial. Own component so only it re-renders each second. */
function Clock({ needleRef }: { needleRef: RefObject<SVGGElement> }) {
  const [now, setNow] = useState<Date>(() => istNow());

  useEffect(() => {
    let first = true;
    let timeout = 0;
    const needle = needleRef.current;

    const tick = () => {
      const ist = istNow();
      setNow(ist);
      if (first && needle) {
        timeout = window.setTimeout(() => needle.classList.remove('needleIn'), 2900);
        first = false;
      }
      if (needle && !needle.classList.contains('needleIn')) {
        needle.style.transform = `rotate(${ist.getSeconds() * 6}deg)`;
      }
    };
    if (needle) needle.style.transform = `rotate(${new Date().getSeconds() * 6}deg)`;
    tick();
    const id = window.setInterval(tick, 1000);
    return () => {
      clearInterval(id);
      clearTimeout(timeout);
    };
  }, [needleRef]);

  const date = now.toLocaleDateString('en-IN', { weekday: 'short', day: 'numeric', month: 'short' }).toUpperCase();

  return (
    <div className="dcenter" style={{ paddingTop: '34%' }}>
      <span className="k">MADURAI TIME · IST</span>
      <span className="clock" id="clock">
        {pad2(now.getHours())}:{pad2(now.getMinutes())}
        <small>{pad2(now.getSeconds())}</small>
      </span>
      <span className="k" id="date">
        {date}
      </span>
    </div>
  );
}

/* ===== HERO: dial with live clock ===== */
export function Dial() {
  const needleRef = useRef<SVGGElement>(null);

  return (
    <div className="dialbox" aria-hidden="true">
      <svg viewBox="0 0 400 400">
        <Ticks />
        <g className="needle needleIn" id="needle" ref={needleRef}>
          <line x1="200" y1="200" x2="200" y2="58" stroke="#F26A1B" strokeWidth="3" strokeLinecap="round" />
          <line x1="200" y1="200" x2="200" y2="226" stroke="#F26A1B" strokeWidth="3" strokeLinecap="round" />
          <circle cx="200" cy="200" r="9" fill="#F26A1B" />
          <circle cx="200" cy="200" r="3" fill="#0B0D10" />
        </g>
      </svg>
      <div className="orb">
        <i></i>
      </div>
      <Clock needleRef={needleRef} />
      <div className="badge" style={{ left: '-2%', top: '14%' }}>
        <div className="k">ISO 9001:2015</div>
        <div style={{ fontWeight: 600, fontSize: 14 }}>Certified company</div>
      </div>
      <div className="badge" style={{ right: 0, bottom: '12%', animationDelay: '-3s' }}>
        <div className="k">3 SHOWROOMS</div>
        <div style={{ fontWeight: 600, fontSize: 14 }}>South Tamil Nadu</div>
      </div>
    </div>
  );
}
