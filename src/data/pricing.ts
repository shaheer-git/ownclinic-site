import { ready } from '../config/business';

// Prices in rupees, before 18% GST. Yearly = 10 months (2 months free).
// The limits per plan (doctors, staff, messages) are proposed values: confirm them before launch.

export interface Plan {
  id: string;
  name: string;
  monthly: number;
  yearly: number;
  popular?: boolean;
  summary: string;
  doctors: string;
  staff: string;
  messages: string;
  followUps: boolean;
  liveQueue: boolean;
  multiCounter: boolean;
}

export const plans: Plan[] = [
  { id: 'free', name: 'Free Queue', monthly: 0, yearly: 0, summary: 'Tokens and a live queue for a small practice.', doctors: '1 doctor', staff: '1 staff login', messages: '50 WhatsApp messages a month', followUps: false, liveQueue: true, multiCounter: false },
  { id: 'starter', name: 'Starter', monthly: 599, yearly: 5990, summary: 'The full OPD for a single-doctor clinic.', doctors: '1 doctor', staff: '2 staff logins', messages: '300 WhatsApp messages a month', followUps: true, liveQueue: true, multiCounter: false },
  { id: 'pro', name: 'Pro', monthly: 1199, yearly: 11990, popular: true, summary: 'For clinics with a few doctors and a busy front desk.', doctors: 'Up to 3 doctors', staff: '6 staff logins', messages: '1,000 WhatsApp messages a month', followUps: true, liveQueue: true, multiCounter: false },
  { id: 'plus', name: 'Clinic Plus', monthly: 2499, yearly: 24990, summary: 'For polyclinics with several counters.', doctors: 'Up to 10 doctors', staff: '20 staff logins', messages: '3,000 WhatsApp messages a month', followUps: true, liveQueue: true, multiCounter: true },
];

export const rupees = (n: number): string => `₹${n.toLocaleString('en-IN')}`;

export const featureNotes = {
  liveQueue: ready.liveQueue ? '' : 'Coming soon',
  multiCounter: ready.multiCounter ? '' : 'Coming soon',
};
