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
  faq?: { q: string; a: string }[]; // shown as a FAQ list, with FAQPage JSON-LD
  related?: { label: string; href: string }[]; // internal links shown after the article
}

export const guides: Guide[] = [
  {
    slug: 'start-your-own-clinic',
    title: 'How to start your own clinic in India',
    short: 'Registrations, space, staff, money and software, in the order you need them.',
    description: 'A step-by-step guide to starting your own clinic in India: registration under your state\'s clinic law, biomedical waste, location, staff, costs and clinic software.',
    minutes: 10,
    updated: '2026-11-26',
    sections: [
      { h: 'First, a note', p: ['This guide gives the usual steps in plain language. It is not legal or tax advice. Clinic rules are made by each state and change from time to time, so check the current requirements with your state health department, your municipal office and a chartered accountant before you sign a lease or buy equipment.'] },
      { h: 'Step 1: decide what kind of clinic you are opening', p: ['Almost every later step depends on this. A consultation-only OPD for one doctor needs far less than a clinic with procedures, a lab, imaging or beds. Write down, before anything else:'], list: ['Your specialty, and whether you will do procedures in the clinic.', 'One doctor or several, and whether visiting consultants will use the room.', 'Walk-ins only, appointments only, or both.', 'Whether you will dispense medicines, collect samples for a lab, or have an X-ray or ultrasound machine. Each of these brings its own licence.'] },
      { h: 'Step 2: check your own registration', p: ['Every doctor who practises in the clinic needs a valid registration with the National Medical Commission or the State Medical Council (or the Dental Council for dentists, and the matching council for AYUSH practitioners). Keep a copy of each doctor\'s registration certificate and degree; the clinic registration will ask for them, and you must display your registration number on your board and prescriptions.'] },
      { h: 'Step 3: choose the location', p: ['A clinic\'s location decides most of its walk-in patients. Look at the streets around you before you look at the rent.'], list: ['Who lives and works within 2 to 3 km, and which clinics are already there.', 'Ground floor or a lift, a ramp for wheelchairs, and a place for patients to park or be dropped off.', 'A waiting area that fits your busiest hour, a consulting room with privacy, and a separate space for vitals or procedures if you need one.', 'Running water, a hand-wash basin in the consulting room, good ventilation and a toilet patients can use.', 'Whether the building\'s use (residential or commercial) allows a clinic. Ask before you sign; some registrations need proof of permitted use or an occupancy certificate.'] },
      { h: 'Step 4: register the clinic under your state\'s law', p: ['Most clinics in India must be registered as a clinical establishment before they start. Many states use the central Clinical Establishments (Registration and Regulation) Act, 2010; others have their own law. In Karnataka, for example, clinics register under the Karnataka Private Medical Establishments (KPME) Act, the registration must be shown on a board at the entrance, and Bengaluru authorities have fined and closed establishments that run without it.', 'Expect to submit the doctors\' registrations, proof of the premises (rent agreement or ownership), a floor plan, the list of services and staff, and the biomedical waste arrangement. The application and fee are usually online, and the district health office may inspect the clinic.'] },
      { h: 'Step 5: biomedical waste, before your first patient', p: ['Under the Bio-Medical Waste Management Rules, 2016, a clinic that produces medical waste (dressings, needles, swabs, expired medicines) must segregate it in colour-coded bins and hand it to an authorised Common Bio-medical Waste Treatment Facility (CBWTF). In practice:'], list: ['Sign an agreement with the CBWTF that serves your area; they collect on a fixed schedule.', 'Get authorisation from the State Pollution Control Board, if your state requires it for your clinic\'s size.', 'Keep the colour-coded bins, a sharps container and a simple log of what was handed over.', 'Train every staff member, including the cleaner, on which bin is which.'] },
      { h: 'Step 6: the other registrations', list: ['Trade licence or health licence from your municipal body (in Bengaluru, the city corporation), if your area requires one for clinics.', 'Shops and Establishments registration once you employ staff, under your state\'s law.', 'Fire safety clearance, mainly for larger premises or several floors. Small clinics usually still need extinguishers and a clear exit.', 'Drug licence if you run a pharmacy counter. Rules for a doctor supplying medicines to their own patients are different; ask your State Drugs Control Department what applies to you.', 'PC-PNDT registration if you will have an ultrasound machine, and AERB registration for X-ray equipment.', 'GST: most healthcare services by a clinic are exempt, but some items (for example cosmetic procedures or retail sales) may not be. Ask a CA whether you need to register.', 'Health Facility Registry (HFR) under the Ayushman Bharat Digital Mission. It is voluntary for most private clinics, but it lets your clinic link patients\' ABHA records.'] },
      { h: 'Step 7: staff', p: ['A one-doctor OPD can start with a receptionist who also takes vitals, and a part-time cleaner. As the OPD grows, add a nurse or assistant for vitals and dressings, so the receptionist can stay on the desk. Write down who does what at each step of a visit (register, token, vitals, consult, bill, follow-up) before the first day; it saves arguments later.'] },
      { h: 'Step 8: equipment and furniture', p: ['Buy for the patients you will see in the first year, not for the clinic you hope to have in five.'], list: ['Examination couch, BP monitor, thermometer, pulse oximeter, weighing scale and height scale, glucometer.', 'Basic emergency kit: oxygen, an Ambu bag and emergency drugs, and a written plan for which hospital you send emergencies to.', 'Specialty items (dental chair, physiotherapy equipment, slit lamp, ECG) only for the services you listed in Step 1.', 'A computer or tablet at the desk, a phone for the doctor, a printer and a reliable internet connection with a mobile hotspot as backup.'] },
      { h: 'Step 9: work out your costs and your break-even', p: ['Costs vary a great deal by city, specialty and the space you choose, so make your own list instead of trusting a single number. The main heads:'], list: ['One-time: rent deposit, interiors and signboard, furniture, medical equipment, computer and printer, registrations and fees (for example, Karnataka\'s published KPME processing fee for a consultation-only clinic has been ₹2,500).', 'Monthly: rent, staff salaries, electricity and internet, biomedical waste collection, consumables, clinic software, and marketing.', 'Break-even: divide your monthly costs by your consultation fee to get the paid visits you need each month. Then check whether that number is realistic for your street.'] },
      { h: 'Step 10: set up your clinic software before day one', p: ['The first weeks are when habits form. A clinic that starts on a paper register usually stays on it. Set up your software before the first patient, while the OPD is still quiet. Look for:'], list: ['Patient registration with a unique ID, so returning patients are found in seconds.', 'A token queue for walk-ins and online bookings, with a waiting-room display.', 'Prescriptions with your letterhead and registration number, in the patient\'s language, with diagnoses coded (ICD-10).', 'Bills and receipts, UPI payments and a day-end report.', 'WhatsApp reminders for appointments and follow-ups, so patients come back.', 'Consent and an audit log, so you meet the DPDP Act 2023 from the start, and a full export of your data whenever you want it.'] },
      { h: 'Step 11: tell people you are open', list: ['Create and verify your Google Business Profile with the right category, hours, phone and photos. Most patients find a new clinic on Google Maps.', 'A clear signboard with your name, qualifications, timings and registration details.', 'Tell nearby pharmacies, labs and other doctors; referrals bring steady patients.', 'Ask happy patients to leave a Google review. Never pay for reviews.', 'Keep doctor advertising within your medical council\'s rules.'] },
      { h: 'How OwnClinic helps', p: ['OwnClinic is clinic management software for Indian clinics. A new clinic can start on the free token-queue plan and add prescriptions, billing and WhatsApp reminders when it is ready.'], list: ['Registration, tokens, vitals, prescriptions, bills and follow-ups on one screen, for one doctor or many.', 'Prescriptions in English, Hindi, Tamil and more, with ICD-10 diagnoses.', 'WhatsApp reminders and follow-ups, with SMS as backup.', 'Consent, role-based access and an audit log for the DPDP Act, and data hosted in India.', 'Flat monthly price, 0% commission on bookings, and your data is always yours to export.'] },
    ],
    faq: [
      { q: 'What registration do I need to open a clinic in India?', a: 'Each practising doctor needs registration with the National Medical Commission or the State Medical Council. The clinic itself usually needs registration as a clinical establishment under your state\'s law, such as the Clinical Establishments Act, 2010 or a state act like Karnataka\'s KPME Act. Add biomedical waste arrangements, and a municipal trade licence where your city requires it.' },
      { q: 'Can a doctor open a clinic at home?', a: 'Often yes, if the space meets the registration standards (a separate consulting room, hygiene, waste handling) and local rules allow a clinic in that building. Check with your municipal office and the authority that registers clinics in your state before you start.' },
      { q: 'How much does it cost to open a small clinic in India?', a: 'It depends on the city, the space and your specialty. A consultation-only OPD in rented space costs far less than a clinic with procedures or imaging. List your one-time costs (deposit, interiors, equipment, registrations) and monthly costs (rent, staff, utilities, waste collection, software), then work out how many paid visits a month you need to break even.' },
      { q: 'Do I need GST registration for my clinic?', a: 'Most healthcare services provided by a clinic are exempt from GST, but some services and sales may not be, such as cosmetic procedures or a retail pharmacy. Ask a chartered accountant whether your clinic must register.' },
      { q: 'Do I need clinic software from day one?', a: 'You can start on paper, but it is easier to start on software while the OPD is quiet than to switch when it is busy. Software also helps with tokens, follow-up reminders and the consent and audit duties of the DPDP Act 2023.' },
    ],
    related: [
      { label: 'Clinic software for general physicians', href: '/for/general-medicine/' },
      { label: 'All specialties', href: '/for/' },
      { label: 'Clinic software pricing', href: '/pricing/' },
      { label: 'Going paperless without slowing down your OPD', href: '/guides/going-paperless/' },
      { label: 'The DPDP Act 2023 for clinics', href: '/guides/dpdp-for-clinics/' },
    ],
  },
  {
    slug: 'reduce-no-shows',
    title: 'How to reduce no-shows at your clinic',
    short: 'Reminders, easy rescheduling and follow-up dates set before the patient leaves.',
    description: 'Practical ways for Indian clinics to cut missed appointments and follow-ups: WhatsApp reminders, one-tap rescheduling, follow-up dates and a simple weekly check.',
    minutes: 8,
    updated: '2026-11-26',
    sections: [
      { h: 'Why patients miss visits', p: ['Most patients don\'t skip on purpose. They forget, their plans change and they find it awkward to call, or they feel better and think the review isn\'t needed. Each one has a simple fix.'] },
      { h: '1. Remind them where they already read messages', p: ['In India that is WhatsApp. A reminder 24 hours before, in the patient\'s own language, with the time, the doctor and the clinic\'s address, is the single biggest lever. Keep SMS as the fallback for patients without WhatsApp.'] },
      { h: '2. Make it easy to move the visit, not just to skip it', p: ['If changing the time means calling the clinic during OPD hours, many patients simply don\'t come. A link in the confirmation that lets them move or cancel turns a no-show into a free slot you can give to someone else.'] },
      { h: '3. Set the follow-up date before the patient leaves', p: ['"Come back after a week" is easy to forget. A date on the prescription, plus a reminder the day before, is not. Chronic patients (diabetes, blood pressure, thyroid) benefit most.'] },
      { h: '4. Confirm the booking straight away', p: ['A booking the patient never sees confirmed feels optional. Send a confirmation the moment the appointment is made, with the date, time, doctor and a map link. Patients who booked for someone else (a parent, a child) should get it on the number they gave, so the right person remembers.'] },
      { h: '5. Keep a short waiting list', p: ['Some patients will always cancel late. Keep a list of patients who asked for an earlier slot, and offer a freed slot to them first. A slot filled on the same day is worth as much as a no-show prevented.'] },
      { h: '6. Make reviews part of the treatment, not an extra visit', p: ['Patients skip reviews when they think the review is only for the doctor. Tell them why it matters ("we will check your sugar and adjust the dose"), write it on the prescription, and remind them the day before. Chronic patients who understand the reason come back far more often.'] },
      { h: '7. Call the patients who still miss', p: ['A short call from the front desk the day after a missed follow-up brings many patients back, and shows that the clinic cares. Keep the call simple: ask if they are well, and offer two times to choose from.'] },
      { h: 'Look at the numbers once a week', list: ['How many booked patients didn\'t come?', 'Which days and times have the most no-shows?', 'Which follow-ups were missed, and has anyone called those patients?', 'Did the reminders actually reach patients (delivered, not just sent)?'] },
      { h: 'Rules that backfire', list: ['Charging a no-show fee in a small neighbourhood clinic: it often loses the patient for good.', 'Overbooking every slot "because someone will not come": the waiting room fills up on the days everyone does.', 'Reminders at night or more than twice: patients mute the clinic\'s number.'] },
      { h: 'How OwnClinic helps', list: ['WhatsApp confirmation and a reminder 24 hours before, in the patient\'s language, with SMS if WhatsApp fails.', 'A link in every online-booking confirmation to move or cancel.', 'Follow-up chips on the consultation screen (1 week, 1 month, 6 months and more) that set the date in one tap, with a WhatsApp reminder on the Pro plan and above.', 'Every message and its delivery status in the message log.'] },
    ],
    faq: [
      { q: 'What is a normal no-show rate for a clinic in India?', a: 'It varies a lot by specialty, city and how far ahead patients book. Instead of comparing with others, measure your own rate every week and watch whether it falls after you add reminders and confirmations.' },
      { q: 'When should a clinic send appointment reminders?', a: 'A confirmation as soon as the booking is made, and a reminder about 24 hours before. For early-morning slots, a reminder the evening before works better than one on the same morning.' },
      { q: 'Are WhatsApp reminders better than SMS?', a: 'Most patients in India read WhatsApp more often than SMS, so WhatsApp first with SMS as a fallback reaches the most people. The patient must agree to receive messages.' },
      { q: 'Should I charge patients for missed appointments?', a: 'Most small clinics find that a fee drives patients away. Reminders, easy rescheduling and a short waiting list usually recover more visits than a penalty.' },
    ],
    related: [
      { label: 'Running an OPD token queue that patients trust', href: '/guides/opd-token-queue/' },
      { label: 'Clinic software features: reminders and follow-ups', href: '/features/' },
      { label: 'Clinic software for general physicians', href: '/for/general-medicine/' },
    ],
  },
  {
    slug: 'opd-token-queue',
    title: 'Running an OPD token queue that patients trust',
    short: 'Fair order, visible progress and a desk that isn\'t asked "how long?" all day.',
    description: 'How to run a fair, calm OPD token queue in an Indian clinic: one token rule, walk-ins and appointments together, a waiting-room display and a live queue link.',
    minutes: 8,
    updated: '2026-11-26',
    sections: [
      { h: 'What patients want from a queue', p: ['They want to know it is fair, how many are ahead of them, and roughly when to come back. When they can\'t see that, they ask the desk, again and again.'] },
      { h: 'One rule for everyone', p: ['Decide how booked patients and walk-ins mix, write it on a board, and stick to it. A common rule: booked patients are seen at their time if they arrive on time; walk-ins fill the gaps in token order. Emergencies go first, and the desk says so.'] },
      { h: 'Make the queue visible', list: ['A screen in the waiting room that shows the current token and the next few.', 'A link patients can open on their phone, so they can wait outside or at home.', 'Patient names kept off public screens; tokens are enough.'] },
      { h: 'Keep the desk and the doctor in step', p: ['The desk should see when the doctor calls the next patient, and the doctor should see who is waiting and who has had vitals done. A shared queue on screen replaces shouting across the corridor.'] },
      { h: 'Give each doctor their own token series', p: ['In a polyclinic, one token number for the whole clinic confuses everyone. Give each doctor a prefix (A-01 for one doctor, B-01 for the next), so patients know which room they are waiting for and each doctor\'s queue starts at 1 every day.'] },
      { h: 'Plan for the peak hour', list: ['Find your busiest hour from last month\'s register and put an extra person on the desk for it.', 'Take vitals while patients wait, so the doctor\'s time goes to the consultation.', 'Ask returning patients to book a slot, so walk-ins do not all arrive at 6 pm.', 'Show an honest waiting time; a longer number that is true calms people more than a short one that is wrong.'] },
      { h: 'Handle the awkward cases the same way every time', list: ['Late booked patients: they join the walk-in order, and the desk says so politely.', 'Reports-only visits: give them a separate short token series or a fixed time so they do not wait an hour for two minutes.', 'Elderly and very sick patients: the doctor can call them out of turn, and the board shows it as a priority call, not queue-jumping.', 'Patients who step out: keep their token for a few calls, then move it to the end.'] },
      { h: 'What to measure', list: ['Average wait from arrival to consultation, by day and hour.', 'How many patients left without being seen.', 'How long each consultation takes on average, so you can plan sessions.'] },
      { h: 'How OwnClinic helps', list: ['Token issued at registration or check-in, for walk-ins and online bookings alike.', 'Waiting-room TV display with tokens only, no names.', 'Live queue link for patients on the Pro plan and above.', 'The doctor\'s queue shows vitals done, waiting and in consultation.', 'Solo doctors can register, issue a token and start the consultation from one screen.'] },
    ],
    faq: [
      { q: 'What is an OPD token system?', a: 'Each patient gets a numbered token when they arrive or check in, and is seen in token order. A screen or announcement shows the current token, so patients know where they are in the queue without asking the desk.' },
      { q: 'How do I mix appointments and walk-ins in one queue?', a: 'Pick one rule and display it. A common one: booked patients are seen at their time if they arrive on time, and walk-ins fill the gaps in token order. Emergencies always go first.' },
      { q: 'Should the waiting-room screen show patient names?', a: 'No. Show token numbers only. Names on a public screen expose personal data, which the DPDP Act 2023 expects clinics to protect.' },
      { q: 'Can patients see the queue on their phone?', a: 'Yes, with a live queue link. Patients can then wait outside, in their car or at home and come back when their turn is near.' },
    ],
    related: [
      { label: 'How to reduce no-shows at your clinic', href: '/guides/reduce-no-shows/' },
      { label: 'The waiting-room TV and live queue in OwnClinic', href: '/features/' },
      { label: 'Clinic software in Bengaluru', href: '/clinic-software-bangalore/' },
    ],
  },
  {
    slug: 'dpdp-for-clinics',
    title: 'The DPDP Act 2023: what it means for your clinic',
    short: 'Consent, purpose, security and patient rights, in plain language.',
    description: 'A plain-language guide to India\'s Digital Personal Data Protection Act 2023 for clinics: who is the Data Fiduciary, consent, security, breaches and patient rights.',
    minutes: 10,
    updated: '2026-11-26',
    sections: [
      { h: 'First, a note', p: ['This guide explains the main ideas in plain language. It is not legal advice. The Digital Personal Data Protection Rules, 2025 phase in many duties over time, so check the current dates and your own situation with a lawyer or adviser.'] },
      { h: 'Your clinic is the Data Fiduciary', p: ['Under the Act, the clinic decides why and how patient data is used, so the clinic is the Data Fiduciary. A software provider that stores and processes data on the clinic\'s instructions is a Data Processor. The duties sit with the clinic, and the clinic should have a contract with its processor.'] },
      { h: 'Consent and notice', p: ['Personal data should be collected for a clear purpose, with the person\'s consent or another ground the Act allows, and with a notice that says what is collected and why. Patients can withdraw consent; withdrawing it should be as easy as giving it.'] },
      { h: 'Collect only what you need, and keep it safe', list: ['Ask only for details you use for care, billing or follow-up.', 'Give staff access only to what their job needs.', 'Keep a record of who viewed or changed a patient record.', 'Protect devices and logins; don\'t share passwords at the desk.'] },
      { h: 'Breaches', p: ['If personal data is exposed, the Act expects the Data Protection Board and the affected people to be told. Know in advance who in your clinic decides what to do, and make sure your software provider will tell you quickly.'] },
      { h: 'Patient rights', list: ['To know what data you hold about them.', 'To have it corrected or completed.', 'To have it erased when it is no longer needed, subject to the records you must keep by law.', 'To have a way to raise a grievance with you.'] },
      { h: 'Children and patients who cannot consent', p: ['The Act treats anyone under 18 as a child. For children, and for adults who cannot decide for themselves, consent comes from a parent or lawful guardian, and the clinic should record who gave it. Paediatric and family clinics should make this part of registration, not an afterthought.'] },
      { h: 'Penalties', p: ['The Act allows the Data Protection Board to impose large financial penalties, with the highest amounts for failing to take reasonable security safeguards and for not reporting a breach. The exact amounts depend on the breach and are set out in the Act\'s schedule. For a small clinic, the practical lesson is simple: protect logins and devices, and know what to do if something goes wrong.'] },
      { h: 'A one-page checklist for your clinic', list: ['A short privacy notice at the front desk and on your booking page, in the languages your patients read.', 'Consent recorded at registration, with the purposes (treatment, WhatsApp reminders) the patient agreed to.', 'Every staff member has their own login; no shared passwords.', 'Phones and computers with screen locks; no patient lists on personal WhatsApp groups.', 'A written note of who decides what to do in a breach, and how to reach your software provider.', 'A Data Processing Agreement with every company that stores patient data for you.', 'A simple way for patients to ask for their records or raise a complaint.'] },
      { h: 'Records you still have to keep', p: ['Erasure rights do not override record-keeping duties under other laws and medical council rules. Keep medical records for the period your rules require, and erase or anonymise them after that, unless there is a reason to keep them longer.'] },
      { h: 'How OwnClinic helps', list: ['Consent recorded with a time stamp at registration; online bookings record the patient\'s own consent.', 'Role-based access: each staff member sees only what their role allows.', 'An audit log of every view and change of a patient record.', 'Data hosted in India, and a full export of your data at any time.', 'A Data Processing Agreement that sets out our duties as your processor.'] },
    ],
    faq: [
      { q: 'Does the DPDP Act apply to small clinics?', a: 'Yes. The Act applies to digital personal data, including patient records kept in software or scanned from paper. There is no blanket exemption for small clinics, though the Rules phase in many duties over time. Check the current position with an adviser.' },
      { q: 'Is a clinic a Data Fiduciary or a Data Processor?', a: 'The clinic decides why and how patient data is used, so it is the Data Fiduciary. A software company that stores the data on the clinic\'s instructions is a Data Processor.' },
      { q: 'Do I need patient consent to send WhatsApp reminders?', a: 'Treat reminders as a separate purpose from treatment and ask for consent to them at registration. Patients should be able to withdraw that consent easily.' },
      { q: 'Can I share patient data on WhatsApp groups with staff?', a: 'Avoid it. Personal WhatsApp groups are hard to control and to clean up when staff leave. Use your clinic software, where access depends on each person\'s role and every view is logged.' },
    ],
    related: [
      { label: 'OwnClinic data protection', href: '/data-protection/' },
      { label: 'Data processing agreement', href: '/data-processing/' },
      { label: 'How to start your own clinic in India', href: '/guides/start-your-own-clinic/' },
    ],
  },
  {
    slug: 'going-paperless',
    title: 'Going paperless without slowing down your OPD',
    short: 'Start with the queue, then prescriptions, then billing. One step at a time.',
    description: 'A step-by-step plan for Indian clinics moving from paper registers and handwritten prescriptions to software, without slowing down the OPD.',
    minutes: 8,
    updated: '2026-11-26',
    sections: [
      { h: 'Don\'t switch everything on day one', p: ['Clinics that try to change the register, the queue, prescriptions and billing in one go often give up in a week. Change one thing at a time, starting with what hurts most.'] },
      { h: 'Week 1: the queue', p: ['Register patients and issue tokens. Doctors keep writing on paper. The waiting room calms down and the desk learns the system.'] },
      { h: 'Weeks 2 to 3: prescriptions', p: ['Set up prescription templates for the 10 to 15 things you see most. Most visits then take a few taps. Doctors who prefer it can start with returning patients only.'] },
      { h: 'Week 4: billing and reminders', p: ['Bills come from the signed prescription and the tariff, with GST lines and a UPI QR. Turn on follow-up reminders and check the day-end report.'] },
      { h: 'Before you start: three decisions', list: ['Who is the "owner" of the software at the clinic: one person the staff ask first.', 'Which device sits at the desk and which in the consulting room. A laptop or tablet for the doctor, a computer for the desk, and a printer.', 'What you will do on the first day the internet goes down. A printed list of the day\'s patients and a paper pad are enough.'] },
      { h: 'Get the staff on board', p: ['The front desk decides whether the change works. Show them what gets easier for them: no register to search, fewer "how long?" questions, a day-end total in one click. Train them on a quiet afternoon, not in the middle of OPD, and let them practise with made-up patients first.'] },
      { h: 'Moving old patients in', p: ['You do not need to type in the whole register. Register returning patients the next time they come; it takes under a minute. After a few months, most of your regular patients are in the system on their own. If you already keep a list in a spreadsheet, ask us on the onboarding call whether it can be imported.'] },
      { h: 'Signs it is working', list: ['The desk finds a returning patient in seconds by mobile number.', 'The waiting room is calmer at peak hour.', 'Prescriptions are readable, and patients get them on WhatsApp.', 'The day-end total matches the cash and UPI collected.', 'Fewer patients miss their follow-up.'] },
      { h: 'What to keep on paper for now', list: ['Old registers: keep them for the period your records rules require.', 'A printed backup prescription pad, for power or internet cuts.'] },
      { h: 'How OwnClinic helps', list: ['A free plan for the token queue alone, so you can start without paying.', 'Templates and "repeat last prescription" to keep typing low.', 'An onboarding call where we set up your doctors, tariff and letterhead with you, and train your staff.'] },
    ],
    faq: [
      { q: 'How long does it take to make a clinic paperless?', a: 'Most clinics can move the queue in the first week, prescriptions in the next two, and billing by the end of the first month. Going step by step keeps the OPD running at normal speed.' },
      { q: 'Do I have to enter all my old patient records?', a: 'No. Register returning patients when they next visit. Keep the old registers for the period your record-keeping rules require.' },
      { q: 'Will typing prescriptions slow the doctor down?', a: 'Not for long. Templates for the conditions you see most, favourite medicines and "repeat last prescription" make most visits a few taps. Doctors often start with returning patients only.' },
      { q: 'What if the internet goes down?', a: 'Keep a printed list of the day\'s patients and a paper prescription pad as a backup, and enter the visits once the connection is back.' },
    ],
    related: [
      { label: 'OwnClinic vs a paper register', href: '/compare/paper-register/' },
      { label: 'Clinic software pricing', href: '/pricing/' },
      { label: 'How to start your own clinic in India', href: '/guides/start-your-own-clinic/' },
    ],
  },
];

export const guideBySlug = new Map(guides.map((g) => [g.slug, g]));
