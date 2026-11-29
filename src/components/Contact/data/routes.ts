/**
 * Links to the other pages of the site. They are plain .html files today;
 * swap them for react-router paths when those pages are converted.
 */
const HOME = 'athiravan-scale-website.html';

export const ROUTES = {
  home: HOME,
  gallery: 'gallery.html',
  software: 'software.html',
  products: `${HOME}#range`,
  finder: `${HOME}#finder`,
  softwareSection: `${HOME}#software`,
} as const;

export const CONTACT = {
  email: 'athira.scale@gmail.com',
  phone1: { label: '98421 60989', href: 'tel:+919842160989' },
  phone2: { label: '63744 20103', href: 'tel:+916374420103' },
} as const;
