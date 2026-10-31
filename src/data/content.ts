import type { IconName } from '../components/Icon.astro';
import { languages, ready } from '../config/business';

// Copy for the list-shaped sections of the page.

export const heroFacts = [
  { icon: 'clock', value: '5 s', label: 'to issue a token for a registered patient' },
  { icon: 'user-plus', value: '< 30 s', label: 'to register a new patient and issue a token' },
  { icon: 'file', value: '< 60 s', label: 'to a ready-to-sign prescription from a template' },
] satisfies { icon: IconName; value: string; label: string }[];

export const problemSteps = [
  { num: 'STEP 01', title: 'A patient walks in', text: 'The receptionist flips through a paper register to find them, or writes a new entry by hand while the queue grows.' },
  { num: 'STEP 02', title: 'Slips and shouting', text: 'Token slips get lost. Patients keep asking "how long?" and crowd the doctor’s door.' },
  { num: 'STEP 03', title: 'History goes missing', text: 'Last visit’s prescription is at home. Allergies and old readings live in someone’s memory.' },
  { num: 'RESULT', title: 'They don’t come back', text: 'No reminder goes out for the follow-up, so the patient drifts to another clinic and the chronic case goes untreated.' },
];

export const costs = [
  { title: 'Missed follow-ups', text: 'Chronic patients (BP, diabetes, thyroid) lapse without a reminder.' },
  { title: 'Leaking revenue', text: 'Unrecorded procedures, unpaid dues and no day-end tally.' },
  { title: 'Compliance risk', text: 'No consent record or access log for patient data under the DPDP Act.' },
];

export const without = [
  { title: 'Paper register and token slips', text: 'Searching pages for a returning patient' },
  { title: 'Handwritten prescriptions', text: 'Hard to read, no copy, no history' },
  { title: 'Separate billing book', text: 'GST worked out by hand, dues forgotten' },
  { title: 'Follow-ups from memory', text: 'Reminders only when someone remembers' },
  { title: 'The owner calls in for numbers', text: 'No view of the day until closing' },
];

export const withUs = [
  { title: 'Search by mobile, name or UHID', text: 'Whole family on one number, found in seconds' },
  { title: 'Typed, signed prescriptions', text: 'Printed or sent on WhatsApp in the patient’s language' },
  { title: 'Bill created when the Rx is signed', text: 'GST lines, UPI QR and part payments handled' },
  { title: 'Automatic WhatsApp reminders', text: '24 hours before, with SMS if WhatsApp fails' },
  { title: 'Live owner dashboard', text: 'Patients, revenue, dues and no-shows, any time' },
];

export const privacy = [
  { icon: 'consent', title: 'Consent on record', text: 'Treatment and messaging consent are captured with a timestamp at registration, and patients can withdraw it.' },
  { icon: 'eye', title: 'Every view is logged', text: 'Who opened or changed a patient record, when and from where is written to an audit log the owner can check.' },
  { icon: 'lock', title: 'Two-step sign-in', text: 'Owners and doctors confirm sign-in with an SMS code. Accounts lock after five wrong tries.' },
  { icon: 'file-check', title: 'Signed records can’t be altered', text: 'Once a doctor signs, the prescription is locked. A correction creates a new version, and the original is kept.' },
  { icon: 'user-plus', title: 'Access by role', text: 'A nurse sees vitals, not bills. You decide exactly who can see and do what.' },
  { icon: 'shield', title: 'Your clinic owns the data', text: 'Patient data belongs to your clinic. It is never sold or shared for advertising.' },
] satisfies { icon: IconName; title: string; text: string }[];

export const roadmap = [
  ...(ready.kannada ? [] : [{ icon: 'message' as const, title: 'Kannada pack', text: 'Prescriptions, patient messages and waiting-room labels in Kannada.' }]),
  { icon: 'wifi-off', title: 'Works offline', text: 'Keep registering, queuing and prescribing when the internet drops. Everything syncs when it’s back.' },
  { icon: 'pill', title: 'Pharmacy and stock', text: 'Dispense from the prescription, track batches and expiry, and get low-stock alerts.' },
  { icon: 'grid', title: 'Paediatrics pack', text: 'Child-specific templates, growth charts and weight-based dosing for paediatric clinics.' },
  { icon: 'id-card', title: 'ABHA and ABDM', text: 'Verify ABHA numbers and share health records through India’s national digital health network.' },
  { icon: 'sparkles', title: 'AI notes', text: 'Drafts notes and summaries to save typing. The doctor reviews and signs everything before it reaches a patient.' },
] satisfies { icon: IconName; title: string; text: string }[];

