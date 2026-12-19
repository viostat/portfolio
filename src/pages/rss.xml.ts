import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { site } from '../data/site';
import { published, researchHref } from '../lib/content';

/* One feed for new projects, research and notes. */
export async function GET(context: APIContext) {
  const projects = (await published('projects')).map((p) => ({
    title: p.data.title,
    description: p.data.description,
    pubDate: p.data.date,
    link: `/projects/${p.id}/`,
  }));
  const research = (await published('research'))
    .filter((r) => !r.data.project)
    .map((r) => ({
      title: r.data.title,
      description: r.data.abstract,
      pubDate: r.data.date,
      link: researchHref(r),
    }));
  const notes = (await published('notes')).map((n) => ({
    title: n.data.title,
    description: n.data.summary,
    pubDate: n.data.date,
    link: `/notes/${n.id}/`,
  }));
  return rss({
    title: `${site.name} — new work`,
    description: site.description,
    site: context.site ?? site.url,
    items: [...projects, ...research, ...notes].sort((a, b) => b.pubDate.getTime() - a.pubDate.getTime()),
    customData: '<language>en</language>',
  });
}
