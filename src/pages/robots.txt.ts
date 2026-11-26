import type { APIRoute } from 'astro';
import { business } from '../config/business';

// The only robots.txt (do not add one in public/, it would clash with this route).
// Plain text only: structured data (JSON-LD) belongs in the page <head>, not here.
const domain = (business.domain || 'https://ownclinic.in').replace(/\/$/, '');

export const GET: APIRoute = () => {
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /l/', 'Disallow: /status/', '', `Sitemap: ${domain}/sitemap-index.xml`];
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