export const pilotPerks = [
  'Set-up of your doctors, tariffs, templates and letterhead with you',
  'Hands-on training for your receptionist, nurse and doctors',
  'A direct line to the product team during the pilot',
  'Early access to roadmap modules as they are ready',
];

type Cell = { text: string; tone: 'yes' | 'no' | 'mid' };

export const comparison: { need: string; paper: Cell; billing: Cell; us: string }[] = [
  { need: 'Find a returning patient fast', paper: { text: 'Page by page', tone: 'no' }, billing: { text: 'Name search only', tone: 'mid' }, us: 'Mobile, name or UHID' },
  { need: 'Live queue and waiting-room TV', paper: { text: 'No', tone: 'no' }, billing: { text: 'No', tone: 'no' }, us: 'Yes, in 3 languages' },
  { need: 'Typed prescriptions with history', paper: { text: 'Handwritten', tone: 'no' }, billing: { text: 'No', tone: 'no' }, us: 'Templates, ICD-10, allergy check' },
  { need: 'GST-ready bills and UPI', paper: { text: 'By hand', tone: 'no' }, billing: { text: 'Yes', tone: 'yes' }, us: 'Yes, created on sign' },
  { need: 'WhatsApp reminders and Rx', paper: { text: 'No', tone: 'no' }, billing: { text: 'Sometimes, extra cost', tone: 'mid' }, us: 'Built in, SMS backup' },
  { need: 'DPDP consent and audit log', paper: { text: 'No', tone: 'no' }, billing: { text: 'Rarely', tone: 'no' }, us: 'Built in' },
  { need: 'Owner dashboard across branches', paper: { text: 'No', tone: 'no' }, billing: { text: 'Revenue only', tone: 'mid' }, us: 'Patients, revenue, dues, no-shows' },
];

// FAQ, grouped by topic. Answers describe the first release (Phase 1) unless they say "on the roadmap".
// [Bracketed] answers need business details before launch.
export interface FaqItem { q: string; a: string }
export interface FaqGroup { id: string; title: string; items: FaqItem[] }

