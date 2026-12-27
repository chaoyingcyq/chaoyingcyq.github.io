import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    year: z.number(),
    dateLabel: z.string().optional(),
    role: z.string(),
    status: z.enum([
      'Research',
      'Poster',
      'Coursework',
      'Active',
      'Published',
      'Open Source',
      'Preprint',
    ]),
    tags: z.array(z.string()),
    featured: z.boolean().default(false),
    order: z.number().default(100),
    accent: z.string().optional(),
    links: z
      .object({
        paper: z.string().optional(),
        code: z.string().optional(),
        demo: z.string().optional(),
        slides: z.string().optional(),
      })
      .optional(),
  }),
});

export const collections = { projects };
