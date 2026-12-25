export const email = 'morgan@mcentire.cc';
export const github = 'https://github.com/mmcenti';
export const linkedIn = 'https://www.linkedin.com/in/morganmcentire';

export const projects = [
	{
		name: 'Lectern',
		url: 'https://uselectern.org',
		description: 'A sermon hosting and audio platform built for churches.',
		ownership: 'Sole engineer, from schema to production. I built the Go API, the audio processing worker, the listener and admin web app, and subscription billing, and I run the deployment.'
	},
	{
		name: 'Stash',
		url: 'https://github.com/mmcenti/stash',
		description: 'An open-source wishlist and gift-tracking app for families and small groups—no buyer accounts required.',
		ownership: 'Author and maintainer. It ships as a single Go binary with the SvelteKit frontend embedded and SQLite for storage, documented so other people can host it themselves.'
	},
	{
		name: 'Glovebox',
		url: 'https://glovebox.mcentire.cc',
		description: 'A car maintenance tracker for logging service history, parts inventory, and cost per mile.',
		ownership: 'Sole engineer. I designed the data model and built the Go API, SvelteKit frontend, invite-only accounts, and scheduled email digests, and I run it in production.'
	}
];
