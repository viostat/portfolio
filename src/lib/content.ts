import { getCollection, type CollectionEntry } from 'astro:content';

/** Drafts are hidden unless the build is started with SHOW_DRAFTS=1 (see `npm run dev:drafts`). */
export const showDrafts = typeof process !== 'undefined' && process.env.SHOW_DRAFTS === '1';

type Key = 'projects' | 'research' | 'notes' | 'work';

export async function published<K extends Key>(key: K): Promise<CollectionEntry<K>[]> {
  const all = (await getCollection(key)) as CollectionEntry<K>[];
  return all.filter((e) => showDrafts || !(e.data as { draft?: boolean }).draft);
}

export const byDateDesc = (a: { data: { date: Date } }, b: { data: { date: Date } }) =>
  b.data.date.getTime() - a.data.date.getTime();

export const byOrder = (a: { data: { order: number } }, b: { data: { order: number } }) =>
  a.data.order - b.data.order;

export async function hasPublished(key: Key) {
  return (await published(key)).length > 0;
}

export function researchHref(e: CollectionEntry<'research'>) {
  return e.data.project ? `/projects/${e.data.project}/` : `/research/${e.id}/`;
}

export function formatMonth(d: Date) {
  return d.toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
}

export function formatShort(d: Date) {
  return d.toLocaleDateString('en-GB', { month: 'short', year: 'numeric', timeZone: 'UTC' });
}
