import type { APIRoute } from 'astro';
import { company } from '../data/company';

export const GET: APIRoute = ({ site }) => {
  const origin = (site ?? new URL(company.siteUrl)).origin;
  return new Response(`User-agent: *\nAllow: /\n\nSitemap: ${origin}/sitemap-index.xml\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
};
