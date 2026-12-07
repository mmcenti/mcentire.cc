import { error } from '@sveltejs/kit';
import { marked } from 'marked';
import { notes } from '$lib/server/writing';

export function entries() {
  return notes.map(({ slug }) => ({ slug }));
}

export async function load({ params }) {
  const note = notes.find(({ slug }) => slug === params.slug);
  if (!note) error(404, 'Engineering note not found');

  // Sources are trusted Markdown files committed to this repository.
  return { title: note.title, html: await marked.parse(note.body) };
}
