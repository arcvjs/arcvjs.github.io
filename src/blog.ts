import { getCollection, type CollectionEntry } from 'astro:content';

export type Post = CollectionEntry<'blog' | 'archived'>;

export async function listPosts({ includeDrafts = false } = {}) {
  const posts = await getCollection('blog', ({ data }) => includeDrafts || !data.draft);
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime());
}

export async function listArchivedPosts() {
  const posts = await getCollection('archived', ({ id }) => id !== 'about');
  return posts.sort((a, b) => b.data.date.getTime() - a.data.date.getTime() || a.id.localeCompare(b.id));
}

export function postPaths(posts: Post[]) {
  return posts.map((post, i) => ({
    params: { id: post.id },
    props: { post, older: posts[i + 1], newer: posts[i - 1] },
  }));
}

export function displayDate(date: Date) {
  return date.toLocaleDateString('en-GB', { dateStyle: 'medium', timeZone: 'UTC' });
}
