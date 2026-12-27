// The one place for business and contact details. Change a value here and it updates everywhere.
// An empty value hides that item on the site, and the build prints a warning listing what is missing.

export interface Founder {
  name: string;
  role: string;
  phone: string; // direct number, e.g. +91 98450 00000; empty hides it
  photo: string; // WebP in public/founders/, e.g. /founders/name.webp; empty shows initials
  photoWidth: number;
  photoHeight: number;
}

export const business = {
  brand: 'OwnClinic',
  legalName: 'OWN CLINIC', // registered business name
  // Registered company that owns OwnClinic. In the footer and on the About page: Meta's WhatsApp name review looks for this link.
  parentCompany: {
    name: 'Yukti Product Solutions',
    logo: '/yukti-product-solutions.webp', // dark letters, for light backgrounds
    logoOnDark: '/yukti-product-solutions-on-dark.webp', // white letters, for the footer
  },
  address: '',
  hours: '', // e.g. Mon-Sat, 9 am to 7 pm
  whatsapp: '919019095749', // digits with country code, e.g. 919845000000. Demo booking needs this.
  phone: '+91 95973 36382', // as shown on the site, e.g. +91 98450 00000. Keep it the same as the Google Business Profile.
  email: 'admin@ownclinic.in',
  appUrl: 'https://app.ownclinic.in/login', // the app's sign-in page, opened in a new tab
  domain: 'https://ownclinic.in', // production site, e.g. https://www.example.com. Also turns on the generated sitemap.
  plausibleDomain: '', // Plausible site ID, e.g. example.com; empty means no analytics
  founders: [
    { name: 'Vijay Kumar', role: 'Co-founder', phone: '', photo: '', photoWidth: 160, photoHeight: 160 },
    { name: 'Shaheer', role: 'Co-founder', phone: '', photo: '', photoWidth: 160, photoHeight: 160 },
  ] as Founder[],
  // Official social profiles. Shown in the footer and sent to Google as sameAs in the Organization data.
  social: [
    { label: 'Instagram', href: 'https://www.instagram.com/ownclinic2026/' },
    { label: 'Facebook', href: 'https://www.facebook.com/profile.php?id=61596482073123' },
    { label: 'YouTube', href: 'https://www.youtube.com/@ownclinic' },
  ],
};

// Turn each one on when it really works in the app. While false, the site labels it "Coming soon".
export const ready = {
  kannada: false, // Kannada screens, prescriptions and messages: on after the native-speaker review (app ADR-016)
  malayalam: false, // Malayalam: the same, after its native-speaker review
  liveQueue: true, // patient live-queue page and QR token slip (built in L1, app ADR-017)
  onlineBooking: true, // the clinic's public booking page and QR (Phase 1, app ADR-023)
  multiCounter: false,
};

const digits = (s: string): string => s.replace(/[^\d+]/g, '');

export const telHref = business.phone ? `tel:${digits(business.phone)}` : '';

const demoMessage = "Hi, I'd like a demo of OwnClinic for my clinic in <city>";

// Every "Book a free demo": WhatsApp with a prefilled message, or the demo form until a number is set.
export const demoHref = business.whatsapp
  ? `https://wa.me/${business.whatsapp}?text=${encodeURIComponent(demoMessage)}`
  : '/#demo';

// "Log in": the app's sign-in page (opened in a new tab); hidden while appUrl is empty.
export const loginHref = business.appUrl;

// Languages in the app: English by default (clinics in India see patients who speak many languages),
// the rest from a language menu. The website itself is English only.
const reviewed = ['Tamil', 'Hindi', ...(ready.kannada ? ['Kannada'] : []), ...(ready.malayalam ? ['Malayalam'] : [])];
const pending = [...(ready.kannada ? [] : ['Kannada']), ...(ready.malayalam ? [] : ['Malayalam'])];
const list = (items: string[]): string => (items.length > 1 ? `${items.slice(0, -1).join(', ')} and ${items.at(-1)}` : items.join(''));
export const languages = `English by default, plus ${list(reviewed)}${pending.length ? `, with ${list(pending)} coming soon` : ''}`;

export const missingConfig = (): string[] => {
  const required = ['legalName', 'address', 'hours', 'whatsapp', 'phone', 'email', 'appUrl', 'domain', 'plausibleDomain'] as const;
  const missing: string[] = required.filter((k) => !business[k]);
  if (business.founders.length < 2) missing.push('founders');
  return missing;
};
