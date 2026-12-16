# Morgan McEntire — Engineering Site

Install with `npm ci` and start the local development server with `npm run dev`.
Run `npm run build` to create the Vercel deployment output.

## Deploy to Vercel

Import the repository with Vercel’s detected SvelteKit framework preset. Keep the
default build and output settings. The Vercel adapter prerenders the site and deploys `/og` as a Node.js function. No environment variables are required.

## Update content

- Edit the homepage and profile links in `src/routes/+page.svelte`.
- Replace `static/resume.pdf` to update the résumé download.
- Add a trusted Markdown file to `src/lib/writing/` with a lowercase,
  hyphen-separated filename and a first line of `# Post title`. The filename
  becomes the slug. The build lists the post on the homepage and writes
  `/writing/<slug>/`.
