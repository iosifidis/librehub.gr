import type { CollectionEntry } from 'astro:content';

/**
 * Derive a clean URL slug from a software collection entry ID.
 */
export function getSoftwareSlug(entry: Pick<CollectionEntry<'software'>, 'id'>): string {
  return entry.id.replace(/\.md$/, '');
}

/**
 * Extract sorted, unique category names from software entries using Greek locale collation.
 */
export function getUniqueCategories(entries: Pick<CollectionEntry<'software'>, 'data'>[]): string[] {
  return [...new Set(entries.flatMap((entry) => entry.data.categories))].sort((a, b) =>
    a.localeCompare(b, 'el')
  );
}

/**
 * Sort software entries with featured items first, then alphabetically by title (Greek locale).
 */
export function sortSoftwareEntries<T extends Pick<CollectionEntry<'software'>, 'data'>>(entries: T[]): T[] {
  return [...entries].sort((a, b) => {
    if (a.data.featured && !b.data.featured) return -1;
    if (!a.data.featured && b.data.featured) return 1;
    return a.data.title.localeCompare(b.data.title, 'el');
  });
}
