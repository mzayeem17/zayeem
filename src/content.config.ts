import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const entry = z.object({
  title: z.string(),
  description: z.string(),
  category: z.string(),
  topics: z.array(z.enum(['Ad ops','Yield','General','GAM','SpringServe','Display','Video','CTV'])).default([]),
  kind: z.string(),
  order: z.number(),
  publishedAt: z.coerce.date().optional(),
  reviewedAt: z.coerce.date().optional(),
  socialImage: z.string().optional(),
  role: z.string().optional(),
  period: z.string().optional(),
  outcome: z.string().optional(),
  featured: z.number().optional(),
  draft: z.boolean().default(false),
  faq: z.array(z.object({ q: z.string(), a: z.string() })).optional(),
});

export const collections = {
  work: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/work' }), schema: entry }),
  writing: defineCollection({ loader: glob({ pattern: '**/*.md', base: './src/content/writing' }), schema: entry }),
};
