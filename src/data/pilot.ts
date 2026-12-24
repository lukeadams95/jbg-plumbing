// Conversion-layout pilot (Dec 13, 2026; Llewellyn audit pattern, original JBG copy).
// Pilot (Dec 13): water heaters, sewer/drain/septic, leak detection. Rolled out to the other 8 service pages Dec 14, 2026 (Luke via Manager).
// Reviews are pulled by name from src/data/reviews-raw.js (real Google reviews already on the site).
import type { PageKey } from './vals';
import { REVIEWS } from './reviews';

export type PilotKey = 'heaters' | 'sewer' | 'leak' | 'backflow' | 'boilers' | 'expansion' | 'gasline' | 'grease' | 'pressure' | 'sump' | 'toilets';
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

  backflow: {
    hero: {
      img640: '/uploads/opt/pilot-backflow-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-backflow-hero-1200.webp',
      largeW: 1200, w: 1200, h: 675,
      alt: 'Backflow prevention assembly with new copper supply piping mounted on a wall',
      lead: 'Water that will not drain, water flowing the wrong way, or a backflow device to install or test? JBG handles backflow prevention for homes and businesses in Bryan and College Station.',
      points: ['Backflow installation and testing', 'Homes and commercial properties', 'Open 24/7 for plumbing emergencies'],
    },
    formTitle: 'Get a backflow testing quote',
    stepsTitle: 'How a backflow visit works',
    steps: [
      { title: 'Tell us what you need', text: 'Reach us by phone, online booking or the quote form. Let us know if you need a new backflow device, a test on an existing one, or if water is draining poorly or running backward.' },
      { title: 'We check the system', text: 'A licensed plumber looks at the device, the valves and the water pressure on both sides, since back pressure and back siphonage are the two ways backflow happens.' },
      { title: 'We protect your water', text: 'We repair, replace or install the right backflow prevention for your property, confirm it is working, and explain what we did and why.' },
    ],
    reviewsTitle: 'What property owners say about JBG',
    reviewNames: ['Mary Johnson', 'Falon Dearing', 'Kit King'],
    ctas: [
      { title: 'Water flowing the wrong way?', text: 'Backflow can pull contaminated water into your drinking water. We pick up 24/7.' },
      { title: 'Need a backflow device installed?', text: 'We recommend the right setup for your home or commercial space.' },
      { title: 'Ready to protect your water supply?', text: 'Call us, pick a time online, or request a quote and we will follow up.' },
    ],
    faqTitle: 'Backflow questions we get asked',
    faq: [
      { q: 'What is backflow?', a: 'Backflow is water moving the opposite way it should through your plumbing. It can pull dirty or contaminated water back into the clean supply, which makes it a health risk and not just an inconvenience.' },
      { q: 'What causes backflow?', a: 'There are two causes. Back pressure happens when the pressure in your system rises above the pressure in the supply. Back siphonage happens when the supply pressure drops below the pressure in your system.' },
      { q: 'How do I know if I have a backflow problem?', a: 'Watch for water that will not drain or seems to flow backward, bad odors, and sudden changes in water pressure at your fixtures and appliances. Any of these is a reason to call before it gets worse.' },
      { q: 'Do you work on commercial backflow devices?', a: 'Yes. JBG installs and tests backflow prevention for homes and commercial properties, and we recommend the approach that fits the requirements of your building.' },
      { q: 'Can you come out for a backflow emergency?', a: 'Yes. JBG answers 24/7. If you think contaminated water is getting into your lines, stop using it for drinking or cooking and call (979) 777-4420.' },
    ],
  },
  boilers: {
    hero: {
      img640: '/uploads/opt/pilot-boilers-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-boilers-hero-1200.webp',
      largeW: 1200, w: 1200, h: 675,
      alt: 'New supply piping roughed in along the framed walls of a commercial build-out',
      lead: 'Commercial boiler down, due for service, or part of a new build? JBG installs, services and repairs commercial boilers across Bryan, College Station and the Brazos Valley.',
      points: ['Replacements, new installs and retrofits', 'Our own licensed team, no outside subcontractors', 'Family-owned in the Brazos Valley for 35+ years'],
    },
    formTitle: 'Get a commercial boiler quote',
    stepsTitle: 'How a commercial boiler project works',
    steps: [
      { title: 'We learn the scope', text: 'Call us or send the quote form with a few details about your building, your current heating system and what you need the boiler to do for your business.' },
      { title: 'We evaluate and plan', text: 'Our team checks your existing system and infrastructure, finds where it falls short, and gives you a detailed recommendation that fits your budget and future demand.' },
      { title: 'We install and test', text: 'The same JBG crew handles the job from start to finish, then tests the system so it runs efficiently for years to come.' },
    ],
    reviewsTitle: 'What customers say about working with JBG',
    reviewNames: ['Bryan Frugé', 'Cody Jones', 'P.Miller'],
    ctas: [
      { title: 'Boiler down and business on hold?', text: 'Every hour you are closed costs money. Our phones are answered day and night.' },
      { title: 'Planning a replacement or retrofit?', text: 'We will evaluate your current system and lay out your options.' },
      { title: 'Ready to talk about your boiler?', text: 'Call our team, book a visit online, or send the form and we will scope your project.' },
    ],
    faqTitle: 'Commercial boiler questions',
    faq: [
      { q: 'What commercial boiler work does JBG do?', a: 'We handle commercial boiler replacement, new boiler system installation where there was no heating system before, and boiler retrofits where you change the type of heating system you use. We also service, maintain and repair existing boilers.' },
      { q: 'Should I repair my boiler or replace it?', a: 'We start with a diagnostic check of the existing boiler. Based on what we find, we recommend either a set of repairs or a new boiler, whichever keeps your operation reliable for the money.' },
      { q: 'Do you use subcontractors on boiler installs?', a: 'No. Our licensed contractors and technicians complete every part of the installation, so you work with the same team from the first visit to the final test.' },
      { q: 'How do you plan a boiler around my budget?', a: 'We ask about your budget up front and design a system that works now and leaves room for expected growth in demand, so you are not paying to replace it again too soon.' },
      { q: 'Do you work outside College Station?', a: 'Yes. JBG is based in College Station and serves the Brazos Valley, and our commercial work reaches major Texas cities including Houston, Austin, Dallas and San Antonio.' },
    ],
  },
  expansion: {
    hero: {
      img640: '/uploads/opt/pilot-expansion-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-expansion-hero-720.webp',
      largeW: 720, w: 720, h: 405,
      alt: 'Gas water heaters with a blue thermal expansion tank and new valves piped in above them',
      lead: 'Dripping relief valve, rusty fittings, or a new water heater going in? JBG installs and repairs expansion tanks so your water heater and plumbing stay at a steady, safe pressure.',
      points: ['Installed with new or existing water heaters', 'Valve, leak and condensation fixes', 'Available 24/7 for leaks'],
    },
    formTitle: 'Get an expansion tank quote',
    stepsTitle: 'How an expansion tank visit works',
    steps: [
      { title: 'Tell us what you notice', text: 'Phone us, book online or use the quick form. Dripping from the pressure relief valve, rust on the fittings or sweating on the tank are all worth mentioning.' },
      { title: 'We inspect the tank and valves', text: 'We check the tank, the valves and the lines tied into your <a href="/services/water-heaters/">water heater</a> to see whether the tank is waterlogged, a valve is failing or the setup needs to change.' },
      { title: 'We repair or install', text: 'We fix the problem or install a new expansion tank matched to your water heater, then check the system pressure before we leave.' },
    ],
    reviewsTitle: 'What customers say about our water heater and tank work',
    reviewNames: ['Coran Watanabe', 'Sherry Geunes', 'April Villaseñor'],
    ctas: [
      { title: 'Relief valve dripping?', text: 'A small drip can be an early warning sign. Call us any hour.' },
      { title: 'Getting a new water heater?', text: 'Ask us about adding an expansion tank while we are there.' },
      { title: 'Ready to take the strain off your plumbing?', text: 'Call now, grab an appointment online, or ask for a quote in the form above.' },
    ],
    faqTitle: 'Expansion tank questions',
    faq: [
      { q: 'What does an expansion tank do?', a: 'When water heats up, it expands. An expansion tank absorbs that extra volume so the pressure in your water system stays balanced. Think of it as a shock absorber for your water heater.' },
      { q: 'Is an expansion tank worth adding?', a: 'It is a relatively inexpensive way to take some of the burden off your valves and water heater. We look at your setup and tell you plainly whether your home needs one.' },
      { q: 'What are the signs an expansion tank is failing?', a: 'Water dripping from the pressure relief valve, rust or leaks on the valves and tubes, and condensation building up on the outside of the tank are the most common signs.' },
      { q: 'Can a failing expansion tank cause damage?', a: 'Yes. A tank that takes on excess water with no way out can lead to water and electrical damage, and condensation can rust the tank. A quick inspection costs far less than the repairs that follow.' },
      { q: 'How often should I check my expansion tank?', a: 'Take a look whenever you are near your water heater. Check for drips at the relief valve, rust on the fittings and moisture on the tank. If you spot any of these, call (979) 777-4420.' },
    ],
  },
  gasline: {
    hero: {
      img640: '/uploads/opt/pilot-gasline-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-gasline-hero-960.webp',
      largeW: 960, w: 960, h: 540,
      alt: 'JBG Plumbing truck and equipment trailer parked at a commercial job site',
      lead: 'Building out a restaurant, adding gas appliances, or dealing with a gas line problem? JBG installs and repairs gas lines for businesses across Bryan, College Station and the Brazos Valley.',
      points: ['Lines sized for your full appliance load', 'New construction, upgrades and repairs', 'Licensed in Texas and Louisiana'],
    },
    formTitle: 'Get a gas line quote',
    stepsTitle: 'How a gas line project works',
    steps: [
      { title: 'Share your appliance list', text: 'Give us a call or use the form to tell us every appliance that will run on the system and whether this is new construction, an upgrade or a repair.' },
      { title: 'We size and plan the system', text: 'We work out the connected gas load, the pressure required at the meter and the allowable pressure drop, so every appliance gets the gas it needs at full load.' },
      { title: 'We install and test', text: 'Our licensed team runs or repairs the line, checks it for safety and confirms your appliances operate the way they should.' },
    ],
    reviewsTitle: 'What customers say about our gas line work',
    reviewNames: ['Richard Scoresby', 'J. Kenneth Grace', 'Kathy Beladi'],
    ctas: [
      { title: 'Smell gas?', text: 'Get everyone outside first, call your gas company, then call us. We answer 24/7.' },
      { title: 'Adding new gas appliances?', text: 'We check that your line can carry the full load before anything is hooked up.' },
      { title: 'Ready to start your gas line project?', text: 'Call, book online, or send your appliance list through the quote form.' },
    ],
    faqTitle: 'Gas line questions',
    faq: [
      { q: 'What do you need from me to plan a gas line?', a: 'We need the connected gas load, meaning every appliance that will use gas and how much it draws, plus the pressure required at the meter. An accurate appliance list is the key to a system that runs properly.' },
      { q: 'Why does gas pipe size matter?', a: 'Pipe size directly affects the inlet pressure available to your appliances. Sizing the line for the right allowable pressure drop delivers the proper amount of gas, in cubic feet per hour, so appliances run at full load and efficiently.' },
      { q: 'Do you handle new construction and repairs?', a: 'Yes. Whether you are building a new space with room to plan or need a repair on an existing line, no gas project is too big or too small for our team.' },
      { q: 'Can you keep a gas project within my budget?', a: 'We design the system around your budget and your expected growth, so it works now, keeps up with future demand and avoids costly rework later.' },
      { q: 'What should I do if I smell gas?', a: 'Get everyone out of the building, avoid flipping switches or using anything that could spark, and call your gas company from outside. Then call JBG at (979) 777-4420 for the repair.' },
    ],
  },
  grease: {
    hero: {
      img640: '/uploads/opt/pilot-grease-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-grease-hero-1200.webp',
      largeW: 1200, w: 1200, h: 675,
      alt: 'JBG Plumbing technician in an orange company shirt working on a drain under a counter',
      lead: 'Kitchen drains slowing down, or a grease trap that is overdue? JBG cleans grease traps and flushes grease trap lines for restaurants and food businesses in Bryan and College Station.',
      points: ['Grease trap and line cleaning', 'Inspection, maintenance and repair', 'New grease trap installs, permits included'],
    },
    formTitle: 'Get a grease trap quote',
    stepsTitle: 'How grease trap service works',
    steps: [
      { title: 'Tell us about your kitchen', text: 'Call, book online or fill out the form. Let us know when the trap was last cleaned and whether any drains are slowing down or backing up.' },
      { title: 'We clean and inspect', text: 'We clean the trap, flush the grease trap lines and inspect the rest of your plumbing to catch small problems before they shut your kitchen down.' },
      { title: 'We keep you on schedule', text: 'If a part is failing we repair it, and if the trap needs replacing we handle the new install and the permits. Then we help you plan regular cleanings.' },
    ],
    reviewsTitle: 'What restaurant owners and cooks say about JBG',
    reviewNames: ["Blake's Steaks", 'Autumn Esparza', 'Annette Jasperson'],
    ctas: [
      { title: 'Kitchen drains backing up?', text: 'A clogged trap can close your kitchen. Someone is on call around the clock.' },
      { title: 'Due for a cleaning?', text: 'Regular trap and line cleaning helps you avoid backups and fines.' },
      { title: 'Ready to keep your kitchen running?', text: 'Call us, book a cleaning online, or send a quick request for a quote.' },
    ],
    faqTitle: 'Grease trap questions',
    faq: [
      { q: 'What does a grease trap do?', a: 'A grease trap slows kitchen wastewater down so fat, oil and grease (FOG) can congeal. That keeps FOG out of your plumbing and out of the city sewer, where it causes blockages.' },
      { q: 'Does my restaurant need a grease trap?', a: 'Most restaurants and food businesses are required by local laws to have a grease trap in the commercial kitchen. If you are not sure what applies to you, we can take a look.' },
      { q: 'Why clean the grease trap lines too?', a: 'Grease builds up in the lines as well as the trap. Cleaning and flushing the lines keeps them flowing and prevents clogs that back up your kitchen.' },
      { q: 'What happens if a grease trap is not maintained?', a: 'Grease builds until it stops the flow, which can back up your kitchen and halt service. If too much FOG reaches the city system, your business can also be fined.' },
      { q: 'Do you install new grease traps?', a: 'Yes. When a new trap is needed we replace the old one along with its lines, or install one in a new commercial kitchen, and we obtain the necessary permits first.' },
    ],
  },
  pressure: {
    hero: {
      img640: '/uploads/opt/pilot-pressure-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-pressure-hero-1200.webp',
      largeW: 1200, w: 1200, h: 675,
      alt: 'JBG Plumbing technician in a hard hat and company shirt working on PVC and metal piping',
      lead: 'Weak showers, sputtering faucets, or water you would rather not drink? JBG finds the cause of low water pressure and installs water filtration, including reverse osmosis, around Bryan and College Station.',
      points: ['Low pressure diagnosis and repair', 'Reverse osmosis and water filter installs', 'Pressure regulator valves and gauges'],
    },
    formTitle: 'Get a water pressure or filter quote',
    stepsTitle: 'How a water pressure or filter visit works',
    steps: [
      { title: 'Tell us what is happening', text: 'Use the phone, online booking or the form to let us know if pressure is low everywhere or only at certain fixtures, or what you want from a filtration system.' },
      { title: 'We find the cause', text: 'We look for corrosion, leaks and mineral deposits in the lines and test your water pressure, so you know whether it is a quick adjustment or a bigger pipe problem.' },
      { title: 'We fix it or filter it', text: 'We make the repair or install the filtration system you choose, then check pressure and flow at the tap before we leave.' },
    ],
    reviewsTitle: 'What customers say about our pressure and filtration work',
    reviewNames: ['Stephen Schoellman', 'Mark B', 'Lee Flinchbaugh'],
    ctas: [
      { title: 'Tired of a weak shower?', text: 'Low pressure can point to a bigger problem in the lines. Call us anytime.' },
      { title: 'Done hauling jugs of water?', text: 'Ask us about reverse osmosis filtration at your kitchen sink.' },
      { title: 'Ready for better water at every tap?', text: 'Call, schedule online, or tell us about your water in the quote form.' },
    ],
    faqTitle: 'Water pressure and filtration questions',
    faq: [
      { q: 'What causes low water pressure?', a: 'The most common causes are corrosion inside older pre-PVC pipes, leaks in the line, and calcium and magnesium deposits that build up over the years. Sometimes it is a minor adjustment, and sometimes it points to pipe damage.' },
      { q: 'Is low water pressure a sign of a leak?', a: 'It can be. Even a small hole in a line lowers pressure, and corrosion tends to open small holes over time. If you suspect a leak, our leak detection service can track it down.' },
      { q: 'What is a reverse osmosis system?', a: 'Reverse osmosis (RO) pushes water through a fine membrane under pressure to filter it, giving you purified water right at the kitchen sink. It is a big step up from the basic charcoal filter on most refrigerator lines.' },
      { q: 'What does water filtration remove?', a: 'Filtration systems remove chlorine, bacteria, rust and dirt from your water. When you want water free of lead and microbial organisms, an RO system is an excellent choice.' },
      { q: 'Do you install pressure regulators?', a: 'Yes. We install pressure regulator valves and pressure gauges, and we test your water pressure first so you only get a regulator if your home actually needs one.' },
    ],
  },
  sump: {
    hero: {
      img640: '/uploads/opt/pilot-sump-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-sump-hero-1200.webp',
      largeW: 1200, w: 1200, h: 505,
      alt: 'JBG Plumbing service van and equipment trailer parked at a home',
      lead: 'Water in the basement or crawlspace, a pump that will not run, or no sump pump at all? JBG installs, maintains and repairs sump pumps around Bryan and College Station.',
      points: ['Basement and crawlspace installs', 'Maintenance, repair and replacement', '24/7 emergency service'],
    },
    formTitle: 'Get a sump pump quote',
    stepsTitle: 'How a sump pump visit works',
    steps: [
      { title: 'Tell us what you are seeing', text: 'Ring us, book online or send the form. Standing water, a noisy pump or a pump that will not turn on all help us bring the right parts.' },
      { title: 'We inspect and plan', text: 'We look at your foundation, basement or crawlspace and the pump itself, then recommend a repair, a replacement or a new installation at the lowest point.' },
      { title: 'We install or repair it', text: 'We install a model that runs quietly and fits your budget, or clean and repair your current pump, and we test it before we go.' },
    ],
    reviewsTitle: 'What customers say when water gets in',
    reviewNames: ['Minta Dahmann', 'Jennifer Killian', 'Mike Thompson'],
    ctas: [
      { title: 'Water rising under the house?', text: 'A broken pump before a big rain means flooding. We are on call 24/7.' },
      { title: 'Never had your pump checked?', text: 'An inspection now costs far less than water damage later.' },
      { title: 'Ready for a dry basement or crawlspace?', text: 'Call 24/7, pick a time online, or use the quick form to get a price.' },
    ],
    faqTitle: 'Sump pump questions',
    faq: [
      { q: 'Does my home need a sump pump?', a: 'Not every home does. If your home has poor natural drainage, and especially if the basement or crawlspace takes on water regularly, a sump pump moves that water away from the foundation and helps prevent costly damage.' },
      { q: 'Can you put a sump pump in a crawlspace?', a: 'Yes. We install sump pumps in crawlspaces as well as basements, placing the pump at the lowest point so it collects the water.' },
      { q: 'How do I know my sump pump is failing?', a: 'Listen for a pump that is much louder than normal, and watch for one that has power but does not run, or will not run at all, which often means a burnt motor. A flooded basement or crawlspace is the clearest sign.' },
      { q: 'What is the difference between pedestal and submersible pumps?', a: 'A pedestal pump has its motor on top of a pedestal with a hose reaching into the pit. A submersible pump sits entirely in the pit, motor included. Both use a float that switches the pump on as the water rises.' },
      { q: 'Should I repair a sump pump myself?', a: 'We do not recommend it. Sump pump repair mixes electricity and water, which makes it a risky DIY job. Call (979) 777-4420 and a licensed plumber will handle it safely.' },
    ],
  },
  toilets: {
    hero: {
      img640: '/uploads/opt/pilot-toilets-hero-640.webp',
      imgLarge: '/uploads/opt/pilot-toilets-hero-960.webp',
      largeW: 960, w: 960, h: 430,
      alt: 'New stainless steel commercial sink installed in a restaurant kitchen by JBG Plumbing',
      lead: 'Running toilet, slow flush, dripping faucet, or water under the sink? JBG repairs and installs toilets, sinks and faucets in homes and businesses across Bryan and College Station.',
      points: ['Toilet repair and installation', 'Sink and faucet repair', 'Leaks under the cabinet fixed right'],
    },
    formTitle: 'Get a toilet or faucet quote',
    stepsTitle: 'How a toilet or faucet repair works',
    steps: [
      { title: 'Describe the problem', text: 'Call, schedule online or drop us a note in the form. A toilet that runs, flushes weakly or overflows, or a faucet that drips, tells us where to start.' },
      { title: 'We find the real source', text: 'We check the flush system, the tank, washers, fittings and the drain to see whether it is a simple part or something bigger like a cracked tank or a clogged line.' },
      { title: 'We fix it the first time', text: 'We make the repair or install the new fixture, test it, and leave your bathroom or kitchen clean.' },
    ],
    reviewsTitle: 'What customers say about our toilet and faucet work',
    reviewNames: ['Courtney Collins', 'Rhonda Seaton-McNeill', 'Annette Walker'],
    ctas: [
      { title: 'Toilet overflowing?', text: 'Shut off the valve behind it and call us. Day or night, we pick up.' },
      { title: 'Dripping faucet driving up the bill?', text: 'Most leaky faucets are a quick fix for our plumbers.' },
      { title: 'Ready to get it fixed?', text: 'Call, book a time online, or send the form and we will get back to you fast.' },
    ],
    faqTitle: 'Toilet, sink and faucet questions',
    faq: [
      { q: 'Why does my toilet keep running?', a: 'Most of the time it is a faulty flushing system, but water dripping from the tank into the bowl can also come from a crack in the tank. A cracked tank can grow and eventually flood the bathroom, so it is worth having us check.' },
      { q: 'Why does my toilet flush slowly or need two flushes?', a: 'A slow or weak flush usually means an obstruction in the toilet or the drain line. Extra flushes raise your water bill and can make the problem worse, so we find and clear the blockage.' },
      { q: 'Why is the water level in my toilet bowl low?', a: 'A partial clog can pull extra water down the drain after each flush and leave the bowl low. Not enough water in the tank is the other common cause.' },
      { q: 'What causes a leaky faucet?', a: 'A loose or broken washer is the most common cause. Leaks under the sink usually come from cracked or loosely tightened fittings, or a drain that is broken or clogged.' },
      { q: 'Do you install new toilets and faucets?', a: 'Yes. We install toilets, sinks and faucets for homes and businesses, including commercial sinks, and make sure everything is sealed and working before we leave.' },
    ],
  },
};

export const isPilot = (page: PageKey): page is PilotKey => Object.prototype.hasOwnProperty.call(PILOT, page);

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
