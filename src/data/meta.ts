import type { PageKey } from './vals';

/** <title> for each page. Pages carry no meta descriptions yet; add them here. */
export const TITLES: Record<PageKey, string> = {
  home: 'JBG Commercial Plumbing | College Station Plumber',
  about: 'About Us',
  locations: 'Service Areas',
  projects: 'Recent Projects',
  quote: 'Request a Quote',
  reviews: 'Reviews',
  services: 'Our Services',
  grease: 'Grease Trap Cleaning',
  expansion: 'Expansion Tank Installation',
  backflow: 'Backflow Testing',
  boilers: 'Commercial Boilers',
  gasline: 'Gas Line Installation',
  sump: 'Sump Pump Repair',
  heaters: 'Water Heaters',
  sewer: 'Sewer, Drain & Septic',
  leak: 'Leak Detection & Pipe Repair',
  pressure: 'Water Pressure & Filtration',
  toilets: 'Toilets & Faucets',
  contact: 'Contact Us',
  terms: 'Terms of Service',
  privacy: 'Privacy Policy',
  thanks: 'Thank You',
  booked: 'Booking Confirmed',
  blog: 'Plumbing Tips & News',
  dispatch: 'Request Emergency Dispatch',
  dispatchSent: 'Request Received',
  plumberBryan: 'Plumber in Bryan, TX | 24/7 Emergency Plumbing | JBG Plumbing',
  plumberCollegeStation: 'Plumber in College Station, TX | 24/7 Emergency Plumbing | JBG Plumbing',
};

/** Meta descriptions for pages that carry one. */
export const DESCRIPTIONS: Partial<Record<PageKey, string>> = {
  plumberBryan: 'Need a plumber in Bryan, TX? JBG Plumbing serves homes and businesses across Bryan and Brazos County with water heaters, leaks, drains, sewer lines and 24/7 emergency service.',
  plumberCollegeStation: 'Need a plumber in College Station, TX? JBG Plumbing is based here and handles water heaters, slab leaks, drains, sewer lines, commercial work and 24/7 emergencies.',
};

export const pageTitle = (p: PageKey) => (p === 'home' || p === 'plumberBryan' || p === 'plumberCollegeStation' ? TITLES[p] : `${TITLES[p]} | JBG Commercial Plumbing`);
