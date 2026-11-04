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
  { id: 'free', name: 'Free Queue', monthly: 0, yearly: 0, summary: 'Fix the waiting room first. Keep your paper prescriptions.', includes: 'Tokens, queue board, waiting-room TV, appointments and online booking', doctors: '1 doctor', staff: '2 staff logins', messages: '100 WhatsApp messages a month', onlineBooking: true, followUps: false, liveQueue: false, multiCounter: false },
  { id: 'starter', name: 'Starter', monthly: 599, yearly: 5999, summary: 'The full OPD for a single-doctor clinic.', includes: 'Free Queue, plus patient records, prescriptions, GST billing and the day-end report', doctors: '1 doctor', staff: '2 staff logins', messages: '500 WhatsApp messages a month', onlineBooking: true, followUps: false, liveQueue: false, multiCounter: false },
  { id: 'pro', name: 'Pro', monthly: 1199, yearly: 11999, popular: true, summary: 'For clinics with a few doctors and a busy front desk.', includes: 'Starter, plus owner dashboard, reports and exports', doctors: 'Up to 3 doctors', staff: '6 staff logins', messages: '1,500 WhatsApp messages a month', onlineBooking: true, followUps: true, liveQueue: true, multiCounter: false },
  { id: 'plus', name: 'Clinic Plus', monthly: 2499, yearly: 24999, summary: 'For polyclinics with several counters.', includes: 'Pro, plus up to 3 branches and revenue split by doctor', doctors: 'Up to 10 doctors', staff: '20 staff logins', messages: '4,000 WhatsApp messages a month', onlineBooking: true, followUps: true, liveQueue: true, multiCounter: true },
];

export const rupees = (n: number): string => `₹${n.toLocaleString('en-IN')}`;

export const featureNotes = {
  liveQueue: ready.liveQueue ? '' : 'Coming soon',
  multiCounter: ready.multiCounter ? '' : 'Coming soon',
};
