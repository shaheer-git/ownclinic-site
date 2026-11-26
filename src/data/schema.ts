import { business } from '../config/business';
import { plans } from './pricing';
import { site } from './site';

// JSON-LD shared by the home page and inner pages.

export const faqJsonLd = (items: { q: string; a: string }[]) => ({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: items.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});

export const organizationJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Organization',
  name: business.legalName || business.brand,
  brand: business.brand,
  url: business.domain || 'https://ownclinic.in',
  logo: `${business.domain || 'https://ownclinic.in'}/logo.png`, // 512x512 PNG made from public/favicon.svg
  ...(business.social.length && { sameAs: business.social.map((s) => s.href) }),
  ...(business.founders.length && { founder: business.founders.map((f) => ({ '@type': 'Person', name: f.name })) }),
  ...(business.email && { email: business.email }),
  ...(business.phone && { telephone: business.phone }),
  ...(business.address && { address: business.address }),
  areaServed: { '@type': 'Country', name: 'India' },
};

export const softwareJsonLd = {
  '@context': 'https://schema.org',
  '@type': 'SoftwareApplication',
  name: business.brand,
  applicationCategory: 'BusinessApplication',
  applicationSubCategory: 'Clinic management software',
  operatingSystem: 'Web browser',
  description: site.description,
  offers: plans.map((p) => ({
    '@type': 'Offer',
    name: p.name,
    price: p.monthly,
    priceCurrency: 'INR',
    description: `${p.forWho} ${p.monthly ? 'Price per month, plus 18% GST.' : 'Free.'}`,
  })),
};

export const articleJsonLd = (title: string, description: string, updated: string) => ({
  '@context': 'https://schema.org',
  '@type': 'Article',
  headline: title,
  description,
  dateModified: updated,
  author: { '@type': 'Organization', name: business.brand },
  publisher: { '@type': 'Organization', name: business.brand },
});
