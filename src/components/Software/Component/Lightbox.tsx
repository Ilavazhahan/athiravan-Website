
/* ===== LIGHTBOX SECTION  (from html/08-lightbox.html) ===== */
export default function Lightbox() {
  return (
    <>
      <div className="lb" id="lb" role="dialog" aria-modal="true" aria-label="Poster viewer">{" "}<button className="x" id="lbX" aria-label="Close">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M6 6l12 12M18 6L6 18" />
          </svg>
        </button>{" "}<button className="nv p" id="lbP" aria-label="Previous poster">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M15 6l-6 6 6 6" />
          </svg>
        </button>{" "}<img id="lbImg" alt="" />{" "}<button className="nv n" id="lbN" aria-label="Next poster">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round">
            <path d="M9 6l6 6-6 6" />
          </svg>
        </button>{" "}<a className="btn b-gold dl" id="lbD" download>Download poster</a>{" "}</div>
    </>
  );
}
