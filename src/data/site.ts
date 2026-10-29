// Contact details and links shared across the page.
// Every value in [brackets] is a placeholder to replace before launch.

export const site = {
  name: 'ownclinic',
  title: 'ownclinic: clinic software for Indian OPDs',
  description:
    'ownclinic runs every OPD visit from token to follow-up: patient registration, live queue, vitals, prescriptions, GST billing and WhatsApp reminders, in English, Tamil and Hindi.',
  appUrl: '#login', // TODO: the app's sign-in URL
  demoUrl: '#demo', // TODO: WhatsApp click-to-chat link, e.g. https://wa.me/<number>?text=...
  phone: '[YOUR NUMBER]',
  email: '[YOUR EMAIL]',
} as const;

export const nav = [
  { href: '#problem', label: 'Why ownclinic' },
  { href: '#flow', label: 'How it works' },
  { href: '#features', label: 'Features' },
  { href: '#roles', label: 'Your team' },
  { href: '#privacy', label: 'Privacy' },
  { href: '#roadmap', label: 'Roadmap' },
  { href: '#faq', label: 'FAQ' },
] as const;
