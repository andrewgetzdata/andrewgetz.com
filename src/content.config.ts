import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const postsCollection = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    pubDate: z.coerce.date(),
    // One spelling per tag: "Design" and "design " both become "design".
    tags: z
      .array(z.string())
      .default([])
      .transform((tags) => [...new Set(tags.map((tag) => tag.trim().toLowerCase()).filter(Boolean))]),
    featured: z.boolean().default(false),
    view_source: z.string().default(''),
    draft: z.boolean().default(false),
  }),
});

export const collections = {
  'posts': postsCollection,
};
