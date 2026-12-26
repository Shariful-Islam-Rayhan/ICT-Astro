import type { APIRoute } from 'astro';
import { DISTRIBUTION_BRANDS } from '../data/distribution';
import { SOLUTIONS } from '../data/solutions';
import { ALL_PARTNERS, MICROSOFT_PILLARS } from '../data/partners';
import { ALL_SERVICES } from '../data/services';
import { EMIRATES } from '../data/emirates';
import { CLIENTS_DATA } from '../data/clients';

export const GET: APIRoute = () => {
  const site = 'https://ict-international.ae';
  const urls = [
    '/',
    '/about/',
    '/distribution/',
    ...DISTRIBUTION_BRANDS.map((b) => `/distribution/${b.slug}/`),
    '/solutions/',
    ...SOLUTIONS.map((s) => `/solutions/${s.slug}/`),
    '/partners/',
    '/partners/microsoft/',
    ...MICROSOFT_PILLARS.map((m) => `/partners/microsoft/${m.slug}/`),
    ...ALL_PARTNERS.filter((p) => p.slug !== 'microsoft').map((p) => `/partners/${p.slug}/`),
    '/services/',
    ...ALL_SERVICES.map((s) => `/services/${s.slug}/`),
    '/uae/',
    ...EMIRATES.flatMap((em) => [
      `/uae/${em.slug}/`,
      ...em.topics.map((t) => `/uae/${em.slug}/${t.slug}/`),
    ]),
    '/clients/',
    ...CLIENTS_DATA.map((c) => `/clients/${c.slug}/`),
    '/testing-center/',
    '/industrial-distribution/',
    '/microsoft-cloud/',
    '/cyber-security-soc/',
    '/network-ot-edge/',
    '/24-7-managed-amc/',
    '/ai-agent/',
    '/contact/',
  ];

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${urls
  .map(
    (u) => `  <url>
    <loc>${site}${u}</loc>
    <lastmod>2027-01-01</lastmod>
    <changefreq>${u === '/' ? 'weekly' : 'monthly'}</changefreq>
    <priority>${u === '/' ? '1.0' : u.split('/').length <= 3 ? '0.9' : '0.8'}</priority>
  </url>`
  )
  .join('\n')}
</urlset>`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
