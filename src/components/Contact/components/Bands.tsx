import { Fragment } from 'react';
import { Star } from './Icons';

const BAND_B = ['Write to us', 'Call the showroom', 'Drop by in Madurai', 'Tuticorin', 'Tirunelveli', 'We build what we sell'];
const BAND_A = ['New scales', 'Service & calibration', 'Billing software', 'Weighbridges', 'Full catalogue', 'Dealer enquiries'];

/** Each list is rendered twice so the CSS marquee (translateX -50%) loops seamlessly. */
function Track({ items }: { items: string[] }) {
  return (
    <div className="track">
      {[...items, ...items].map((text, i) => (
        <Fragment key={i}>
          <span>{text}</span>
          <Star />
        </Fragment>
      ))}
    </div>
  );
}

/* ===== BANDS: two crossing marquees ===== */
export function Bands() {
  return (
    <div className="bands" aria-hidden="true">
      <div className="band b">
        <Track items={BAND_B} />
      </div>
      <div className="band a">
        <Track items={BAND_A} />
      </div>
    </div>
  );
}
