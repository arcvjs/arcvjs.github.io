import rss from '@astrojs/rss';
import type { APIRoute } from 'astro';
import { listPosts } from '../blog';

export const GET: APIRoute = async ({ site }) => rss({
  site: site!,
  title: 'Arcvjs’s blog',
  description: 'Notes and writeups by James.',
  items: (await listPosts()).map(({ id, data }) => ({
    title: data.title,
    description: data.description,
    pubDate: data.date,
    link: `/blog/${id}/`,
    categories: data.tags,
  })),
});
