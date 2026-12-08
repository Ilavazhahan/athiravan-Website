import { useState } from 'react';
import { SHOWROOMS } from '../data/showrooms';
import type { CSSVars } from '../types';
import { Arrow } from './Icons';
import { Words } from './Words';

const FONT = 'Inter Tight, sans-serif';

/** Schematic map; pin `index` lights up when its card is hovered/focused. */
function ShowroomMap({ active }: { active: number | null }) {
  return (
    <div className="map" id="map" data-rv>
      <svg viewBox="0 0 400 500" role="img" aria-label="Schematic map of the three showrooms: Madurai, Tirunelveli and Tuticorin">
        <defs>
          <pattern id="g" width="20" height="20" patternUnits="userSpaceOnUse">
            <path d="M20 0H0V20" fill="none" stroke="#1A1F27" strokeWidth="1" />
          </pattern>
          <radialGradient id="glow">
            <stop offset="0" stopColor="#F26A1B" stopOpacity=".35" />
            <stop offset="1" stopColor="#F26A1B" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="500" fill="url(#g)" />
        <circle cx="220" cy="90" r="120" fill="url(#glow)" />
        <path className="route r1" d="M220 90 C 180 220, 150 300, 130 400" fill="none" stroke="#F26A1B" strokeWidth="2" />
        <path className="route r2" d="M220 90 C 260 220, 290 300, 300 380" fill="none" stroke="#F26A1B" strokeWidth="2" />
        <path className="route r3" d="M130 400 C 190 420, 250 400, 300 380" fill="none" stroke="#5A6372" strokeWidth="1.5" />
        <path className="flow" d="M220 90 C 180 220, 150 300, 130 400" fill="none" stroke="#FFC08A" strokeWidth="2" />
        <path className="flow" d="M220 90 C 260 220, 290 300, 300 380" fill="none" stroke="#FFC08A" strokeWidth="2" />

        <g className={'pin' + (active === 0 ? ' on' : '')}>
          <circle className="pulse" cx="220" cy="90" r="8" fill="#F26A1B" />
          <circle className="dot" cx="220" cy="90" r="9" fill="#F26A1B" stroke="#fff" strokeWidth="3" />
          <text x="238" y="74" fill="#fff" fontFamily={FONT} fontWeight={600} fontSize="20">Madurai</text>
        </g>
        <g className={'pin' + (active === 1 ? ' on' : '')}>
          <circle className="pulse" cx="300" cy="380" r="8" fill="#F26A1B" style={{ animationDelay: '-.7s' }} />
          <circle className="dot" cx="300" cy="380" r="9" fill="#F26A1B" stroke="#fff" strokeWidth="3" />
          <text x="252" y="418" fill="#fff" fontFamily={FONT} fontWeight={600} fontSize="20">Tuticorin</text>
        </g>
        <g className={'pin' + (active === 2 ? ' on' : '')}>
          <circle className="pulse" cx="130" cy="400" r="8" fill="#F26A1B" style={{ animationDelay: '-1.4s' }} />
          <circle className="dot" cx="130" cy="400" r="9" fill="#F26A1B" stroke="#fff" strokeWidth="3" />
          <text x="40" y="440" fill="#fff" fontFamily={FONT} fontWeight={600} fontSize="20">Tirunelveli</text>
        </g>
        <text x="20" y="484" fill="#5A6372" fontFamily="JetBrains Mono, monospace" fontSize="11">
          SCHEMATIC · NOT TO SCALE
        </text>
      </svg>
    </div>
  );
}

/* ===== SHOWROOMS ===== */
export function Showrooms() {
  const [active, setActive] = useState<number | null>(null);

  return (
    <section className="sec" id="visit" style={{ background: '#fff' }}>
      <div className="wrap">
        <div className="head">
          <div>
            <span className="eyebrow" style={{ color: 'var(--muted-2)' }}>
              02 · Visit
            </span>
            <h2 className="d h2 split">
              <Words text="See it, try it, " />
              <span className="serif">
                <Words text="take it home." start={4} />
              </span>
            </h2>
          </div>
          <p className="lead" style={{ color: 'var(--muted)' }} data-rv>
            Every model on display, with the people who build the scales to answer your questions.
          </p>
        </div>

        <div className="visit">
          {/* [showrooms] schematic map */}
          <ShowroomMap active={active} />

          {/* [showrooms] showroom cards */}
          <div className="cards">
            {SHOWROOMS.map((r, i) => (
              <a
                key={r.city}
                className="room"
                data-room={i}
                data-rv
                style={r.delay ? ({ '--dl': `${r.delay}ms` } as CSSVars) : undefined}
                data-label="Directions"
                href={r.mapsUrl}
                target="_blank"
                rel="noopener"
                onMouseEnter={() => setActive(i)}
                onFocus={() => setActive(i)}
                onMouseLeave={() => setActive(null)}
                onBlur={() => setActive(null)}
              >
                <span className="no">{r.no}</span>
                <span className="meta">
                  {r.tag && <span className="tag">{r.tag}</span>}
                  <span className="d city">{r.city}</span>
                  <span className="ta">{r.tamil}</span>
                  <span className="ph">{r.details}</span>
                </span>
                <span className="arr" aria-hidden="true">
                  <Arrow size={20} />
                </span>
                <img src={r.image} alt="" />
                <span className="sr">Opens Google Maps in a new tab</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
