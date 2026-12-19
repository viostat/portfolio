import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/*
 * Content model. Every entry is a Markdown/MDX file in src/content/<collection>/.
 * Files whose name starts with "_" are ignored (use them as templates).
 * `draft: true` keeps an entry out of the public build (see README).
 */

const link = z.object({ label: z.string(), href: z.string() });

/** Built-in SVG sketches that can stand in for a thumbnail when no real image exists. */
export const sketchNames = ['atwood', 'route', 'fourbar', 'rn'] as const;
const sketch = z.enum(sketchNames);

const projectStatus = z.enum(['Completed', 'Ongoing', 'In progress', 'Archived']);
const researchStatus = z.enum([
  'Working paper',
  'Independent investigation',
  'Computational study',
  'In progress',
  'Archived',
  'Preprint',
  'Published',
]);

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/projects' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      /** One sentence, shown under the title on the case-study page. */
      summary: z.string(),
      /** Two to four lines, shown in project lists. */
      description: z.string(),
      /** Used for sorting (newest first). */
      date: z.coerce.date(),
      /** Human-readable time span, e.g. "Jun – Oct 2025". */
      period: z.coerce.string(),
      duration: z.string().optional(),
      /** "Individual" or a short description of the team. */
      team: z.string(),
      /** What I personally did, in a few words. */
      contribution: z.string().optional(),
      tools: z.array(z.string()).default([]),
      status: projectStatus,
      /** Short verified result shown in the metadata line, if any. */
      result: z.string().optional(),
      tags: z.array(z.string()).default([]),
      thumbnail: image().optional(),
      sketch: sketch.optional(),
      thumbnailAlt: z.string(),
      /** Tells visitors what the thumbnail is. */
      thumbnailKind: z.enum(['photo', 'illustration', 'cad', 'plot', 'screenshot']),
      links: z.array(link).default([]),
      featured: z.boolean().default(false),
      /** Lower numbers come first on the homepage. */
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

const research = defineCollection({
  loader: glob({ pattern: '**/[^_]*.{md,mdx}', base: './src/content/research' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      abstract: z.string(),
      date: z.coerce.date(),
      period: z.coerce.string(),
      authors: z.array(z.string()).default(['A. Erguner']),
      area: z.string(),
      status: researchStatus,
      tags: z.array(z.string()).default([]),
      tools: z.array(z.string()).default([]),
      /** If set, the entry links to this project's case study instead of having its own page. */
      project: z.string().optional(),
      thumbnail: image().optional(),
      sketch: sketch.optional(),
      thumbnailAlt: z.string().optional(),
      thumbnailKind: z.enum(['photo', 'illustration', 'cad', 'plot', 'screenshot']).optional(),
      /** Manuscript, code, notebooks, data, references. Only real, working links. */
      links: z.array(link).default([]),
      featured: z.boolean().default(false),
      order: z.number().default(100),
      draft: z.boolean().default(false),
    }),
});

const notes = defineCollection({
  loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/notes' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      tags: z.array(z.string()).default([]),
      /** Drawing on the note's card in the sketchbook view. */
      sketch: sketch.optional(),
      image: image().optional(),
      /** Short handwritten caption for the sketchbook card. */
      caption: z.string().optional(),
      draft: z.boolean().default(false),
    }),
});

const work = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/work' }),
  schema: z.object({
    org: z.string(),
    role: z.string(),
    /** Optional progression of roles within the same organisation, oldest first. */
    roles: z.array(z.string()).optional(),
    start: z.coerce.string(),
    end: z.coerce.string().optional(),
    location: z.string().optional(),
    kind: z.enum(['experience', 'education']),
    summary: z.string().optional(),
    related: z.array(link).default([]),
    /** Lower numbers come first within each group. */
    order: z.number().default(100),
    draft: z.boolean().default(false),
  }),
});

export const collections = { projects, research, notes, work };
