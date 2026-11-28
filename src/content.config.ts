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
      group: z.enum(['business-marketing', 'finance']).default('business-marketing'), // Selected Work subsection
      order: z.number().default(100), // lower numbers appear first (within its group)
      draft: z.boolean().default(true),
      repository: z.url().optional(),
      repositoryLabel: z.string().optional(), // shown as plain text until `repository` has a URL
      materials: z.url().optional(),
      materialsLabel: z.string().default('View supporting materials'),
      // Extra external links for the end-of-page CTA (e.g. the brand's social profile)
      links: z.array(z.object({ label: z.string(), url: z.url() })).default([]),
      report: z.string().optional(), // file in public/, e.g. 'reports/my-report.pdf'
      reportLabel: z.string().default('Full report (PDF)'),
      // Optional next case in a series (e.g. a multi-project pipeline). Linked from the end-of-page CTA;
      // shown as "coming soon" until a case with that file name exists.
      next: z.object({ slug: z.string(), label: z.string() }).optional(),
    }),
});

export const collections = { projects };
