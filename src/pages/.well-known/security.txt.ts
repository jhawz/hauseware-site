import type { APIRoute } from 'astro';
import { company } from '../../data/company';

// RFC 9116. Expires is regenerated on every build (one year ahead), so redeploy at least yearly.
export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL(company.siteUrl)).origin;
  const expires = new Date(Date.now() + 365 * 24 * 3600 * 1000).toISOString().replace(/\.\d{3}Z$/, '.000Z');
  const body = [
    `Contact: mailto:${company.securityEmail}`,
    `Expires: ${expires}`,
    `Preferred-Languages: en`,
    `Canonical: ${origin}/.well-known/security.txt`,
    `Policy: ${origin}/security/`,
    '',
  ].join('\n');
  return new Response(body, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
};
