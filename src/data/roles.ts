// The four Phase 1 staff roles, shown in the "Your team" switcher.

export interface Role {
  id: string;
  name: string;
  headline: string;
  summary: string;
  gets: string[];
  day: { time: string; text: string }[];
}

export const roles: Role[] = [
  {
    id: 'owner',
    name: 'Owner',
    headline: 'See the whole clinic without calling anyone',
    summary: 'For the clinic owner or managing doctor who needs the numbers and the control.',
    gets: [
      'Dashboard of patients, revenue by payment mode, dues and no-shows',
      'Staff, roles and a permission matrix you control',
      'Audit log of every patient record view and change',
      'Branch picker for multi-branch clinics',
    ],
    day: [
      { time: '8:30 AM', text: 'Check doctors on duty and follow-ups due today' },
      { time: '1:00 PM', text: 'See arrivals by hour and average time to prescription' },
      { time: '4:00 PM', text: 'Approve a discount above 10% from your phone' },
      { time: '9:00 PM', text: 'Review the day-end report and pending dues' },
    ],
  },
  {
    id: 'doctor',
    name: 'Doctor',
    headline: 'More time with patients, less time writing',
    summary: 'A consultation screen built for speed, with the history and vitals already there.',
    gets: [
      'Your own queue with critical vitals flagged red',
      'Three panes: history, today’s visit and prescription',
      'Templates, repeat last Rx and keyboard shortcuts',
      'Signed prescriptions printed or sent on WhatsApp',
    ],
    day: [
      { time: '9:00 AM', text: 'Open the queue; the critical BP patient is at the top' },
      { time: '9:04 AM', text: 'Review last visit and allergies on one screen' },
      { time: '9:06 AM', text: 'Pick the hypertension template, adjust, sign' },
      { time: '9:07 AM', text: 'Call the next token; the bill is already on the counter' },
    ],
  },
  {
    id: 'receptionist',
    name: 'Receptionist',
    headline: 'A front desk that keeps up with the rush',
    summary: 'Registration, tokens, appointments, billing and messages from one screen.',
    gets: [
      'Search by mobile, name or UHID with family on one number',
      'Tokens and 15-minute appointment slots',
      'Billing counter with UPI QR, card and part payments',
      'Message log with WhatsApp and SMS delivery status',
    ],
    day: [
      { time: '8:45 AM', text: 'Booked patients arrive; mark them in with one tap' },
      { time: '10:30 AM', text: 'Register a new family in under a minute each' },
      { time: '12:15 PM', text: 'Collect payments as each bill appears' },
      { time: '7:30 PM', text: 'Close the counter with the day-end report' },
    ],
  },
  {
    id: 'nurse',
    name: 'Nurse',
    headline: 'Vitals in seconds, warnings you can’t miss',
    summary: 'A simple queue view for recording vitals before each consultation.',
    gets: [
      'Queue showing who is waiting for vitals',
      'BP, pulse, temperature, SpO2, sugar, weight and height',
      'BMI worked out automatically',
      'Out-of-range warnings and critical flags',
    ],
    day: [
      { time: '9:00 AM', text: 'See arrived patients waiting for vitals' },
      { time: '9:02 AM', text: 'Enter BP 168/102; it flags critical in red' },
      { time: '9:03 AM', text: 'The patient moves to Ready for doctor' },
      { time: 'All day', text: 'Look up any patient’s past readings' },
    ],
  },
];
