import { defineCollection, z } from 'astro:content';

const projects = defineCollection({
  type: 'content',
  schema: z.object({
    title: z.string(),
    kicker: z.string(),
    stack: z.string(),
    summary: z.string(),
    order: z.number(),
    repo: z.string().url(),
    toc: z.array(
      z.object({
        id: z.string(),
        label: z.string(),
      }),
    ),
  }),
});

export const collections = { projects };
