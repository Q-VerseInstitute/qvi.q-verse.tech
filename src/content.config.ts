import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const documents = defineCollection({
  loader: glob({
    pattern: '**/*.md',
    base: './src/content/documents',
    generateId: ({ entry }) => entry.replace(/\.md$/, ''),
  }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    category: z.string(),
    author: z.string(),
    authorPosition: z.string(),
    department: z.string(),
    created: z.string(),
    modified: z.string(),
    classification: z.enum(['PUBLIC', 'INTERNAL', 'RESTRICTED', 'SECRET', 'TOP SECRET']),
    status: z.enum(['DRAFT', 'ACTIVE', 'ARCHIVED', 'RESTRICTED', 'COMPROMISED', 'DELETED']),
    layer: z.string().nullable(),
    experiment: z.string().nullable(),
    tags: z.array(z.string()).default([]),
    version: z.string(),
  }),
});

export const collections = { documents };
