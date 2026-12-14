import posterAgriweighOverview from '../assets/agriweigh-overview.webp';
import posterAgriweigh3Steps from '../assets/agriweigh-3-steps.webp';
import posterAgriweighBeforeAfter from '../assets/agriweigh-before-after.webp';

/* ===== AGRIWEIGH SECTION  (from html/03-agriweigh.html) ===== */
export default function AgriWeigh() {
  return (
    <>
      {/* AGRIWEIGH */}<section className="ag" id="agriweigh" aria-label="AgriWeigh case study">
        <div className="ag-hero">
          <div className="ag-arcs" aria-hidden="true">
          </div>
          <div className="wrap" style={{ position: 'relative' }}>
            <div className="ag-top" data-rv>
              <span className="brandk">ATHIRAVAN SCALE</span>
              <span className="chipg">CLIENT PROJECT</span>
            </div>
            <h2 className="agh1 split">AgriWeigh</h2>
            <p className="agsub" data-rv style={{ '--dl': '200ms' }}>A custom weighing app we built for a grain trading client: live scale readings, trader records and reports, all on one phone.</p>
            <div className="ag-stage" id="agStage">
              <div className="phone side l" aria-label="Log Weighing screen — try it">
                <div className="scr" id="scrLog">
                </div>
              </div>
              <div className="phone mid" aria-label="AgriWeigh home screen">
                <div className="scr" id="scrHome">
                </div>
              </div>
              <div className="phone side r" aria-label="Reports screen">
                <div className="scr" id="scrRep">
                </div>
              </div>
              <div className="float w" aria-hidden="true">
                <span className="bi">
                  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 7l10 10-5 5V2l5 5L7 17" />
                  </svg>
                </span>
                <span>
                  <small>Live from the scale</small>
                  <b>
                    <span className="liveV">0.425</span>{" kg · "}<span className="liveS">stable</span>
                  </b>
                </span>
              </div>
              <div className="float g" aria-hidden="true">
                <small>Auto net weight</small>
                <b>Load − Empty</b>
              </div>{" "}<span className="hint">
                <i>
            </i>Try it — capture a weighing on the Log Weighing phone</span>{" "}</div>
          </div>
        </div>
        <div className="ag-light">
          <div className="wrap">
            <div className="feats">
              <div className="feat" data-rv>
                <span className="fi">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <rect x="3" y="6" width="18" height="13" rx="2" />
                    <path d="M7 6V4h10v2M7 12h3M14 12h3" />
                  </svg>
                </span>
                <b>Bluetooth, USB &amp; serial scales</b>
              </div>
              <div className="feat" data-rv style={{ '--dl': '80ms' }}>
                <span className="fi">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="9" cy="8" r="4" />
                    <path d="M2 21a7 7 0 0 1 14 0M19 8v6M16 11h6" />
                  </svg>
                </span>
                <b>Trader &amp; grain-wise records</b>
              </div>
              <div className="feat" data-rv style={{ '--dl': '160ms' }}>
                <span className="fi">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M14 3H6a1 1 0 0 0-1 1v16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1V8z" />
                    <path d="M14 3v5h5M9 17v-3M12 17v-6M15 17v-2" />
                  </svg>
                </span>
                <b>Day, week &amp; month PDF reports</b>
              </div>
              <div className="feat" data-rv style={{ '--dl': '240ms' }}>
                <span className="fi">
                  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M7 18a5 5 0 1 1 .6-9.96A6 6 0 0 1 19 10a4 4 0 0 1-1 7.9M12 13v8M9 16l3-3 3 3" />
                  </svg>
                </span>
                <b>Google Drive backup</b>
              </div>
            </div>
          </div>
        </div>
        <div className="ag-steps">
          <div className="ag-arcs" aria-hidden="true" style={{ top: '-50%', right: '-20%' }}>
          </div>
          <div className="wrap">
            <div className="ag-top" data-rv>
              <span className="brandk">ATHIRAVAN SCALE</span>
              <span className="chipg">CLIENT PROJECT</span>
            </div>
            <h2 className="ttl split">Scale to report in 3 steps.</h2>
            <p className="sub" data-rv>How AgriWeigh works at our client’s weighing counter.</p>
            <div className="stepwrap">
              <div className="steps" role="tablist" aria-label="Steps">{" "}<button className="step on" role="tab" aria-selected="true" data-s="0">
                  <span className="n">1</span>
                  <b>Connect</b>
                  <p>Pair the weighing indicator over Bluetooth, USB or serial.</p>
                </button>{" "}<button className="step" role="tab" aria-selected="false" data-s="1">
                  <span className="n">2</span>
                  <b>Capture</b>
                  <p>Pick trader and grain, tap to capture load and empty. Net is automatic.</p>
                </button>{" "}<button className="step" role="tab" aria-selected="false" data-s="2">
                  <span className="n">3</span>
                  <b>Report</b>
                  <p>Day, week and month totals, shared as PDF in one tap.</p>
              </button>{" "}</div>
              <div className="phone stepph" aria-hidden="true">
                <div className="stepglow">
                </div>
                <div className="scrs">
                  <div className="scr on" id="stS">
                  </div>
                  <div className="scr" id="stL">
                  </div>
                  <div className="scr" id="stR">
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ag-ba">
          <div className="wrap">
            <div className="ag-top" data-rv>
              <span className="brandk" style={{ color: 'var(--ag)' }}>ATHIRAVAN SCALE</span>
              <span className="chipg">CLIENT PROJECT</span>
            </div>
            <h2 className="ttl split">From notebook to one tap.</h2>
            <p className="sub" data-rv>How AgriWeigh changed the way our client records every grain weighing.</p>
            <div className="ba">
              <div className="bcard b" data-rv>{" "}<span className="tagx">BEFORE</span>{" "}<ul className="blist">
                  <li data-io>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                      <path d="M5 5l14 14" />
                      <path d="M19 5L5 19" />
                    </svg>
                    <span>Weights read off the display and written in a notebook</span>
                  </li>
                  <li data-io>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                      <path d="M5 5l14 14" />
                      <path d="M19 5L5 19" />
                    </svg>
                    <span>Net weight worked out on a calculator</span>
                  </li>
                  <li data-io>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                      <path d="M5 5l14 14" />
                      <path d="M19 5L5 19" />
                    </svg>
                    <span>Totals added up by hand at the end of the day</span>
                  </li>
                  <li data-io>
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round">
                      <path d="M5 5l14 14" />
                      <path d="M19 5L5 19" />
                    </svg>
                    <span>Records lost if the book goes missing</span>
                  </li>
                </ul>
              </div>
              <div className="bcard a" data-rv style={{ '--dl': '120ms' }}>{" "}<span className="tagx">AFTER</span>{" "}<p className="lead2">Scale connects to the phone. Capture load and empty, net is calculated, report is ready.</p>
                <div className="phwrap">
                  <div className="phone" aria-hidden="true">
                    <div className="scr" id="baLog">
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="ag-cat">
          <div className="wrap">{" "}<span className="eyebrow" style={{ color: 'var(--gold)' }}>Catalogue · AgriWeigh</span>{" "}<h2 className="split">The case study, as posters.</h2>
            <p className="lead" data-rv style={{ color: '#C9C1AA', marginTop: '16px' }}>Tap to view full size or download to share with your team.</p>
            <div className="posters">{" "}<button className="poster" data-i="0" data-rv data-label="View">
                <img src={posterAgriweighOverview} alt="AgriWeigh poster: a custom weighing app built for a grain trading client" loading="lazy" />
                <span>Overview</span>
              </button>{" "}<button className="poster" data-i="1" data-rv style={{ '--dl': '100ms' }} data-label="View">
                <img src={posterAgriweigh3Steps} alt="AgriWeigh poster: scale to report in 3 steps — connect, capture, report" loading="lazy" />
                <span>Scale to report in 3 steps</span>
              </button>{" "}<button className="poster" data-i="2" data-rv style={{ '--dl': '200ms' }} data-label="View">
                <img src={posterAgriweighBeforeAfter} alt="AgriWeigh poster: from notebook to one tap, before and after" loading="lazy" />
                <span>Before &amp; after</span>
            </button>{" "}</div>
          </div>
        </div>
      </section>
    </>
  );
}
