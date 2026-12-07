import { notes } from '$lib/server/writing';

export function load() {
  return { notes: notes.map(({ slug, title }) => ({ slug, title })) };
}
