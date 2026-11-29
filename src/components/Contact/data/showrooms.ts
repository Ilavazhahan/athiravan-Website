export interface Showroom {
  no: string;
  city: string;
  tamil: string;
  tag?: string;
  /** Placeholder until real addresses are available. */
  details: string;
  mapsUrl: string;
  image: string;
  /** Stagger delay for the reveal, in ms. */
  delay?: number;
}

const PLACEHOLDER = '[Street address, PIN] · [PHONE] · [HOURS]';

export const SHOWROOMS: Showroom[] = [
  {
    no: '01',
    city: 'Madurai',
    tamil: 'மதுரை · Head office, factory & showroom',
    tag: 'HEAD OFFICE',
    details: PLACEHOLDER,
    mapsUrl: 'https://www.google.com/maps/search/Athiravan+Scale+Madurai',
    image: '/assets/img/scale-pan.webp',
  },
  {
    no: '02',
    city: 'Tuticorin',
    tamil: 'தூத்துக்குடி · Showroom & service',
    details: PLACEHOLDER,
    mapsUrl: 'https://www.google.com/maps/search/Athiravan+Scale+Thoothukudi',
    image: '/assets/img/showroom-tuticorin.webp',
    delay: 100,
  },
  {
    no: '03',
    city: 'Tirunelveli',
    tamil: 'திருநெல்வேலி · Showroom & service',
    details: PLACEHOLDER,
    mapsUrl: 'https://www.google.com/maps/search/Athiravan+Scale+Tirunelveli',
    image: '/assets/img/showroom-tirunelveli.webp',
    delay: 200,
  },
];
