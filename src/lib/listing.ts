import type { CollectionEntry } from 'astro:content';
import { researchHref } from './content';

/** Normalises projects and research entries into the props a ProjectRow needs. */
export function projectRowProps(e: CollectionEntry<'projects'>) {
  const d = e.data;
  return {
    href: `/projects/${e.id}/`,
    title: d.title,
    description: d.description,
    meta: [d.period, d.team, d.status, d.result],
    tags: d.tags,
    image: d.thumbnail,
    sketch: d.sketch,
    alt: d.thumbnailAlt,
    kind: d.thumbnailKind,
    draft: d.draft,
    order: d.order,
  };
}

export function researchRowProps(e: CollectionEntry<'research'>) {
  const d = e.data;
  return {
    href: researchHref(e),
    title: d.title,
    description: d.summary,
    meta: [d.period, d.authors.length > 1 ? 'Team' : 'Individual', d.status],
    tags: d.tags,
    image: d.thumbnail,
    sketch: d.sketch,
    alt: d.thumbnailAlt ?? d.title,
    kind: d.thumbnailKind ?? 'illustration',
    draft: d.draft,
    order: d.order,
  };
}
