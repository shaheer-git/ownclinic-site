// Guides: practical, plain-language articles for clinic owners. They describe good practice and how
// OwnClinic helps; they are not legal or medical advice, and the DPDP guide says so.

export interface GuideSection { h: string; p?: string[]; list?: string[] }
export interface Guide {
  slug: string;
  title: string;
  short: string;
  description: string;
  minutes: number;
  updated: string; // ISO date
  sections: GuideSection[];
}

export const guides: Guide[] = [
  {
    slug: 'reduce-no-shows',
    title: 'How to reduce no-shows at your clinic',
    short: 'Reminders, easy rescheduling and follow-up dates set before the patient leaves.',
    description: 'Practical ways for Indian clinics to cut missed appointments and follow-ups: WhatsApp reminders, one-tap rescheduling, follow-up dates and a simple weekly check.',
    minutes: 5,
    updated: '2026-11-05',
    sections: [
      { h: 'Why patients miss visits', p: ['Most patients don\'t skip on purpose. They forget, their plans change and they find it awkward to call, or they feel better and think the review isn\'t needed. Each one has a simple fix.'] },
      { h: '1. Remind them where they already read messages', p: ['In India that is WhatsApp. A reminder 24 hours before, in the patient\'s own language, with the time, the doctor and the clinic\'s address, is the single biggest lever. Keep SMS as the fallback for patients without WhatsApp.'] },
      { h: '2. Make it easy to move the visit, not just to skip it', p: ['If changing the time means calling the clinic during OPD hours, many patients simply don\'t come. A link in the confirmation that lets them move or cancel turns a no-show into a free slot you can give to someone else.'] },
      { h: '3. Set the follow-up date before the patient leaves', p: ['"Come back after a week" is easy to forget. A date on the prescription, plus a reminder the day before, is not. Chronic patients (diabetes, blood pressure, thyroid) benefit most.'] },
      { h: '4. Look at the numbers once a week', list: ['How many booked patients didn\'t come?', 'Which days and times have the most no-shows?', 'Which follow-ups were missed, and has anyone called those patients?'] },
      { h: 'How OwnClinic helps', list: ['WhatsApp confirmation and a reminder 24 hours before, in the patient\'s language, with SMS if WhatsApp fails.', 'A link in every online-booking confirmation to move or cancel.', 'Follow-up chips on the consultation screen (1 week, 1 month, 6 months and more) that set the date in one tap, with a WhatsApp reminder on the Pro plan and above.', 'Every message and its delivery status in the message log.'] },
    ],
  },
  {
    slug: 'opd-token-queue',
    title: 'Running an OPD token queue that patients trust',
    short: 'Fair order, visible progress and a desk that isn\'t asked "how long?" all day.',
    description: 'How to run a fair, calm OPD token queue in an Indian clinic: one token rule, walk-ins and appointments together, a waiting-room display and a live queue link.',
    minutes: 6,
    updated: '2026-11-05',
    sections: [
      { h: 'What patients want from a queue', p: ['They want to know it is fair, how many are ahead of them, and roughly when to come back. When they can\'t see that, they ask the desk, again and again.'] },
      { h: 'One rule for everyone', p: ['Decide how booked patients and walk-ins mix, write it on a board, and stick to it. A common rule: booked patients are seen at their time if they arrive on time; walk-ins fill the gaps in token order. Emergencies go first, and the desk says so.'] },
      { h: 'Make the queue visible', list: ['A screen in the waiting room that shows the current token and the next few.', 'A link patients can open on their phone, so they can wait outside or at home.', 'Patient names kept off public screens; tokens are enough.'] },
      { h: 'Keep the desk and the doctor in step', p: ['The desk should see when the doctor calls the next patient, and the doctor should see who is waiting and who has had vitals done. A shared queue on screen replaces shouting across the corridor.'] },
      { h: 'How OwnClinic helps', list: ['Token issued at registration or check-in, for walk-ins and online bookings alike.', 'Waiting-room TV display with tokens only, no names.', 'Live queue link for patients on the Pro plan and above.', 'The doctor\'s queue shows vitals done, waiting and in consultation.', 'Solo doctors can register, issue a token and start the consultation from one screen.'] },
    ],
  },
  {
    slug: 'dpdp-for-clinics',
    title: 'The DPDP Act 2023: what it means for your clinic',
    short: 'Consent, purpose, security and patient rights, in plain language.',
    description: 'A plain-language guide to India\'s Digital Personal Data Protection Act 2023 for clinics: who is the Data Fiduciary, consent, security, breaches and patient rights.',
    minutes: 7,
    updated: '2026-11-05',
    sections: [
      { h: 'First, a note', p: ['This guide explains the main ideas in plain language. It is not legal advice. The Digital Personal Data Protection Rules, 2025 phase in many duties over time, so check the current dates and your own situation with a lawyer or adviser.'] },
      { h: 'Your clinic is the Data Fiduciary', p: ['Under the Act, the clinic decides why and how patient data is used, so the clinic is the Data Fiduciary. A software provider that stores and processes data on the clinic\'s instructions is a Data Processor. The duties sit with the clinic, and the clinic should have a contract with its processor.'] },
      { h: 'Consent and notice', p: ['Personal data should be collected for a clear purpose, with the person\'s consent or another ground the Act allows, and with a notice that says what is collected and why. Patients can withdraw consent; withdrawing it should be as easy as giving it.'] },
      { h: 'Collect only what you need, and keep it safe', list: ['Ask only for details you use for care, billing or follow-up.', 'Give staff access only to what their job needs.', 'Keep a record of who viewed or changed a patient record.', 'Protect devices and logins; don\'t share passwords at the desk.'] },
      { h: 'Breaches', p: ['If personal data is exposed, the Act expects the Data Protection Board and the affected people to be told. Know in advance who in your clinic decides what to do, and make sure your software provider will tell you quickly.'] },
      { h: 'Patient rights', list: ['To know what data you hold about them.', 'To have it corrected or completed.', 'To have it erased when it is no longer needed, subject to the records you must keep by law.', 'To have a way to raise a grievance with you.'] },
      { h: 'How OwnClinic helps', list: ['Consent recorded with a time stamp at registration; online bookings record the patient\'s own consent.', 'Role-based access: each staff member sees only what their role allows.', 'An audit log of every view and change of a patient record.', 'Data hosted in India, and a full export of your data at any time.', 'A Data Processing Agreement that sets out our duties as your processor.'] },
    ],
  },
  {
    slug: 'going-paperless',
    title: 'Going paperless without slowing down your OPD',
    short: 'Start with the queue, then prescriptions, then billing. One step at a time.',
    description: 'A step-by-step plan for Indian clinics moving from paper registers and handwritten prescriptions to software, without slowing down the OPD.',
    minutes: 5,
    updated: '2026-11-05',
    sections: [
      { h: 'Don\'t switch everything on day one', p: ['Clinics that try to change the register, the queue, prescriptions and billing in one go often give up in a week. Change one thing at a time, starting with what hurts most.'] },
      { h: 'Week 1: the queue', p: ['Register patients and issue tokens. Doctors keep writing on paper. The waiting room calms down and the desk learns the system.'] },
      { h: 'Weeks 2 to 3: prescriptions', p: ['Set up prescription templates for the 10 to 15 things you see most. Most visits then take a few taps. Doctors who prefer it can start with returning patients only.'] },
      { h: 'Week 4: billing and reminders', p: ['Bills come from the signed prescription and the tariff, with GST lines and a UPI QR. Turn on follow-up reminders and check the day-end report.'] },
      { h: 'What to keep on paper for now', list: ['Old registers: keep them for the period your records rules require.', 'A printed backup prescription pad, for power or internet cuts.'] },
      { h: 'How OwnClinic helps', list: ['A free plan for the token queue alone, so you can start without paying.', 'Templates and "repeat last prescription" to keep typing low.', 'An onboarding call where we set up your doctors, tariff and letterhead with you, and train your staff.'] },
    ],
  },
];

export const guideBySlug = new Map(guides.map((g) => [g.slug, g]));
