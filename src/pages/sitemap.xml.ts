import { getCollection } from 'astro:content';
import { comparisons } from '../data/comparisons';
import type { APIRoute } from 'astro';

export const GET: APIRoute = async ({ site }) => {
  const articles = await getCollection('docs');
  const paths = ['/', '/features/', '/download/', '/docs/', '/benchmarks/', '/compare/', ...comparisons.map(item=>`/compare/${item.slug}/`), '/changelog/', '/community/', '/about/', ...articles.map(article=>`/docs/${article.id}/`)];
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${paths.map(path=>`<url><loc>${new URL(path,site)}</loc></url>`).join('')}</urlset>`;
  return new Response(xml,{ headers:{ 'Content-Type':'application/xml; charset=utf-8' } });
};
