// The seven steps of an OPD visit, shown in the "How it works" walkthrough.
// Targets come from the Phase 1 acceptance criteria in the app repo's 01-scope.md.

export interface VisitStep {
  num: number;
  who: string;
  title: string;
  headline: string;
  target: string;
  problem: string;
  points: string[];
  gain: string;
}

export const visitSteps: VisitStep[] = [
  {
    num: 1,
    who: 'Receptionist',
    title: 'Register',
    headline: 'Find, book or register the patient',
    target: 'Under 30 s',
    problem: 'The receptionist flips through the paper register, or writes a new entry by hand while the queue grows.',
    points: [
      'Search by mobile number, name or UHID',
      'Patients who booked online are already on the list; find them by their reference',
      'Family members share one number without mixing records',
      'Duplicate warning when the same patient is added twice',
      'Treatment and messaging consent captured with a timestamp',
    ],
    gain: 'The front desk moves faster from the first morning.',
  },
  {
    num: 2,
    who: 'Receptionist',
    title: 'Token',
    headline: 'Issue a token and let the screen do the calling',
    target: 'TV updates in 5 s',
    problem: 'Token slips get lost, and patients crowd the doctor’s door asking how long it will be.',
    points: [
      'Token issued at registration or on arrival for booked patients',
      'Live queue board per doctor, no refreshing',
      'Waiting-room TV shows now serving and the next three',
      'Labels in the languages your patients read',
    ],
    gain: 'A calmer waiting room and fewer interruptions for the doctor.',
  },
  {
    num: 3,
    who: 'Nurse',
    title: 'Vitals',
    headline: 'Record vitals once, flag danger instantly',
    target: 'Critical flags in red',
    problem: 'Readings are written on scraps of paper, and a dangerous BP can go unnoticed until the consultation.',
    points: [
      'BP, pulse, temperature, SpO2, blood sugar, weight and height',
      'BMI worked out automatically',
      'Out-of-range readings show a warning',
      'Critical values turn red on the queue card and in the doctor’s header',
    ],
    gain: 'The sickest patient is seen first, not the loudest.',
  },
  {
    num: 4,
    who: 'Doctor',
    title: 'Consult',
    headline: 'The whole history on one screen',
    target: 'Keyboard first',
    problem: 'The last prescription is at home, allergies are in someone’s memory, and there is no time to ask.',
    points: [
      'Visit timeline with past diagnoses and prescriptions',
      'Today’s vitals and allergy list at the top',
      'Complaint, test and advice chips to save typing',
      'ICD-10 diagnosis search',
    ],
    gain: 'Better decisions in the same few minutes.',
  },
  {
    num: 5,
    who: 'Doctor',
    title: 'Prescribe',
    headline: 'A ready-to-sign prescription in under a minute',
    target: 'Under 60 s',
    problem: 'Handwritten prescriptions are hard to read, there is no copy, and the pharmacist calls back to check.',
    points: [
      'Start from a template or repeat the last prescription',
      'Drug search by generic or brand name, with an allergy warning',
      '1-0-1 frequency picker and instructions in the patient’s language',
      'Signing locks the record; corrections become a new version',
    ],
    gain: 'Clear, legible prescriptions the patient can keep on their phone.',
  },
  {
    num: 6,
    who: 'Receptionist',
    title: 'Bill',
    headline: 'The bill is ready before the patient reaches the counter',
    target: 'Created on sign',
    problem: 'A separate bill book, GST worked out by hand, and dues nobody remembers to collect.',
    points: [
      'Bill created automatically when the doctor signs',
      'GST-exempt consultation and taxable items on one bill',
      'Cash, UPI QR, card or a Razorpay payment link; part payments allowed',
      'Day-end report and Excel export for your accountant',
    ],
    gain: 'Every visit billed, and day-end totals that match.',
  },
  {
    num: 7,
    who: 'Automatic',
    title: 'Follow-up',
    headline: 'The patient hears from you after they leave',
    target: 'Sent automatically',
    problem: 'Patients forget their follow-up date, and chronic cases like BP and diabetes quietly lapse.',
    points: [
      'Prescription PDF and receipt sent on WhatsApp',
      'Reminder 24 hours before the next appointment',
      'SMS sent automatically if WhatsApp fails',
      'Follow-ups due listed on the owner dashboard',
    ],
    gain: 'Fewer no-shows and more patients coming back.',
  },
];
