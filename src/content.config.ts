import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// Blog posts live in src/content/blog as Markdown files.
// TinaCMS (tina/config.ts) edits the same files, so the fields here must match.
const blog = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/blog' }),
  schema: z.object({
    title: z.string(),
    description: z.string().max(170),
    pubDate: z.coerce.date(),
    updatedDate: z.coerce.date().optional(),
    author: z.string().default('ClientTales team'),
    category: z.enum(['Collecting', 'Case studies', 'Growth', 'For agencies']),
    cover: z.string().optional(),       // optional image path, e.g. /uploads/cover.jpg
    coverSymbol: z.string().default('“ ”'), // shown when there is no cover image
    readingTime: z.number().optional(),  // minutes; worked out automatically if empty
    draft: z.boolean().default(false),
  }),
});

export const collections = { blog };
