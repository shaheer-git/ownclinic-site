// SEO data for every page on ownclinic.in
// Used by PageLayout (title, description), Base (noindex), astro.config (sitemap) and each page's
// heading (h1For, ledeFor below). Key = page path exactly as in the URL.
//
// Rules followed:
//  - title  <= 60 characters (Google cuts longer ones)
//  - description 140-160 characters, main keyword near the start
//  - h1 = put this text in the page's <h1> (one <h1> per page)
//  - keyword = the main search term this page should rank for
//
// Check every feature named below matches what the page really offers; edit if not.

export interface PageSeo {
  title: string;
  description: string;
  h1: string;
  keyword: string;
  secondary?: string[];
  type?: 'website' | 'article';
  noindex?: boolean;
}

export const SITE = 'https://ownclinic.in';

export const seo: Record<string, PageSeo> = {
  '/': {
    title: 'Clinic Management Software India | OwnClinic',
    description:
      'Clinic management software for Indian doctors: online booking, OPD tokens, e-prescriptions in regional languages, GST billing and WhatsApp reminders.',
    h1: 'Clinic management software for Indian clinics',
    keyword: 'clinic management software India',
    secondary: [
      'clinic software',
      'OPD management software',
      'patient management software',
      'doctor software India',
      'e-prescription software',
    ],
  },

  '/features/': {
    title: 'Clinic Software Features: Booking, Rx, Billing | OwnClinic',
    description:
      'Online appointment booking, OPD token queue, vitals, e-prescriptions, GST billing, WhatsApp reminders and reports. Every OwnClinic feature for Indian clinics.',
    h1: 'Clinic management software features, from booking to follow-up',
    keyword: 'clinic management software features',
    secondary: [
      'appointment booking software for doctors',
      'OPD token system',
      'GST billing software for clinic',
      'WhatsApp appointment reminder',
    ],
  },

  '/pricing/': {
    title: 'Clinic Software Pricing: Flat Monthly Plans | OwnClinic',
    description:
      'Simple, flat pricing for clinic management software in India. No per-patient fees and 0% commission on bookings. See what every OwnClinic plan includes.',
    h1: 'Clinic software pricing: flat plans, 0% commission',
    keyword: 'clinic management software price India',
    secondary: ['clinic software cost', 'affordable clinic software'],
  },

  // ---------- Specialty pages ----------
  '/for/': {
    title: 'Specialty Clinic Software for Indian Doctors | OwnClinic',
    description:
      'Clinic software for general medicine, dental, dermatology, physiotherapy, orthopaedics, eye, ENT, paediatrics and gynaecology clinics across India.',
    h1: 'Clinic software for every specialty',
    keyword: 'specialty clinic software',
  },
  '/for/general-medicine/': {
    title: 'General Physician Clinic Software India | OwnClinic',
    description:
      'Clinic software for general physicians in India: token queue, vitals, quick e-prescriptions with ICD-10, GST billing and WhatsApp follow-up reminders.',
    h1: 'Clinic software for general physicians',
    keyword: 'general physician clinic software',
    secondary: ['GP clinic software India', 'family doctor software'],
  },
  '/for/dental/': {
    title: 'Dental Clinic Management Software India | OwnClinic',
    description:
      'Dental clinic management software for India: appointments, patient records, prescriptions, GST billing and WhatsApp recall reminders in one simple app.',
    h1: 'Dental clinic management software',
    keyword: 'dental clinic management software India',
    secondary: ['dental software India', 'dentist appointment software'],
  },
  '/for/dermatology/': {
    title: 'Dermatology Clinic Software India | OwnClinic',
    description:
      'Dermatology clinic software for Indian skin clinics: online booking, visit history, e-prescriptions, procedure billing with GST and WhatsApp reminders.',
    h1: 'Dermatology clinic software',
    keyword: 'dermatology clinic software',
    secondary: ['skin clinic software India', 'cosmetology clinic software'],
  },
  '/for/physiotherapy/': {
    title: 'Physiotherapy Clinic Software India | OwnClinic',
    description:
      'Physiotherapy clinic software for India: session booking, patient records, exercise advice, package billing with GST and WhatsApp session reminders.',
    h1: 'Physiotherapy clinic software',
    keyword: 'physiotherapy clinic software India',
    secondary: ['physio software', 'physiotherapy management software'],
  },
  '/for/orthopaedics/': {
    title: 'Orthopaedic Clinic Software India | OwnClinic',
    description:
      'Orthopaedic clinic software for India: OPD tokens, patient history, e-prescriptions, GST billing and WhatsApp follow-up reminders for ortho clinics.',
    h1: 'Orthopaedic clinic software',
    keyword: 'orthopaedic clinic software',
    secondary: ['orthopedic clinic software', 'ortho clinic management'],
  },
  '/for/ophthalmology/': {
    title: 'Eye Clinic Software (Ophthalmology) India | OwnClinic',
    description:
      'Eye clinic software for ophthalmologists in India: appointments, visit records, e-prescriptions, GST billing and WhatsApp reminders for eye clinics.',
    h1: 'Eye clinic (ophthalmology) software',
    keyword: 'eye clinic software',
    secondary: ['ophthalmology software India', 'ophthalmology EMR'],
  },
  '/for/ent/': {
    title: 'ENT Clinic Software India | OwnClinic',
    description:
      'ENT clinic software for India: OPD token queue, patient history, quick e-prescriptions, GST billing and WhatsApp follow-up reminders for ENT doctors.',
    h1: 'ENT clinic software',
    keyword: 'ENT clinic software',
  },
  '/for/paediatrics/': {
    title: 'Paediatric (Pediatric) Clinic Software India | OwnClinic',
    description:
      'Paediatric clinic software for Indian child specialists: appointments, growth and visit records, e-prescriptions, GST billing and WhatsApp reminders.',
    h1: 'Paediatric clinic software',
    keyword: 'pediatric clinic software India',
    secondary: ['paediatric clinic software', 'child specialist software'],
  },
  '/for/gynaecology/': {
    title: 'Gynaecology & Obstetrics Clinic Software | OwnClinic',
    description:
      'Gynaecology and obstetrics clinic software for India: appointments, visit records, e-prescriptions, GST billing and WhatsApp reminders for OB-GYN clinics.',
    h1: 'Gynaecology and obstetrics clinic software',
    keyword: 'gynaecology clinic software',
    secondary: ['gynecology clinic software', 'OBGYN software India', 'maternity clinic software'],
  },

  // ---------- City pages ----------
  '/clinic-software-bangalore/': {
    title: 'Clinic Management Software in Bangalore | OwnClinic',
    description:
      'Clinic management software for Bengaluru clinics: OPD tokens, online booking, e-prescriptions, GST billing and WhatsApp reminders, set up in person.',
    h1: 'Clinic management software in Bengaluru',
    keyword: 'clinic management software Bangalore',
    secondary: ['clinic software Bengaluru', 'OPD software Bangalore', 'doctor software Bangalore'],
  },

  // ---------- Compare pages ----------
  '/compare/': {
    title: 'Best Clinic Management Software in India | OwnClinic',
    description:
      'Compare clinic management software in India: OwnClinic vs Practo Ray, HealthPlix, Doctors App, MocDoc, Eka Care and e-Sushrut. Pricing and features.',
    h1: 'Compare clinic management software in India',
    keyword: 'best clinic management software in India',
  },
  '/compare/practo-ray/': {
    title: 'Practo Ray Alternative: OwnClinic vs Practo Ray',
    description:
      'Looking for a Practo Ray alternative? Compare OwnClinic and Practo Ray on features, pricing, commission and data ownership for Indian clinics.',
    h1: 'OwnClinic vs Practo Ray: a Practo Ray alternative',
    keyword: 'Practo Ray alternative',
    secondary: ['Practo Ray vs', 'Practo Ray pricing'],
  },
  '/compare/healthplix/': {
    title: 'HealthPlix Alternative: OwnClinic vs HealthPlix',
    description:
      'Looking for a HealthPlix alternative? Compare OwnClinic and HealthPlix on prescriptions, billing, pricing and patient data for clinics in India.',
    h1: 'OwnClinic vs HealthPlix: a HealthPlix alternative',
    keyword: 'HealthPlix alternative',
  },
  '/compare/doctors-app/': {
    title: 'Doctors App Alternative: OwnClinic vs Doctors App',
    description:
      'Looking for a Doctors App alternative? Compare OwnClinic and Doctors App on yearly vs monthly price, staff logins, WhatsApp credits, token queue and ABDM.',
    h1: 'OwnClinic vs Doctors App: a Doctors App alternative',
    keyword: 'Doctors App alternative',
    secondary: ['Doctors App pricing', 'Doctors App EMR'],
  },
  '/compare/mocdoc/': {
    title: 'MocDoc Alternative: OwnClinic vs MocDoc Clinic Software',
    description:
      'Looking for a MocDoc alternative? Compare OwnClinic and MocDoc clinic management software on pricing, WhatsApp, token queue, modules and ABDM.',
    h1: 'OwnClinic vs MocDoc: a MocDoc alternative for OPD clinics',
    keyword: 'MocDoc alternative',
    secondary: ['MocDoc pricing', 'MocDoc clinic management software'],
  },
  '/compare/eka-care/': {
    title: 'Eka Care EMR Alternative: OwnClinic vs Eka Care',
    description:
      'Looking for an Eka Care EMR alternative? Compare OwnClinic and Eka Care for doctors on pricing, WhatsApp follow-ups, token queue, ABDM and prescriptions.',
    h1: 'OwnClinic vs Eka Care: an Eka Care EMR alternative',
    keyword: 'Eka Care alternative',
    secondary: ['Eka Care EMR', 'Eka Care for doctors'],
  },
  '/compare/e-sushrut/': {
    title: 'e-Sushrut@Clinic vs OwnClinic: Compare Clinic Software',
    description:
      'e-Sushrut@Clinic or OwnClinic? Compare the government C-DAC clinic software with OwnClinic on price, users, ABDM, token queue, WhatsApp and languages.',
    h1: 'OwnClinic vs e-Sushrut@Clinic: which suits your clinic?',
    keyword: 'e-Sushrut clinic software',
    secondary: ['e-Sushrut@Clinic price', 'government clinic software India', 'ABDM clinic software'],
  },
  '/compare/paper-register/': {
    title: 'Paper Register vs Clinic Software | OwnClinic',
    description:
      'Still on a paper register? See what changes when your clinic moves to software: shorter queues, fewer missed follow-ups, faster billing and safe records.',
    h1: 'Paper register vs clinic software: should you switch?',
    keyword: 'paper register vs clinic software',
  },

  // ---------- Guides (blog) ----------
  '/guides/': {
    title: 'Clinic Management Guides for Indian Doctors | OwnClinic',
    description:
      'Practical guides for running a clinic in India: reducing no-shows, OPD token queues, the DPDP Act for doctors and going paperless without slowing down.',
    h1: 'Clinic management guides for Indian doctors',
    keyword: 'clinic management tips',
  },
  '/guides/start-your-own-clinic/': {
    title: 'How to Start Your Own Clinic in India (2026 Guide)',
    description:
      'Start your own clinic in India step by step: doctor and clinic registration, biomedical waste, location, staff, equipment, costs and clinic software.',
    h1: 'How to start your own clinic in India',
    keyword: 'how to start own clinic in India',
    secondary: ['open a clinic in India', 'own clinic setup', 'clinic registration India', 'clinic setup cost'],
    type: 'article',
  },
  '/guides/reduce-no-shows/': {
    title: 'How to Reduce Patient No-Shows at Your Clinic',
    description:
      'Proven ways to reduce patient no-shows at your clinic in India: WhatsApp reminders, confirmations, follow-up recalls and simple booking rules that work.',
    h1: 'How to reduce patient no-shows at your clinic',
    keyword: 'reduce patient no-shows',
    type: 'article',
  },
  '/guides/opd-token-queue/': {
    title: 'OPD Token System for Clinics: How to Run One',
    description:
      'How to run an OPD token system patients trust: token numbers, live queue status on WhatsApp, walk-ins vs bookings and cutting crowd at the door.',
    h1: 'OPD token system: running a queue patients trust',
    keyword: 'OPD token system for clinic',
    secondary: ['clinic token system', 'queue management system for clinic'],
    type: 'article',
  },
  '/guides/dpdp-for-clinics/': {
    title: 'DPDP Act 2023 for Clinics and Doctors | OwnClinic',
    description:
      'What the DPDP Act 2023 means for your clinic: patient consent, data storage, breaches and penalties, explained in plain language for Indian doctors.',
    h1: 'The DPDP Act 2023: what it means for your clinic',
    keyword: 'DPDP Act for clinics',
    secondary: ['DPDP Act doctors', 'patient data privacy India'],
    type: 'article',
  },
  '/guides/going-paperless/': {
    title: 'Paperless Clinic: Go Digital Without Slowing OPD',
    description:
      'How to make your clinic paperless step by step: digital patient records, e-prescriptions and billing, without slowing down your daily OPD.',
    h1: 'Going paperless without slowing down your OPD',
    keyword: 'paperless clinic',
    secondary: ['digital clinic India', 'clinic digitisation'],
    type: 'article',
  },

  // ---------- Company pages ----------
  '/about/': {
    title: 'About OwnClinic | Clinic Management Software',
    description:
      'OwnClinic builds clinic management software for Indian clinics: software that works for the clinic, not a marketplace. Flat price, 0% commission.',
    h1: 'Software that works for the clinic, not for a marketplace',
    keyword: 'OwnClinic',
  },
  '/demo/': {
    title: 'Book a Free Clinic Software Demo | OwnClinic',
    description:
      'Book a free demo of OwnClinic clinic management software. See booking, tokens, prescriptions and GST billing on a live call or on WhatsApp.',
    h1: 'Book a free demo of OwnClinic',
    keyword: 'clinic software demo',
  },
  '/contact/': {
    title: 'Contact OwnClinic | Sales and Support',
    description:
      'Contact the OwnClinic team for a demo, pricing questions or support with your clinic management software. Reach us on WhatsApp or email.',
    h1: 'Talk to us',
    keyword: 'OwnClinic contact',
  },

  // ---------- Legal / utility (keep indexed but low priority) ----------
  '/privacy/': { title: 'Privacy Policy | OwnClinic', description: 'How OwnClinic collects, uses and protects personal and patient data for clinics using our software, in line with the DPDP Act 2023.', h1: 'Privacy policy', keyword: '' },
  '/terms/': { title: 'Terms of Service | OwnClinic', description: 'The terms that apply when your clinic uses OwnClinic clinic management software, including accounts, payments, data and acceptable use.', h1: 'Terms of service', keyword: '' },
  '/data-processing/': { title: 'Data Processing Agreement | OwnClinic', description: 'The OwnClinic data processing agreement: how we process patient data on behalf of your clinic as a data processor under the DPDP Act.', h1: 'Data processing agreement', keyword: '' },
  '/data-protection/': { title: 'Data Protection | OwnClinic', description: 'How OwnClinic keeps clinic and patient data safe: encryption, access control, backups, data residency and your rights over your data.', h1: 'Data protection', keyword: '' },
  '/refund-cancellation/': { title: 'Refunds and Cancellation | OwnClinic', description: 'The OwnClinic refund and cancellation policy for clinic subscriptions: how to cancel, when refunds apply and how long they take to process.', h1: 'Refunds and cancellation', keyword: '' },  '/status/': { title: 'Service Status | OwnClinic', description: 'Current service status of OwnClinic.', h1: 'Service status', keyword: '', noindex: true },
};

