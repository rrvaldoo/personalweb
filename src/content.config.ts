import { defineCollection, z } from 'astro:content';
import { file } from 'astro/loaders';

// Schema locked in from the planning stage. `category` keeps `web-app` as an
// option even though no current project uses it, so a future project doesn't
// require a schema migration.
//
// Loader points at ONE editable array file (projects.json) — add/edit/remove
// a project by editing that file only; no UI code changes needed.
const projectsCollection = defineCollection({
  loader: file('src/content/projects/projects.json'),
  schema: ({ image }) => z.object({
    id: z.string(),
    title: z.string(),
    category: z.enum(['bi-dashboard', 'predictive-model', 'web-app']),
    year: z.number().nullable(), // null = not yet specified by the user
    project_type: z.enum(['Individual', 'Team']),
    summary: z.string(),
    problem: z.string(),
    approach: z.string(),
    result: z.string(),
    tech_stack: z.array(z.string()),
    tools: z.array(z.string()).default([]),
    image_urls: z.array(image()),
    live_link: z.string().url().nullable(),
    repo_link: z.string().url().nullable(),
    featured: z.boolean().default(false),
  }),
});

export const collections = {
  projects: projectsCollection,
};
