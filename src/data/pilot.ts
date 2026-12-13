// Conversion-layout pilot (Dec 13, 2026; Llewellyn audit pattern, original JBG copy).
// Three service pages only: water heaters, sewer/drain/septic, leak detection.
// Reviews are pulled by name from src/data/reviews-raw.js (real Google reviews already on the site).
import type { PageKey } from './vals';
import { REVIEWS } from './reviews';

export type PilotKey = 'heaters' | 'sewer' | 'leak';
export interface PilotStep { title: string; text: string }
export interface PilotFaq { q: string; a: string }
export interface PilotPage {
  hero: { img640: string; imgLarge: string; largeW: number; w: number; h: number; alt: string; lead: string; points: string[] };
  formTitle: string;
  stepsTitle: string;
  steps: PilotStep[];
  reviewsTitle: string;
  reviewNames: string[];
  ctas: { title: string; text: string }[];
  faqTitle: string;
  faq: PilotFaq[];
}

export const PILOT: Record<PilotKey, PilotPage> = {
  heaters: {
    hero: {
      img640: '/uploads/opt/pilot-heaters-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-heaters-hero-828.webp',
      largeW: 828, w: 828, h: 461,
      alt: 'Two JBG Plumbing technicians piping in a row of wall-mounted tankless water heaters',
      lead: 'No hot water, a leaking tank or a heater that just quit? JBG repairs and replaces tank and tankless water heaters across Bryan and College Station, day or night.',
      points: ['Tank and tankless, gas and electric', '3 years of labor warranty on new installs', 'Licensed in Texas and Louisiana'],
    },
    formTitle: 'Get a water heater quote',
    stepsTitle: 'How a water heater visit works',
    steps: [
      { title: 'Tell us what is going on', text: 'Call, book online or send the quick form. Let us know if it is a tank or tankless unit and what you are seeing: no hot water, a leak, odd noises or rusty water.' },
      { title: 'We find the cause', text: 'A licensed plumber checks the burner or elements, the venting, the valves and the tank itself, then tells you plainly whether a repair makes sense or a replacement will save you money.' },
      { title: 'Hot water, done right', text: 'We make the repair or install the new heater to code, test everything and walk you through care and maintenance before we leave.' },
    ],
    reviewsTitle: 'What neighbors say about our water heater work',
    reviewNames: ['Kelly McNeely', 'Michael Werner', 'Rose Emshoff'],
    ctas: [
      { title: 'Cold shower this morning?', text: 'We are on call 24/7 for water heater trouble in Bryan / College Station.' },
      { title: 'Thinking about going tankless?', text: 'Ask us to size a tankless unit for your home and price the switch.' },
      { title: 'Ready for reliable hot water?', text: 'Call now, book a time that works for you, or send a quick quote request.' },
    ],
    faqTitle: 'Water heater questions we hear a lot',
    faq: [
      { q: 'How long does a water heater usually last?', a: 'A gas tank water heater typically lasts 8 to 12 years. Electric units can last a little longer, but sediment builds up around the heating elements and makes them work harder over time. If yours is in that age range and acting up, a replacement is often the better value.' },
      { q: 'Should I repair my water heater or replace it?', a: 'If the unit is fairly young and the problem is a part such as a thermostat, element, valve or pilot assembly, a repair usually makes sense. A leaking tank cannot be repaired, and an older heater that needs a major part is usually worth replacing. We give you both options and a straight recommendation.' },
      { q: 'What warranty comes with a new water heater from JBG?', a: 'New water heaters carry a 6-year parts warranty and 1 year of labor from the manufacturer. When JBG installs it, we add 2 more years of labor coverage, for a total of 3 years.' },
      { q: 'How long does it take to install a tankless water heater?', a: 'An experienced plumber can usually remove the old heater and have a new tankless unit running in about 2 to 3 hours, as long as there are no surprises with the gas line, venting or power supply.' },
      { q: 'Do you handle water heater emergencies after hours?', a: 'Yes. JBG answers 24/7. If your water heater is leaking, shut off the cold water supply to the heater and turn off its gas or breaker, then call (979) 777-4420.' },
    ],
  },
  sewer: {
    hero: {
      img640: '/uploads/opt/pilot-sewer-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-sewer-hero-765.webp',
      largeW: 765, w: 765, h: 430,
      alt: 'JBG Plumbing technician in a safety vest beside an excavated trench with a new PVC sewer line',
      lead: 'Backed-up drains, slow toilets or a septic tank that needs pumping? JBG clears, inspects and repairs sewer lines and services septic systems around Bryan and College Station.',
      points: ['Video camera inspection to find the real cause', 'Sewer line repair and replacement', 'Septic tank pumping and cleaning'],
    },
    formTitle: 'Get a sewer or drain quote',
    stepsTitle: 'How a sewer or drain call works',
    steps: [
      { title: 'Reach out any time', text: 'Call 24/7, book online or send the quick form. Tell us which drains are slow or backing up and whether you are on city sewer or a septic system.' },
      { title: 'We see the problem', text: 'We clear the line and, when it makes sense, run a camera through it so you can see the roots, breaks or buildup for yourself. No guessing, no partial fixes.' },
      { title: 'We fix the cause', text: 'You get clear options for cleaning, repairing or replacing the line, or for pumping the septic tank. We do the work, test the flow and clean up before we go.' },
    ],
    reviewsTitle: 'What customers say about our sewer and septic work',
    reviewNames: ['Jill Madden', 'Jason Traeger', 'Megan Rooney'],
    ctas: [
      { title: 'Sewage backing up right now?', text: 'Stop running water in the house and call us. We answer 24/7.' },
      { title: 'Not sure what is wrong with the line?', text: 'A camera inspection shows exactly what is going on before you spend money on repairs.' },
      { title: 'Ready to get your drains flowing?', text: 'Call now, book a visit online, or send us a quick quote request.' },
    ],
    faqTitle: 'Sewer, drain and septic questions',
    faq: [
      { q: 'What are the signs of a sewer line problem?', a: 'Several drains backing up at once, toilets that will not flush, gurgling sounds, sewage odors in the yard or house, and soggy patches over the line are the most common warning signs. Any of these is worth a call before it turns into a backup inside.' },
      { q: 'Why do tree roots get into sewer lines?', a: 'Sewer pipes and tree roots share the same soil, and small roots go looking for water. Over time they work into joints and cracks, especially in older clay, cast iron or Orangeburg pipe, and catch everything that flows past.' },
      { q: 'What is a sewer camera inspection?', a: 'We feed a high resolution camera through the line to find clogs, root intrusion, breaks and bellied sections. In most cases you can watch the video with us, so you see the same problem we see before any repair is decided.' },
      { q: 'Do you pump and clean septic tanks?', a: 'Yes. JBG pumps out the solids that build up in your septic tank and checks the system while we are there. Regular cleaning helps prevent clogs, backups and costly repairs down the road.' },
      { q: 'Can you come out at night or on a weekend for a backup?', a: 'Yes. We are available 24/7 for sewer backups in Bryan, College Station and the surrounding Brazos Valley. Call (979) 777-4420 and we will get someone headed your way.' },
    ],
  },
  leak: {
    hero: {
      img640: '/uploads/opt/pilot-leak-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-leak-hero-1200.webp',
      largeW: 1200, w: 1200, h: 675,
      alt: 'JBG Plumbing crew breaking out a concrete floor to reach and repair a slab leak',
      lead: 'A water bill that jumped, a warm spot on the floor or water where it should not be? JBG tracks down leaks and repairs pipes, waterlines and slab leaks across Bryan and College Station.',
      points: ['Leak detection with professional equipment', 'Slab leak, waterline and pipe repair', 'Licensed, experienced and insured'],
    },
    formTitle: 'Get a leak repair quote',
    stepsTitle: 'How a leak repair visit works',
    steps: [
      { title: 'Tell us the symptoms', text: 'Call, book online or send the quick form. A high water bill, running water sounds, damp flooring or a wet spot in the yard all help us narrow it down.' },
      { title: 'We pinpoint the leak', text: 'We check the most likely failure points first, then use our leak detection equipment to locate the source, including leaks under your slab, so we open up only what we need to.' },
      { title: 'We repair it for good', text: 'Depending on the leak, we repair the joint or pipe, reroute or replace the line, and test for pressure and flow. You get a clear explanation of what failed and why.' },
    ],
    reviewsTitle: 'What customers say about our leak repairs',
    reviewNames: ['Pete Aldrich', 'Sid Walker', 'Matthew Moak'],
    ctas: [
      { title: 'Water where it should not be?', text: 'Shut off the main and call us. We answer 24/7.' },
      { title: 'Worried about a slab leak?', text: 'We can locate it under the foundation and lay out your repair options.' },
      { title: 'Ready to stop the leak?', text: 'Call now, book a time online, or send us a quick quote request.' },
    ],
    faqTitle: 'Leak detection and pipe repair questions',
    faq: [
      { q: 'How can I tell if I have a hidden water leak?', a: 'Read your water meter, then turn off every faucet and appliance and avoid flushing for a few hours. Read it again. If the number changed, water is escaping somewhere and it is time to call a plumber.' },
      { q: 'What are the signs of a slab leak?', a: 'Running water sounds when nothing is on, warm or damp spots on the floor, mildew or odor in carpet, new cracks in floors or walls, and a water bill that is higher than usual can all point to a leak under the slab.' },
      { q: 'How do you repair a slab leak?', a: 'It depends on the pipe and where the leak is. Common options are opening the slab to repair the pipe directly, rerouting or repiping the line, or coating the pipe from the inside. We explain which fits your home and why.' },
      { q: 'Will homeowners insurance cover a slab leak?', a: 'Sometimes. Policies differ, and some cover damage caused by a plumbing failure while others do not. Call your insurance company early, and we will explain exactly what we found and repaired.' },
      { q: 'Do you handle burst pipes and emergency leaks?', a: 'Yes. JBG is available 24/7. If a pipe bursts, shut off the main water valve, turn off the water heater, and call (979) 777-4420.' },
    ],
  },
};

export const isPilot = (page: PageKey): page is PilotKey => page === 'heaters' || page === 'sewer' || page === 'leak';

/** Real reviews by name; fails the build if a name is missing so nothing is ever invented. */
export function pilotReviews(key: PilotKey) {
  return PILOT[key].reviewNames.map((n) => {
    const r = REVIEWS.find((x) => x.name === n);
    if (!r) throw new Error('Pilot review not found in reviews-raw.js: ' + n);
    return r;
  });
}

export function pilotFaqSchema(key: PilotKey, url: string) {
  return {
    '@type': 'FAQPage',
    '@id': url + '#faq',
    url,
    mainEntity: PILOT[key].faq.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
  };
}
