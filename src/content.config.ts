import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// One Markdown file per case study in src/content/projects/.
// The file name becomes the URL: my-case.md → /work/my-case/
const projects = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z.string(),
      tags: z.array(z.string()).default([]),
      cover: image(),
      coverAlt: z.string(),
      showCoverOnPage: z.boolean().default(true), // false = cover only on the Home card
      // Optional key figures shown under the description (keep it to 3–4)
      highlights: z.array(z.object({ value: z.string(), label: z.string() })).max(4).default([]),
      order: z.number().default(100), // lower numbers appear first
      draft: z.boolean().default(true),
      repository: z.url().optional(),
      materials: z.url().optional(),
    }),
});

export const collections = { projects };
