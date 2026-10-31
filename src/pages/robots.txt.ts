import type { APIRoute } from 'astro';
import { business } from '../config/business';

export const GET: APIRoute = () => {
  const lines = ['User-agent: *', 'Allow: /', 'Disallow: /thank-you/'];
  if (business.domain) lines.push(`Sitemap: ${business.domain.replace(/\/$/, '')}/sitemap-index.xml`);
  return new Response(`${lines.join('\n')}\n`, { headers: { 'Content-Type': 'text/plain' } });
};
