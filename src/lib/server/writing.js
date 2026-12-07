const files = import.meta.glob('../writing/*.md', {
  eager: true,
  import: 'default',
  query: '?raw'
});

export const notes = Object.entries(files).map(([path, markdown]) => {
  const slug = path.slice(path.lastIndexOf('/') + 1, -3);
  const [heading, ...lines] = markdown.trim().split(/\r?\n/);
  const title = heading.match(/^#\s+(.+)$/)?.[1];

  if (!title || !/^[a-z0-9]+(?:-[a-z0-9]+)*$/.test(slug)) {
    throw new Error(`Use a lowercase hyphenated filename and a leading title heading in ${path}`);
  }

  return { slug, title, body: lines.join('\n').trim() };
}).sort((a, b) => a.slug.localeCompare(b.slug));
