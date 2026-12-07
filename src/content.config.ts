import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const content = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/content' }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    type: z.enum(['video', 'picture']).default('video'),
    youtube: z.string().optional(),
    thumbnail: z.string().optional(),
    image: z.string().optional(),
    sample: z.boolean().default(false),
  }),
});

const site = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/site' }),
  schema: z.object({ title: z.string().optional() }),
});

export const collections = { content, site };
