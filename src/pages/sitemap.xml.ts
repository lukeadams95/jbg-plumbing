import type { APIRoute } from 'astro';
import { PAGE_PATH, type PageKey } from '../data/vals';
import { publishedPosts } from '../data/blog';

// Every real page except the noindex thank-you pages.
const EXCLUDE: PageKey[] = ['thanks', 'booked', 'dispatch', 'dispatchSent']; // /booking-confirmed/, /thank-you/ and /dispatch/ are noindex (dispatch is unlisted)

export const GET: APIRoute = ({ site }) => {
  const urls = (Object.entries(PAGE_PATH) as [PageKey, string][])
    .filter(([page]) => !EXCLUDE.includes(page))
    .map(([, path]) => `  <url><loc>${new URL(path, site)}</loc></url>`)
    .concat(publishedPosts().map((p) => `  <url><loc>${new URL(`/blog/${p.slug}/`, site)}</loc></url>`))
    .join('\n');
  return new Response(
    `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`,
    { headers: { 'Content-Type': 'application/xml; charset=utf-8' } },
  );
};