export const faqGroups: FaqGroup[] = [
  {
    id: 'start',
    title: 'Getting started',
    items: [
      { q: 'Which clinics is OwnClinic for?', a: 'Outpatient (OPD) clinics and polyclinics in India, from a single-doctor practice to a clinic with several doctors and branches. The first release is built for General Medicine; a paediatrics pack is on the roadmap.' },
      { q: 'Do I need to install anything?', a: 'No. OwnClinic runs in a web browser on any desktop, laptop or tablet. There is nothing to install and no server to keep in your clinic.' },
      { q: 'What equipment do I need?', a: 'A computer or tablet at the front desk, one in each consultation room, and a stable internet connection. For printing, a normal A4/A5 printer or an 80 mm thermal printer works. The waiting-room display runs on any TV or monitor with a web browser.' },
      { q: 'How do we get started?', a: 'Book a demo and we will walk through a full visit using your clinic’s workflow. If it fits, we set up your doctors, tariffs, prescription templates and letterhead with you, then train your staff before your first live day.' },
      { q: 'Will my staff find it hard to learn?', a: 'Each person only sees the screens for their job, so a receptionist learns registration, tokens and billing, and a nurse learns vitals. Doctors can work from the keyboard with templates and shortcuts. Pilot clinics get hands-on training for every role.' },
      { q: 'Can I bring patients over from my paper register or old software?', a: 'Yes. We import your patient list from Excel or CSV at setup. Patients who aren’t on a list can be registered on their next visit in under 30 seconds.' },
    ],
  },
  {
    id: 'daily',
    title: 'Using it every day',
    items: [
      { q: 'Which languages does it support?', a: `The waiting-room TV, prescription instructions and patient messages work in ${languages}.` },
      { q: 'Does it work for a clinic with several doctors or branches?', a: 'Yes. Each doctor has their own queue tab and appointment column, and owners can switch between branches after one sign-in.' },
      { q: 'What happens if the internet goes down?', a: 'The first release needs an internet connection. An offline mode that keeps the front desk and consultation working, and syncs when the connection is back, is on the roadmap.' },
      { q: 'What does a printed prescription include?', a: 'Your letterhead, the doctor’s name and registration number, the diagnosis, medicines with generic names in capitals, dose, frequency and duration, instructions in the patient’s language, and the follow-up date. It prints on A4, A5 or 80 mm thermal paper, or goes to the patient as a PDF on WhatsApp.' },
      { q: 'What if the doctor needs to correct a signed prescription?', a: 'Signing locks a prescription so it can’t be quietly changed. A correction creates a new version, and the original is kept, so the record always shows what was given and when.' },
      { q: 'How are appointments and walk-ins handled together?', a: 'Booked patients have 15-minute slots that can’t be double-booked. Walk-ins get a token at the front desk. Both appear on the same live queue, and missed appointments go to a no-show list for recall.' },
    ],
  },
  {
    id: 'billing',
    title: 'Billing and patient messages',
    items: [
      { q: 'How does billing handle GST?', a: 'Consultations and procedures go on the bill as GST-exempt health services (SAC 9993). Taxable items such as dispensed medicine (HSN 3004) carry CGST and SGST on the same bill. Your tariffs and tax settings are set up with you; check them with your accountant.' },
      { q: 'Which payment methods can we take?', a: 'Cash, UPI QR, card, or a Razorpay payment link sent to the patient. Part payments are allowed and outstanding dues are tracked per patient. The day-end report and an Excel export are ready for your accountant.' },
      { q: 'Can staff give discounts?', a: 'Yes, with a reason recorded on the bill. A discount above 10% needs the owner’s approval.' },
      { q: 'How do WhatsApp messages reach patients?', a: 'OwnClinic sends appointment confirmations, a reminder 24 hours before, prescriptions and receipts from approved message templates in the patient’s language. If a WhatsApp message fails, an SMS is sent instead, and both appear in the message log with their delivery status.' },
      { q: 'Do patients need to install an app?', a: 'No. Patients receive everything on WhatsApp or SMS.' },
    ],
  },
  {
    id: 'privacy',
    title: 'Privacy and your data',
    items: [
      { q: 'Who owns the patient data?', a: 'Your clinic does. We store it to run the service, log every access, and never sell it or share it for advertising.' },
      { q: 'How does OwnClinic help with the DPDP Act 2023?', a: 'Treatment and messaging consent are recorded with a timestamp at registration, patients can withdraw consent, every view or change of a patient record is written to an audit log, and staff only see what their role allows. You remain responsible for how your clinic uses the data; OwnClinic gives you the records to show it.' },
      { q: 'Who on my staff can see patient records?', a: 'Only the roles you allow. Owners control a permission matrix for receptionists, nurses and doctors, and the audit log shows who opened which record and when. Owners and doctors sign in with an SMS code as a second step.' },
      { q: 'Where is the data stored?', a: 'In India, on AWS in Mumbai.' },
      { q: 'How long do you keep records?', a: 'Records are kept for 5 years by default.' },
      { q: 'Can I get my data out if I leave?', a: 'Yes. Your clinic can export all its data at any time, and you can cancel whenever you like.' },
    ],
  },
  {
    id: 'pricing',
    title: 'Pricing and roadmap',
    items: [
      { q: 'How much does it cost?', a: 'Free Queue is ₹0. Starter is ₹599 a month, Pro ₹1,199 and Clinic Plus ₹2,499, plus 18% GST. Paying yearly gives you 2 months free. There is no commission on bookings.' },
      { q: 'How do WhatsApp credits work?', a: 'Each plan includes WhatsApp credits. Top-ups cost ₹0.25 per message, and the Messages screen shows your balance and every message sent.' },
      { q: 'Can I use my ABHA number workflow?', a: 'You can record a patient’s ABHA number today. ABHA verification and record sharing through ABDM are on the roadmap.' },
      { q: 'Will there be AI features?', a: 'The first release has no AI. AI notes are on the roadmap, and the doctor reviews and signs everything before it reaches a patient.' },
      { q: 'What is the pilot programme?', a: 'A pilot is running in Bangalore from December 2026 with a small group of General Medicine clinics. Pilot clinics get set-up and training, a direct line to the product team, and early access to new modules. The first 30 clinics get 40% off the yearly plan for life.' },
    ],
  },
];
