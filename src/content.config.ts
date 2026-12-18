import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const schema = z.object({
  title: z.string().min(1),
  date: z.coerce.date(),
  description: z.string().optional(),
  tags: z.array(z.string()).default([]),
  draft: z.boolean().default(false),
});

export const collections = {
  blog: defineCollection({ schema, loader: glob({ base: './src/content/blog', pattern: '**/*.{md,mdx}' }) }),
  archived: defineCollection({ schema, loader: glob({ base: './src/content/archived', pattern: '**/*.md' }) }),
};
