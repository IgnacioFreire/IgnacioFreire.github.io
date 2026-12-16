import { defineCollection } from 'astro:content';
import { z } from 'astro/zod';
import { glob } from 'astro/loaders';

// Posts live in src/content/writing/<lang>/<slug>.mdx
const writing = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/writing' }),
  schema: z.object({
    title: z.string(),
    subtitle: z.string(),
    date: z.coerce.date(),
    lang: z.enum(['en', 'es']),
    /** Same value in both languages links a post to its translation. */
    translationKey: z.string().trim().min(1).optional(),
    reflectionId: z.string().trim().min(1).optional(),
    draft: z.boolean().default(false),
  }),
});

export const collections = { writing };
