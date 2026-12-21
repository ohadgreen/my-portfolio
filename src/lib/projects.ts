import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../i18n/locale';

export type Project = CollectionEntry<'projects'>;
export type Media = Project['data']['media'];

/** The given locale's projects, in display order. */
export async function projectsFor(locale: Locale): Promise<Project[]> {
  const all = await getCollection('projects', (e: Project) => e.id.startsWith(`${locale}/`));
  return all.sort((a: Project, b: Project) => a.data.order - b.data.order);
}

/** Each project's colour, taken from the balloons in the profile photo. */
export const projectHue: Record<string, string> = {
  sentimentor: 'var(--red)',
  'spot-my-kid': 'var(--green)',
  'x-caps': 'var(--sky)',
};
