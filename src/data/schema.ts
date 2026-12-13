// Sitewide structured data (audit W5). Real business facts only: NAP matches footer, /contact-us/ and llms.txt.
import type { PageKey } from './vals';
import { isPilot, pilotFaqSchema } from './pilot';

const SITE = 'https://bcsplumber.com/';
export const BUSINESS_ID = SITE + '#business';

export const BUSINESS = {
  '@type': 'Plumber',
  '@id': BUSINESS_ID,
  name: 'JBG Plumbing',
  url: SITE,
  telephone: '+1-979-777-4420',
  image: SITE + 'uploads/wp/Team-banner50-1-1500x630.jpg',
  logo: SITE + 'uploads/JBG-logo1.jpg',
  address: {
    '@type': 'PostalAddress',
    streetAddress: '580 Graham Rd Ste D',
    addressLocality: 'College Station',
    addressRegion: 'TX',
    postalCode: '77845',
    addressCountry: 'US',
  },
  openingHoursSpecification: {
    '@type': 'OpeningHoursSpecification',
    dayOfWeek: ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'],
    opens: '00:00',
    closes: '23:59',
  },
  areaServed: [
    { '@type': 'City', name: 'College Station, TX' },
    { '@type': 'City', name: 'Bryan, TX' },
    { '@type': 'AdministrativeArea', name: 'Brazos County, TX' },
    { '@type': 'AdministrativeArea', name: 'Milam County, TX' },
    { '@type': 'AdministrativeArea', name: 'Robertson County, TX' },
    { '@type': 'AdministrativeArea', name: 'Grimes County, TX' },
  ],
  sameAs: ['https://www.facebook.com/JBGPlumbingServices', 'https://www.google.com/maps?cid=14838878191929429427'],
};

/** Service name per service page; drives the per-page Service node. */
const SERVICES: Partial<Record<PageKey, string>> = {
  heaters: 'Water heater repair and replacement',
  sewer: 'Sewer, drain and septic services',
  leak: 'Leak detection and pipe repair',
  pressure: 'Water pressure and filtration',
  toilets: 'Toilet, faucet and sink repair',
  grease: 'Grease trap cleaning',
  expansion: 'Expansion tank installation',
  backflow: 'Backflow testing',
  boilers: 'Boiler installation',
  gasline: 'Gas line installation',
  sump: 'Sump pump repair',
};

export function pageSchema(page: PageKey, url: string): string {
  const graph: object[] = [BUSINESS];
  const name = SERVICES[page];
  if (name) {
    graph.push({
      '@type': 'Service',
      name,
      serviceType: name,
      url,
      provider: { '@id': BUSINESS_ID },
      areaServed: BUSINESS.areaServed,
    });
  }
  if (isPilot(page)) graph.push(pilotFaqSchema(page, url));
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': graph }).replace(/</g, '\\u003c');
}
