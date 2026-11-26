// Real OwnClinic screens, taken from the demo clinic with fictional patients only (never real patient data).
// Files live in public/screens/. Retake them when a screen changes noticeably.

export interface Screen {
  src: string;
  width: number;
  height: number;
  alt: string; // what the image shows, for screen readers and Google Images
  caption: string;
}

export const screens: Screen[] = [
  {
    src: '/screens/queue.webp', width: 1120, height: 570,
    alt: 'OwnClinic OPD queue board showing patients by status: arrived, in consult and completed, each with a token number',
    caption: 'The OPD queue: every token from arrival to completed, updated live for the desk, nurse and doctor.',
  },
  {
    src: '/screens/front-desk.webp', width: 1120, height: 570,
    alt: 'OwnClinic front desk screen with patient search, recently registered patients and their tokens',
    caption: 'Front desk: find a patient by mobile, UHID or name, register them and issue a token.',
  },
  {
    src: '/screens/consultation.webp', width: 1120, height: 570,
    alt: 'OwnClinic consultation screen with vitals, complaint chips and a prescription with Tamil instructions',
    caption: 'Consultation: vitals, complaints in a tap, and a prescription the doctor writes in seconds.',
  },
  {
    src: '/screens/prescription-tamil.webp', width: 620, height: 600,
    alt: 'Signed OwnClinic e-prescription in Tamil with ICD-10 diagnoses, medicines, tests and advice',
    caption: 'The prescription in the patient\'s language (here Tamil), with ICD-10 diagnoses.',
  },
  {
    src: '/screens/bill.webp', width: 1120, height: 560,
    alt: 'OwnClinic billing screen with a consultation bill, SAC code, GST status and collect payment button',
    caption: 'Billing: the bill is ready when the prescription is signed, with GST lines and payment.',
  },
  {
    src: '/screens/waiting-room-tv.webp', width: 452, height: 590,
    alt: 'OwnClinic waiting-room TV display showing the token now being served and the next tokens, with no patient names',
    caption: 'Waiting-room TV: tokens only, never patient names.',
  },
];
