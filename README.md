# Morgan McEntire — Engineering Site

Install with `npm ci` and start the local development server with `npm run dev`.
Run `npm run build` to create the Vercel deployment output.

## Deploy to Vercel

Import the repository with Vercel’s detected SvelteKit framework preset. Keep the
default build and output settings. The Vercel adapter prerenders the site and deploys `/og` as a Node.js function. No environment variables are required.

## Update content

- Edit the personal homepage in `src/routes/+page.svelte` and the career page in `src/routes/work/+page.svelte`.
- Edit profile links and project descriptions in `src/lib/site.js`.
- Add a trusted Markdown file to `src/lib/writing/` with a lowercase,
  hyphen-separated filename and a first line of `# Post title`. The filename
  becomes the slug. The build lists the post on the homepage and writes
  `/writing/<slug>/`.

## Paris Mountain illustration

The hero uses a local 93 × 64 grid of elevations in metres from the
[USGS 3DEP 1/3 arc-second DEM](https://prd-tnm.s3.amazonaws.com/StagedProducts/Elevation/13/TIFF/current/n35w083/USGS_13_n35w083.tif)
(tile n35w083, December 2026, ETag 9c7cb8e377b2972a40747612a0a261e5-90).
No elevation service is needed at runtime.

To reproduce `src/lib/paris-mountain.json`, use zero-based column i and row j.
The summit at source pixel (6364, 637) is at grid position (36, 26).
For each grid point, sample the raster at the nearest pixel to

- x = 6364 + (72 × (i − 36) − 54 × (j − 26)) / 8.46
- y = 637 + (54 × (i − 36) + 72 × (j − 26)) / 10.27

Average the surrounding 19 × 19 pixels including the centre and round to
whole metres. This smooths fine features for a grid spacing of about 90 m.
The view is from the southwest. The SVG exaggerates vertical relief for
legibility. The sun is decorative.
