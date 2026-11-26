import { plans, rupees } from './pricing';

// Comparison pages. Every competitor fact here was read on that competitor's own public page on the
// date in `checked`, and the page is linked under the table. Re-check before changing a fact; never
// guess a feature or price. Where a competitor's page doesn't say, write "Not stated on their page".

export interface CompareRow { label: string; ours: string; theirs: string }
export interface Comparison {
  slug: string;
  name: string; // what we compare with
  short: string;
  title: string;
  description: string;
  intro: string;
  checked: string; // e.g. 5 November 2026
  sources: { label: string; href: string }[];
  rows: CompareRow[];
  theyFit: string[]; // honest: when the other option may suit a clinic better
  weFit: string[];
  switching: string[];
}

const pro = plans.find((p) => p.id === 'pro')!;
const starter = plans.find((p) => p.id === 'starter')!;
const plus = plans.find((p) => p.id === 'plus')!;
const ourPrices = `Free plan at ₹0. Starter ${rupees(starter.monthly)}, Pro ${rupees(pro.monthly)} and Clinic Plus ${rupees(plus.monthly)} a month, or ${rupees(starter.yearly)}, ${rupees(pro.yearly)} and ${rupees(plus.yearly)} a year. Plus 18% GST.`;

export const comparisons: Comparison[] = [
  {
    slug: 'practo-ray',
    name: 'Practo Ray',
    short: 'The best-known clinic software in India, from Practo.',
    title: 'OwnClinic vs Practo Ray',
    description: 'OwnClinic compared with Practo Ray for Indian clinics: price, billing terms, messages, payments, languages and data export, from each product\'s public pages.',
    intro: 'Practo Ray is the clinic software from Practo, India\'s large doctor-listing platform. Here is how it compares with OwnClinic on the points clinics ask us about, using Practo\'s own pricing page.',
    checked: '5 November 2026',
    sources: [{ label: 'Practo Ray plans', href: 'https://www.practo.com/providers/clinics/ray/plans' }],
    rows: [
      { label: 'Price', ours: ourPrices, theirs: 'CM Atom ₹999 a month, billed for 1 year. Clinic Management ₹1,499 a month for 1 year, or ₹999 a month for 4 years (list price ₹1,999).' },
      { label: 'Shortest commitment', ours: 'One month. Yearly is optional and saves 2 months.', theirs: '1 year on the plans listed.' },
      { label: 'Free plan', ours: 'Yes: tokens, queue board, appointments and online booking for 1 doctor.', theirs: 'Not stated on their page.' },
      { label: 'Patient messages', ours: 'WhatsApp first, SMS if WhatsApp fails. 100 to 4,000 WhatsApp messages a month by plan; top-ups ₹0.25 each.', theirs: '3,000 SMS (CM Atom) or 8,000 SMS (Clinic Management).' },
      { label: 'Doctors', ours: '1 to 10 by plan; extra doctors ₹299 a month.', theirs: 'Up to 50 (CM Atom) or unlimited (Clinic Management).' },
      { label: 'Card and UPI payments', ours: 'UPI QR on the bill with your clinic\'s own UPI ID, so the money goes straight to your account. We take no cut.', theirs: 'Ray Payment Solution at 2% (CM Atom) or 1.8% (Clinic Management).' },
      { label: 'Online booking', ours: 'Your own booking page and QR, on every plan, 0% commission. No other clinics listed next to you.', theirs: 'Practo.com integration.' },
      { label: 'Languages', ours: 'English by default; Hindi and Tamil for screens, prescriptions and messages; Kannada and Malayalam after native-speaker review.', theirs: 'Not stated on their page.' },
      { label: 'Ads', ours: 'No ads, anywhere.', theirs: 'No ads, per their page.' },
      { label: 'Data export', ours: 'Full export any time, even if your plan lapses.', theirs: 'Not stated on their page.' },
    ],
    theyFit: [
      'You want your clinic listed on Practo.com and expect most new patients from there.',
      'You run a large practice with more than 10 doctors on one account.',
      'You prefer a long-established vendor and are happy to commit for a year or more.',
    ],
    weFit: [
      'You want to pay monthly, or start free with just the token queue.',
      'Your patients live on WhatsApp, and you want reminders and prescriptions there in their language.',
      'You want bookings through your own link, with no commission and no marketplace around your clinic.',
    ],
    switching: [
      'Keep your Practo Ray export for past records. Returning patients are registered in OwnClinic at their next visit, in under a minute.',
      'Your doctors, timings, tariff and letterhead are set up with you on the onboarding call.',
      'Past prescriptions stay in your Practo Ray export. New visits start in OwnClinic from day one.',
    ],
  },
  {
    slug: 'healthplix',
    name: 'HealthPlix',
    short: 'Doctor-focused EMR with a wide feature list and credit-based pricing.',
    title: 'OwnClinic vs HealthPlix',
    description: 'OwnClinic compared with HealthPlix for Indian clinics: yearly price, credits, front-desk workflow, WhatsApp, languages and data export, from each product\'s public pages.',
    intro: 'HealthPlix is an EMR built around the doctor\'s prescription, with a long list of modules. OwnClinic is built around the whole OPD day, from the front desk to the follow-up. Here is how they compare, using HealthPlix\'s own pricing page.',
    checked: '5 November 2026',
    sources: [{ label: 'HealthPlix pricing', href: 'https://blogs.healthplix.com/pricing/' }],
    rows: [
      { label: 'Price', ours: ourPrices, theirs: 'Pro ₹11,999 a year. Elite ₹17,999 a year.' },
      { label: 'Monthly option', ours: 'Yes, every paid plan.', theirs: 'Yearly prices are shown.' },
      { label: 'Free plan', ours: 'Yes: tokens, queue board, appointments and online booking for 1 doctor.', theirs: 'Not stated on their page.' },
      { label: 'Messages and credits', ours: '100 to 4,000 WhatsApp messages a month by plan; top-ups ₹0.25 each.', theirs: '5,000 Plix credits (Pro) or 10,000 (Elite).' },
      { label: 'Modules listed', ours: 'Registration, token queue, vitals, consultation and prescriptions, GST billing, follow-ups, online booking, reports. Nine specialty packs.', theirs: 'Their page lists specialty EMR, pharmacy, IPD, lab, queue, teleconsultation, ABDM and a patient app, among others. Check with them which plan includes which.' },
      { label: 'Front desk and waiting room', ours: 'Token issue, waiting-room TV and a live queue link for patients (Pro and above).', theirs: 'Queue management is listed.' },
      { label: 'Online booking', ours: 'Your own booking page and QR, on every plan, 0% commission.', theirs: 'Not stated on their pricing page.' },
      { label: 'Languages', ours: 'English by default; Hindi and Tamil for screens, prescriptions and messages; Kannada and Malayalam after native-speaker review.', theirs: 'Not stated on their pricing page.' },
      { label: 'Data export', ours: 'Full export any time, even if your plan lapses.', theirs: 'Not stated on their pricing page.' },
    ],
    theyFit: [
      'You need IPD, an in-house pharmacy or a lab module today.',
      'You need ABDM linking or teleconsultation now. In OwnClinic these are on the roadmap, not built.',
    ],
    weFit: [
      'Your bottleneck is the waiting room and the front desk, not only the prescription.',
      'You want a simple monthly price with WhatsApp messages included, not credits to track.',
      'You want to start free with the token queue and add prescriptions when your doctors are ready.',
    ],
    switching: [
      'Keep your HealthPlix export for past records. Returning patients are registered in OwnClinic at their next visit, in under a minute.',
      'Your prescription templates are set up with you on the onboarding call.',
      'Keep your HealthPlix export for past visits. New visits start in OwnClinic from day one.',
    ],
  },
  {
    slug: 'e-sushrut',
    name: 'e-Sushrut@Clinic',
    short: 'The government-backed, ABDM-enabled clinic software from C-DAC and NHA.',
    title: 'OwnClinic vs e-Sushrut@Clinic',
    description: 'OwnClinic compared with e-Sushrut@Clinic, the C-DAC and NHA clinic software: price, users, ABDM, front desk, WhatsApp, languages and who each suits.',
    intro: 'e-Sushrut@Clinic is a simplified hospital management system for small clinics and outpatient facilities, built by C-DAC with the National Health Authority. Its official pages could not be read automatically, so the facts below come from the launch report linked under the table. Where that report is silent, we say so; check the current details with NHA before you decide.',
    checked: '26 November 2026',
    sources: [{ label: 'Medical Dialogues: Centre launches cloud-based HMIS for small healthcare facilities (29 June 2026)', href: 'https://medicaldialogues.in/news/health/hospital-diagnostics/centre-launches-cloud-based-hmis-for-small-healthcare-facilities-173885' }],
    rows: [
      { label: 'Who makes it', ours: 'OwnClinic, built by an independent team in Bengaluru.', theirs: 'Developed by C-DAC; NHA pays for cloud hosting and runs first-level support through its call centre.' },
      { label: 'Price', ours: ourPrices, theirs: '₹499 a month for up to five users, ₹299 after the NHA and C-DAC subsidy. Free for the first three months. ₹50 a month for each extra user.' },
      { label: 'Free plan', ours: 'Yes: tokens, queue board, appointments and online booking for 1 doctor, for as long as you use it.', theirs: 'First three months free, per the report.' },
      { label: 'Who can use it', ours: 'Any clinic in India.', theirs: 'Only healthcare professionals registered on the Health Professional Registry (HPR); HPR and HFR linking is part of onboarding.' },
      { label: 'Features listed', ours: 'Registration, token queue, vitals, consultation and prescriptions, GST billing, follow-ups, online booking, reports. Nine specialty packs.', theirs: 'Patient registration, billing, MIS reporting, speech-to-text documentation and clinical decision support.' },
      { label: 'ABDM', ours: 'On our roadmap, not built yet.', theirs: 'ABDM features built in, with HPR and HFR integration at onboarding.' },
      { label: 'Token queue and waiting room', ours: 'Token issue, waiting-room TV and a live queue link for patients (Pro and above).', theirs: 'Not stated in the report.' },
      { label: 'Patient reminders', ours: 'WhatsApp first, SMS if WhatsApp fails, for appointments and follow-ups.', theirs: 'SMS about ABDM services and other updates; appointment reminders not stated in the report.' },
      { label: 'Languages', ours: 'English by default; Hindi and Tamil for screens, prescriptions and messages; Kannada and Malayalam after native-speaker review.', theirs: 'Not stated in the report.' },
      { label: 'Data export', ours: 'Full export any time, even if your plan lapses.', theirs: 'Not stated in the report.' },
    ],
    theyFit: [
      'You want the lowest monthly price for several users and ABDM features today.',
      'You prefer government-backed software, or your clinic works closely with public health programmes.',
      'You want speech-to-text notes and clinical decision support built in.',
    ],
    weFit: [
      'Your bottleneck is the waiting room: tokens, a queue screen and patients asking "how long?".',
      'Your patients live on WhatsApp, and you want reminders and prescriptions there in their language.',
      'You want your own online booking page with 0% commission, and to start free with just the token queue.',
    ],
    switching: [
      'Keep your e-Sushrut export or records for past visits. Returning patients are registered in OwnClinic at their next visit, in under a minute.',
      'Your doctors, timings, tariff and letterhead are set up with you on the onboarding call.',
      'If you need ABDM linking today, you can keep e-Sushrut for that and try OwnClinic\'s free token queue alongside it.',
    ],
  },
  {
    slug: 'paper-register',
    name: 'Paper register',
    short: 'What changes when the register, token slips and handwritten Rx go digital.',
    title: 'OwnClinic vs a paper register',
    description: 'Moving an Indian clinic from a paper register to OwnClinic: what changes at the desk, in the waiting room, in the consultation and in the accounts, and what it costs.',
    intro: 'Most clinics in India still run on a register, token slips and a prescription pad. It is cheap and everyone knows it. Here is what changes, and what doesn\'t, when you move to OwnClinic.',
    checked: '5 November 2026',
    sources: [],
    rows: [
      { label: 'Cost', ours: 'Free for the token queue. Full OPD from ₹599 a month plus GST.', theirs: 'Registers, slips and pads; no software fee.' },
      { label: 'Finding an old patient', ours: 'Search by name or mobile in seconds, with every past visit.', theirs: 'Search the register by date, if you know it.' },
      { label: 'Waiting room', ours: 'Tokens on a TV. Patients can wait outside and watch their turn on their phone (Pro and above).', theirs: 'Patients ask the desk again and again.' },
      { label: 'Prescriptions', ours: 'Typed, signed, readable, in the patient\'s language, sent on WhatsApp. A copy stays on record.', theirs: 'Handwritten; no copy unless you photocopy it.' },
      { label: 'Follow-ups', ours: 'WhatsApp reminder before the date, with SMS if it fails.', theirs: 'Depends on the patient remembering.' },
      { label: 'Billing and GST', ours: 'Bill made when the prescription is signed, with GST lines and a UPI QR. Day-end report in one click.', theirs: 'Receipt book and a manual tally at closing.' },
      { label: 'Privacy (DPDP Act 2023)', ours: 'Consent recorded, staff see only what their role allows, every view is logged.', theirs: 'Anyone at the desk can open the register.' },
    ],
    theyFit: [
      'You see very few patients a day and never need to look up an old visit.',
    ],
    weFit: [
      'Your waiting room is crowded at peak hours.',
      'Patients forget follow-ups, or you lose time finding old records.',
      'You want to start small: only tokens first, prescriptions when ready.',
    ],
    switching: [
      'Start with the free plan: tokens and the queue board. Doctors can keep writing on paper.',
      'Patients are registered the first time they come; there is nothing to type in advance.',
      'Move to typed prescriptions when your doctors are ready. Templates keep typing to a minimum.',
    ],
  },
];

export const comparisonBySlug = new Map(comparisons.map((c) => [c.slug, c]));
