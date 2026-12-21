import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projects = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      project: z.enum(['sentimentor', 'spot-my-kid', 'x-caps']),
      order: z.number(),
      title: z.string(),
      tagline: z.string(),
      points: z.array(z.string()).min(3).max(4),
      tags: z.array(z.string()),
      status: z.enum(['live', 'in-progress']),
      links: z.object({
        live: z.url().optional(),
        signIn: z.boolean().optional(),
        store: z.url().optional(),
        source: z.url().optional(),
      }),
      media: z.discriminatedUnion('kind', [
        z.object({ kind: z.literal('video'), src: z.string(), poster: z.string(), alt: z.string() }),
        z.object({
          kind: z.literal('images'),
          images: z.array(image()).min(1),
          alt: z.array(z.string()),
          concept: z.boolean().default(false),
        }),
      ]),
    }),
});

export const collections = { projects };
