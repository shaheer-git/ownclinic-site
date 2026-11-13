import { ready } from '../config/business';

// Prices in rupees, before 18% GST, and limits per plan: from the app repo's launch/business-strategy.md.
// They are proposed values: confirm them before launch, and change both places together.

export interface Plan {
  id: string;
  name: string;
  monthly: number;
  yearly: number;
  popular?: boolean;
  summary: string;
  forWho: string;
  includes: string;
  doctors: string;
  staff: string;
  messages: string;
  onlineBooking: boolean;
  followUps: boolean;
  liveQueue: boolean;
  multiCounter: boolean;
}

export const plans: Plan[] = [
  { id: 'free', name: 'Free Queue', monthly: 0, yearly: 0, summary: 'Fix the waiting room first. Keep your paper prescriptions.', forWho: 'Any clinic that wants a calm waiting room today, before changing how prescriptions are written.', includes: 'Tokens, queue board, waiting-room TV, appointments and online booking', doctors: '1 doctor', staff: '2 staff logins', messages: '100 WhatsApp messages a month', onlineBooking: true, followUps: false, liveQueue: false, multiCounter: false },
  { id: 'starter', name: 'Starter', monthly: 599, yearly: 5999, summary: 'The full OPD for a single-doctor clinic.', forWho: 'A doctor running their own clinic, alone or with one receptionist.', includes: 'Free Queue, plus patient records, prescriptions, GST billing and the day-end report', doctors: '1 doctor', staff: '2 staff logins', messages: '500 WhatsApp messages a month', onlineBooking: true, followUps: false, liveQueue: false, multiCounter: false },
  { id: 'pro', name: 'Pro', monthly: 1199, yearly: 11999, popular: true, summary: 'For clinics with a few doctors and a busy front desk.', forWho: 'A clinic with 2 or 3 doctors, a busy front desk and chronic patients to follow up.', includes: 'Starter, plus owner dashboard, reports and exports', doctors: 'Up to 3 doctors', staff: '6 staff logins', messages: '1,500 WhatsApp messages a month', onlineBooking: true, followUps: true, liveQueue: true, multiCounter: false },
  { id: 'plus', name: 'Clinic Plus', monthly: 2499, yearly: 24999, summary: 'For polyclinics with several counters.', forWho: 'A polyclinic with up to 10 doctors, several counters or up to 3 branches.', includes: 'Pro, plus up to 3 branches and revenue split by doctor', doctors: 'Up to 10 doctors', staff: '20 staff logins', messages: '4,000 WhatsApp messages a month', onlineBooking: true, followUps: true, liveQueue: true, multiCounter: true },
];

export const rupees = (n: number): string => `₹${n.toLocaleString('en-IN')}`;

/** A yearly price shown as its monthly equivalent, rounded to the rupee. */
export const perMonth = (yearly: number): string => rupees(Math.round(yearly / 12));

// Paid extras, before GST: the same values as the app repo's launch/business-strategy.md.
export const addOns = [
  { name: 'Extra doctor', price: '₹299 a month', note: 'For each doctor above your plan’s limit.' },
  { name: 'Extra branch', price: '₹999 a month', note: 'For each branch above your plan’s limit. Clinic Plus includes 3.' },
  { name: 'WhatsApp top-up', price: '₹0.25 a message', note: 'When the messages included in your plan run out for the month.' },
  { name: 'Set-up and training', price: 'Included', note: 'We set up your doctors, tariff and letterhead with you, and train your staff.' },
];

export const GST_RATE = 0.18;

/** GST worked in paise so the example adds up exactly, then shown with two decimals. */
export const gstExample = (yearly: number) => {
  const base = yearly * 100;
  const gst = Math.round(base * GST_RATE);
  const fmt = (paise: number): string =>
    `₹${(paise / 100).toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  return { base: fmt(base), gst: fmt(gst), total: fmt(base + gst), monthly: rupees(Math.round((base + gst) / 1200)) };
};

export const featureNotes = {
  liveQueue: ready.liveQueue ? '' : 'Coming soon',
  multiCounter: ready.multiCounter ? '' : 'Coming soon',
};
