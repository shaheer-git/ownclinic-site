// "By specialty" pages. Every chip, test and starter service below is what the app ships (app ADR-024):
// the consultation packs in frontend/src/modules/consultation/packs/ and the starter tariff in
// backend/app/Modules/Billing/Support/SpecialtyTariffs.php. Change them together.
// "later" lists specialty panels that are planned, not built: the site must call them coming, never live.

export interface Specialty {
  slug: string; // the app's specialty code
  name: string;
  short: string; // card text on /for/
  description: string; // meta description
  intro: string;
  complaints: string[];
  tests: string[];
  followUps: string;
  tariff: { name: string; rupees: number }[];
  dayNotes: string[]; // how a day runs for this kind of clinic
  later: string[];
  faq: { q: string; a: string }[];
}

export const specialties: Specialty[] = [
  {
    slug: 'general-medicine',
    name: 'General Medicine',
    short: 'Busy walk-in OPDs: tokens, quick prescriptions, follow-up reminders.',
    description: 'Clinic software for general physicians and family doctors in India: token queue, vitals, prescriptions in under a minute, GST billing and WhatsApp follow-ups.',
    intro: 'A general OPD sees many walk-ins in a short time. OwnClinic keeps the waiting room calm with tokens and a live queue, and lets the doctor write a clear prescription with a few taps.',
    complaints: ['Fever', 'Cough', 'Sore throat', 'Headache', 'Body ache', 'Breathlessness', 'Abdominal pain', 'Burning micturition'],
    tests: ['Complete blood count', 'Fasting blood sugar', 'HbA1c', 'Lipid profile', 'TSH', 'ECG', 'Chest X-ray', 'Dengue NS1 antigen'],
    followUps: '3 days, 5 days, 1 week, 2 weeks, 1 month or 3 months',
    tariff: [],
    dayNotes: [
      'The front desk registers the patient once and issues a token. Patients see their turn on the waiting-room TV and, from the Pro plan, on their phone.',
      'Vitals go in with LOINC codes and the right units, so BP and sugar trends build up visit by visit.',
      'The doctor picks complaints, diagnosis (ICD-10), medicines and advice, then signs. The patient gets the prescription on WhatsApp.',
      'Chronic patients (diabetes, BP, thyroid) get a WhatsApp reminder before their next visit.',
    ],
    later: ['Chronic-care charts for sugar and BP over time'],
    faq: [
      { q: 'Can I keep my own favourite medicines?', a: 'Yes. Save a prescription as a template and use it again, or repeat the last prescription for a returning patient with one tap.' },
      { q: 'Do patients need an app?', a: 'No. Reminders, prescriptions and the live queue link arrive on WhatsApp, with SMS as a fallback.' },
    ],
  },
  {
    slug: 'dental',
    name: 'Dental',
    short: 'Multi-sitting treatment, 6-month recalls and procedure billing.',
    description: 'Dental clinic software for India: appointments, treatment sittings, 6-month recall reminders on WhatsApp, procedure billing with GST and a dental starter tariff.',
    intro: 'Dental work runs over several sittings and patients come back every six months. OwnClinic books the sittings, reminds patients on WhatsApp and bills each procedure.',
    complaints: ['Toothache', 'Tooth sensitivity', 'Bleeding gums', 'Broken tooth', 'Loose tooth', 'Mouth ulcer', 'Jaw pain', 'Routine check-up'],
    tests: ['Dental X-ray (IOPA)', 'OPG (panoramic X-ray)', 'Random blood sugar', 'Complete blood count'],
    followUps: '1 week, 2 weeks, 1 month or a 6-month recall',
    tariff: [
      { name: 'Scaling and polishing', rupees: 1000 },
      { name: 'Tooth extraction', rupees: 800 },
      { name: 'Composite filling', rupees: 1200 },
      { name: 'Root canal treatment (per sitting)', rupees: 2500 },
      { name: 'Dental X-ray (IOPA)', rupees: 300 },
    ],
    dayNotes: [
      'Patients book a time online or by phone. Each sitting is its own appointment.',
      'The dentist picks the complaint and advice chips (brush twice, salt-water rinse, soft food) and signs the prescription.',
      'Procedures go on the bill from the tariff. Each one can be edited to your own rate.',
      'The 6-month recall is one tap at the end of the visit, and the patient gets a WhatsApp reminder before it.',
    ],
    later: ['Tooth chart with treatment marked per tooth', 'Treatment plans with stages and estimates'],
    faq: [
      { q: 'Is there a tooth chart?', a: 'Not yet. The dental pack today covers complaints, tests, advice, recalls and the procedure tariff. The tooth chart is planned and will be added to the same consultation screen.' },
      { q: 'Can I charge per sitting for a root canal?', a: 'Yes. The starter tariff has a per-sitting root canal item. Add it to each sitting\'s bill, or change it to your own package.' },
    ],
  },
  {
    slug: 'dermatology',
    name: 'Dermatology',
    short: 'Skin and hair OPDs with procedures billed by session.',
    description: 'Dermatology clinic software for India: skin and hair complaints, procedure sessions such as peels, GST billing, WhatsApp follow-ups and prescriptions in five languages.',
    intro: 'Skin clinics mix quick consultations with procedures done in sessions. OwnClinic handles both: the consultation, the session bill and the reminder for the next session.',
    complaints: ['Itching', 'Rash', 'Acne', 'Hair fall', 'Pigmentation', 'Dandruff', 'Fungal infection', 'Warts'],
    tests: ['KOH mount', 'Complete blood count', 'TSH', 'Serum ferritin'],
    followUps: '2 weeks, 1 month or 3 months',
    tariff: [
      { name: 'Patch test', rupees: 800 },
      { name: 'Chemical peel (per session)', rupees: 2000 },
      { name: 'Cryotherapy (per lesion)', rupees: 500 },
      { name: 'Skin biopsy', rupees: 1500 },
    ],
    dayNotes: [
      'Consultation and procedures sit on the same visit and the same bill.',
      'Advice chips cover sunscreen, mild soap and not scratching, in the patient\'s language.',
      'The next session goes in as a follow-up, so the WhatsApp reminder goes out on its own.',
    ],
    later: ['Before-and-after photos with the patient\'s consent', 'Session courses (for example 6 peels) tracked as a package'],
    faq: [
      { q: 'Can I store clinical photos?', a: 'Not yet. Photos need careful consent and storage rules, so they are planned for a later release.' },
      { q: 'Are cosmetic procedures taxed differently?', a: 'You set the GST rate on each tariff item. The starter items are GST-exempt healthcare services; change any item that your accountant says is taxable.' },
    ],
  },
  {
    slug: 'physiotherapy',
    name: 'Physiotherapy',
    short: 'Session packages, home visits and regular reminders.',
    description: 'Physiotherapy clinic software for India: session booking, 10-session packages, home visits, GST billing and WhatsApp reminders so patients don\'t miss sessions.',
    intro: 'Physiotherapy works only if patients keep coming. OwnClinic books the sessions, sends the reminders and bills single sessions or packages.',
    complaints: ['Neck pain', 'Low back pain', 'Knee pain', 'Shoulder stiffness', 'Sports injury', 'Post-surgery rehab', 'Sciatica', 'Heel pain'],
    tests: ['X-ray of the affected part', 'MRI of the affected part', 'Serum uric acid'],
    followUps: '2 days, 1 week, 2 weeks or 1 month',
    tariff: [
      { name: 'Physiotherapy session', rupees: 500 },
      { name: 'Physiotherapy package (10 sessions)', rupees: 4500 },
      { name: 'Home visit session', rupees: 800 },
    ],
    dayNotes: [
      'The first visit is a consultation, with advice chips for daily exercises, hot packs and posture.',
      'Each session is an appointment, and patients get a WhatsApp reminder the day before.',
      'Bill a single session, a home visit or a 10-session package from the tariff.',
    ],
    later: ['Session counter on a package (for example 4 of 10 used)', 'Booking a series of sessions in one go'],
    faq: [
      { q: 'Does it count sessions used in a package?', a: 'Not yet. Today you bill the package once and book each session as an appointment. A session counter is planned.' },
    ],
  },
  {
    slug: 'orthopaedics',
    name: 'Orthopaedics',
    short: 'Fracture follow-ups, X-ray orders and procedure billing.',
    description: 'Orthopaedic clinic software for India: fracture and post-operative follow-ups, X-ray and lab orders, cast and injection billing, WhatsApp reminders.',
    intro: 'Orthopaedic OPDs have many review visits after fractures and surgery. OwnClinic sets the review date and reminds the patient, so reviews are not missed.',
    complaints: ['Joint pain', 'Back pain', 'Fracture follow-up', 'Swelling', 'Stiffness', 'Post-operative review', 'Sprain', 'Fall injury'],
    tests: ['X-ray of the affected part', 'ESR', 'CRP', 'Serum uric acid', 'RA factor'],
    followUps: '1 week, 2 weeks, 1 month or 3 months',
    tariff: [
      { name: 'Plaster of Paris cast', rupees: 1500 },
      { name: 'Joint injection', rupees: 1000 },
      { name: 'Suture removal', rupees: 200 },
      { name: 'Splint application', rupees: 500 },
    ],
    dayNotes: [
      'Investigations print on the prescription, so the patient takes one sheet to the lab or X-ray centre.',
      'Casts, splints and injections are billed from the tariff.',
      'The review date is set at the end of the visit and the WhatsApp reminder follows.',
    ],
    later: ['Uploading X-ray images and reports to the patient record'],
    faq: [
      { q: 'Can I attach X-ray images?', a: 'Not yet. Uploading reports and images is planned. For now, note the findings in the consultation.' },
    ],
  },
  {
    slug: 'ophthalmology',
    name: 'Eye (Ophthalmology)',
    short: 'Refraction, yearly eye checks and diabetic eye reviews.',
    description: 'Eye clinic software for India: refraction and fundus billing, yearly eye-check recalls, diabetic eye reviews and WhatsApp reminders.',
    intro: 'Eye clinics see many patients once a year, and diabetic patients need regular eye reviews. OwnClinic remembers the recall for you.',
    complaints: ['Blurred vision', 'Red eye', 'Watering', 'Itching eyes', 'Eye pain', 'Headache while reading', 'Floaters', 'Routine eye check'],
    tests: ['Refraction', 'Intraocular pressure', 'Fundus examination', 'Fasting blood sugar', 'HbA1c'],
    followUps: '1 week, 1 month, 3 months, 6 months or 1 year',
    tariff: [
      { name: 'Refraction', rupees: 200 },
      { name: 'Intraocular pressure (tonometry)', rupees: 200 },
      { name: 'Fundus examination', rupees: 300 },
      { name: 'Foreign body removal (eye)', rupees: 500 },
    ],
    dayNotes: [
      'Refraction, tonometry and fundus checks are billed from the tariff.',
      'Advice chips cover the gap between eye drops, screen breaks and not rubbing the eyes.',
      'The yearly eye check is one tap, and the patient is reminded on WhatsApp.',
    ],
    later: ['Visual acuity and refraction grid for each eye', 'Spectacle prescription printout'],
    faq: [
      { q: 'Can I print a spectacle prescription?', a: 'Not yet. The visual acuity grid and the spectacle printout are planned. Today you can note the refraction in the consultation.' },
    ],
  },
  {
    slug: 'ent',
    name: 'ENT',
    short: 'Ear, nose and throat OPDs with audiometry and endoscopy billing.',
    description: 'ENT clinic software for India: ear, nose and throat complaints, audiometry and endoscopy billing, prescriptions and WhatsApp follow-ups.',
    intro: 'ENT clinics combine quick consultations with in-clinic tests. OwnClinic puts both on one visit and one bill.',
    complaints: ['Ear pain', 'Ear discharge', 'Hearing loss', 'Blocked nose', 'Sinus pain', 'Sore throat', 'Hoarseness', 'Snoring'],
    tests: ['Pure tone audiometry', 'X-ray PNS', 'Complete blood count', 'Throat swab culture'],
    followUps: '3 days, 1 week, 2 weeks or 1 month',
    tariff: [
      { name: 'Ear wax removal', rupees: 300 },
      { name: 'Diagnostic nasal endoscopy', rupees: 1500 },
      { name: 'Pure tone audiometry', rupees: 600 },
    ],
    dayNotes: [
      'Procedures done in the clinic go on the same bill as the consultation.',
      'Advice chips cover keeping the ear dry, warm gargles and steam, in the patient\'s language.',
    ],
    later: ['Audiogram chart in the record'],
    faq: [
      { q: 'Can I record an audiogram?', a: 'Not yet as a chart. Note the result in the consultation for now; the chart is planned.' },
    ],
  },
  {
    slug: 'paediatrics',
    name: 'Paediatrics',
    short: 'Child OPDs: fever visits, vaccination visits and parent reminders.',
    description: 'Paediatric clinic software for India: fever and vaccination visits, weight-based prescriptions, WhatsApp reminders to parents, GST billing.',
    intro: 'Children\'s clinics talk to parents, not patients. OwnClinic sends reminders and prescriptions to the parent\'s WhatsApp, in their language.',
    complaints: ['Fever', 'Cough', 'Cold', 'Loose stools', 'Vomiting', 'Poor feeding', 'Vaccination', 'Growth check'],
    tests: ['Complete blood count', 'Urine routine', 'Dengue NS1 antigen', 'Malaria antigen', 'Stool routine'],
    followUps: '2 days, 3 days, 1 week or 1 month',
    tariff: [
      { name: 'Vaccine administration', rupees: 100 },
      { name: 'Growth and development check', rupees: 300 },
      { name: 'Nebulisation', rupees: 200 },
    ],
    dayNotes: [
      'Weight is recorded with the vitals on every visit.',
      'Advice chips cover fluids, ORS, sponging for fever and bringing the vaccination card.',
      'The parent gets the prescription and the next-visit reminder on WhatsApp.',
    ],
    later: ['Growth chart (weight and height for age)', 'Vaccination schedule with due-date reminders'],
    faq: [
      { q: 'Is there a vaccination schedule?', a: 'Not yet. Vaccination visits are booked as follow-ups today. A schedule with automatic due dates is planned.' },
    ],
  },
  {
    slug: 'gynaecology',
    name: 'Obstetrics and Gynaecology',
    short: 'Antenatal visits, women\'s health OPDs and regular reviews.',
    description: 'Gynaecology and obstetrics clinic software for India: antenatal and postnatal visits, investigations, WhatsApp reminders and private, consent-based records.',
    intro: 'Antenatal care is a series of visits on a schedule. OwnClinic sets each next visit and reminds the patient, and keeps records private under the DPDP Act.',
    complaints: ['Missed period', 'Irregular periods', 'Heavy bleeding', 'Painful periods', 'White discharge', 'Pregnancy check', 'Antenatal visit', 'Menopause symptoms'],
    tests: ['Urine pregnancy test', 'Haemoglobin', 'Complete blood count', 'TSH', 'USG pelvis', 'Pap smear'],
    followUps: '1 week, 2 weeks, 1 month or 3 months',
    tariff: [
      { name: 'Antenatal visit', rupees: 500 },
      { name: 'Pap smear collection', rupees: 600 },
      { name: 'Urine pregnancy test', rupees: 150 },
    ],
    dayNotes: [
      'Each antenatal visit records weight and BP with the vitals.',
      'Only staff whose role allows it can open the record, and every view is logged.',
      'The next antenatal visit is set before the patient leaves, with a WhatsApp reminder.',
    ],
    later: ['Antenatal card with due date and visit schedule'],
    faq: [
      { q: 'Who can see a patient\'s record?', a: 'Only staff whose role allows it. Every view and change is written to an audit log the owner can check.' },
    ],
  },
];

export const specialtyBySlug = new Map(specialties.map((s) => [s.slug, s]));
