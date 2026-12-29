import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    tags: z.array(z.string()).default([]),
    featured: z.boolean().default(false),
    type: z.string().default(''),
    category: z.string().default(''),
    view_source: z.string().default(''),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  'posts': postsCollection,
};