// One plain sentence per page, shown under the page heading, that uses the page's secondary
// search terms in normal words. Visible text only: never hide keywords (Google penalises it).
export const ledes: Record<string, string> = {
  '/': 'One app for the whole clinic: clinic software for the front desk, OPD management software for the queue, patient management software for records and e-prescription software for the doctor. Doctor software made in India, for clinics across India.',
  '/features/': 'Appointment booking software for doctors, an OPD token system, GST billing software for clinics and WhatsApp appointment reminders, all in one place.',
  '/pricing/': 'Clinic management software price in India, made simple: one flat monthly fee per clinic, so you always know your clinic software cost. Affordable clinic software with no per-patient fees.',
  '/for/': 'Specialty clinic software for general physicians, dentists, skin, physiotherapy, orthopaedic, eye, ENT, child and women’s health clinics.',
  '/for/general-medicine/': 'GP clinic software for India: the family doctor software that runs your token queue, prescriptions, bills and follow-ups.',
  '/for/dental/': 'Dental software for India that works as dentist appointment software too: sittings, recalls and procedure bills in one place.',
  '/for/dermatology/': 'Skin clinic software for India that also suits cosmetology clinics: consultations, procedure sessions and reminders.',
  '/for/physiotherapy/': 'Physio software for India: physiotherapy management software for sessions, packages and reminders.',
  '/for/orthopaedics/': 'Orthopedic clinic software for review visits after fractures and surgery: simple ortho clinic management on one screen.',
  '/for/ophthalmology/': 'Ophthalmology software for India with simple EMR-style visit records, so your ophthalmology EMR and yearly recalls live in one place.',
  '/for/ent/': 'ENT clinic software that puts quick consultations and in-clinic tests on one visit and one bill.',
  '/for/paediatrics/': 'Pediatric clinic software for India, also called paediatric clinic software or child specialist software, that talks to the parent on WhatsApp.',
  '/for/gynaecology/': 'Gynaecology clinic software, also searched as gynecology clinic software, OBGYN software for India or maternity clinic software, for antenatal visits on a schedule.',
  '/compare/': 'Looking for the best clinic management software in India? Compare the options side by side, with sources.',
  '/compare/practo-ray/': 'A Practo Ray alternative for clinics that want flat pricing: Practo Ray vs OwnClinic on features, Practo Ray pricing, commission and data ownership.',
  '/compare/healthplix/': 'A HealthPlix alternative built around the whole OPD day, compared on prescriptions, billing, pricing and patient data.',
  '/clinic-software-bangalore/': 'Clinic software in Bengaluru from a Bengaluru team: OPD software for Bangalore clinics, and doctor software for every specialty, set up in person.',
  '/compare/doctors-app/': 'A Doctors App alternative with monthly plans: Doctors App pricing and the Doctors App EMR compared with OwnClinic, side by side.',
  '/compare/mocdoc/': 'A MocDoc alternative for OPD clinics: MocDoc clinic management software and MocDoc pricing compared with OwnClinic\'s flat monthly plans.',
  '/compare/eka-care/': 'An Eka Care alternative for the whole clinic team: the Eka Care EMR for doctors compared with OwnClinic, from the front desk to the follow-up.',
  '/compare/e-sushrut/': 'Thinking about e-Sushrut clinic software? See the e-Sushrut@Clinic price, the ABDM features and how this government clinic software in India compares with OwnClinic for a busy OPD.',
  '/compare/paper-register/': 'Paper register vs clinic software: what really changes for your clinic, and what stays the same.',
  '/guides/': 'Clinic management tips for Indian doctors and clinic owners, in plain language.',
  '/guides/start-your-own-clinic/': 'Planning to open a clinic in India? This is the own clinic setup checklist we wish every doctor had: clinic registration in India, the licences, the space, the staff and how to work out your clinic setup cost.',
  '/guides/reduce-no-shows/': 'Simple ways to reduce patient no-shows at your clinic, with reminders and recalls that work in India.',
  '/guides/opd-token-queue/': 'How an OPD token system for a clinic works: a clinic token system and queue management system for clinics that patients trust.',
  '/guides/dpdp-for-clinics/': 'The DPDP Act for clinics and doctors, explained: what the DPDP Act means for doctors and patient data privacy in India.',
  '/guides/going-paperless/': 'How to run a paperless clinic: a digital clinic in India, step by step, with clinic digitisation that does not slow your OPD.',
  '/about/': 'OwnClinic is clinic management software built in India for Indian clinics.',
  '/demo/': 'Book a free clinic software demo of OwnClinic on a video call or WhatsApp.',
  '/contact/': 'OwnClinic contact for sales and support: WhatsApp, phone or email.',
};

const pathOf = (url: URL): string => (url.pathname.endsWith('/') ? url.pathname : `${url.pathname}/`);

/** The page's H1 from the table above, or the page's own heading if it has none. */
export const h1For = (url: URL, fallback: string): string => seo[pathOf(url)]?.h1 || fallback;

/** The page's keyword sentence, or an empty string. */
export const ledeFor = (url: URL): string => ledes[pathOf(url)] ?? '';
