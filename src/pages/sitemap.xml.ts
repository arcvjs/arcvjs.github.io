import type { APIRoute } from 'astro';
import { listPosts } from '../blog';
import legacy from '../legacy-sitemap.xml?raw';

export const GET: APIRoute = async ({ site }) => {
  const entries = (await listPosts()).map(({ id }) => {
    const url = new URL(`/blog/${id}/`, site);
    return `<url><loc>${url.href}</loc></url>`;
  });
  const sitemap = legacy.replaceAll('https://arcvjs.github.io/', site!.href)
    .replace('</urlset>', () => entries.join('\n') + '</urlset>');
  return new Response(sitemap, { headers: { 'Content-Type': 'application/xml' } });
};
