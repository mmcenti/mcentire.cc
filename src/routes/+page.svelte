<script>
	import Terrain from '$lib/Terrain.svelte';
	import { resolve } from '$app/paths';

	const linkedIn = 'https://www.linkedin.com/in/morganmcentire';
	const metrics = [
		{ value: '34M+', label: 'Daily GraphQL requests' },
		{ value: '298M+', label: 'Daily downstream API calls' },
		{ value: '29K', label: 'Peak requests per second' },
		{ value: '<60ms', label: 'p50 subgraph latency' }
	];
	const systems = [
		{ title: 'Cross-org GraphQL platform', text: 'Led platform convergence across two organizations, replacing approximately 3,500 lines of endpoint boilerplate with a declarative transformation model for Credit Card Accounts and Transactions subgraphs.' },
		{ title: 'Runtime latency and allocation', text: 'Rebuilt a core Go parsing pipeline with a single-pass AST parser and shadow-mode asynchronous validation, reducing latency by 20x and memory allocations by 91%.' },
		{ title: 'Governance SDK and reliability', text: 'Built a Go governance adapter SDK with CI performance-regression gating and RED-method alerting. It was approximately 50% faster and used 28% fewer allocations than the legacy Python implementation.' }
	];
	const products = [
		{ name: 'Lectern', url: 'https://uselectern.org', description: 'A sermon hosting and audio platform built for churches.' },
		{ name: 'Stash', url: 'https://github.com/mmcenti/stash', description: 'An open-source wishlist and gift-tracking app for families and small groups—no buyer accounts required.' },
		{ name: 'Glovebox', url: 'https://glovebox.mcentire.cc', description: 'A car maintenance tracker for logging service history, parts inventory, and cost per mile.' }
	];
</script>

<svelte:head>
	<title>Morgan McEntire | Backend Systems and Go Software</title>
	<meta name="description" content="Morgan McEntire is a lead software engineer working on Go and GraphQL infrastructure in Greenville, SC." />
	<meta property="og:title" content="Morgan McEntire | Backend Systems and Go Software" />
	<meta property="og:description" content="Lead software engineer working on Go and GraphQL infrastructure in Greenville, SC." />
	<meta property="og:url" content="https://mcentire.cc/" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="https://mcentire.cc/og" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="https://mcentire.cc/og" />
</svelte:head>

{#snippet arrow()}
	<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg>
{/snippet}

<a class="skip-link" href="#main">Skip to content</a>
<header class="wrap" id="top">
	<a href="#top" aria-label="Morgan McEntire home"><img src={resolve('/logo.svg')} alt="" width="58" height="39" /></a>
	<nav aria-label="Main navigation">
		<a href="#systems">Work</a><a href="#products">Projects</a><a href="#about">About</a>
		<a class="resume" href={resolve('/resume.pdf')}>Résumé {@render arrow()}</a>
	</nav>
</header>

<main id="main" class="wrap">
	<section class="hero" aria-labelledby="name">
		<div>
			<p class="label">Lead Software Engineer</p>
			<h1 id="name">Morgan<br/>McEntire<span>.</span></h1>
			<p class="intro">I build backend systems at <strong>Capital One</strong>, working with Go and GraphQL at scale.</p>
			<div class="actions">
				<a class="button" href="mailto:morgan@mcentire.cc">Get in touch {@render arrow()}</a>
				<a href="https://github.com/mmcenti">
					<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.49c-2.23.49-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.24.83 1.24.83.72 1.23 1.88.87 2.34.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.68 7.68 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.88 3.75-3.66 3.95.29.25.54.74.54 1.5v2.19c0 .22.15.46.55.39A8 8 0 0 0 8 0Z"/></svg>
					GitHub
				</a>
				<a href={linkedIn}>
					<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
						<rect width="20" height="20" rx="2" fill="currentColor"/>
						<path fill="var(--paper)" d="M3 7h3v10H3zM8 7h2.9v1.4C11.5 7.4 12.5 6.8 14 6.8c3 0 3.5 2 3.5 4.6V17h-3v-5.1c0-1.3-.2-2.4-1.6-2.4-1.5 0-1.9 1.1-1.9 2.6V17H8Z"/>
						<circle cx="4.5" cy="4" r="1.7" fill="var(--paper)"/>
					</svg>
					LinkedIn
				</a>
			</div>
		</div>
		<figure>
			<Terrain/>
			<figcaption>
				<span><svg width="15" height="16" viewBox="0 0 16 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 7q0 4-6 10Q2 11 2 7a6 6 0 1 1 12 0Z"/><circle cx="8" cy="7" r="2"/></svg> Paris Mountain, SC</span>
				<span>34.94° N &nbsp; 82.41° W</span>
			</figcaption>
		</figure>
	</section>

	<section class="scale" aria-label="Capital One production metrics">
		<h2 class="label">In production</h2>
		<dl>{#each metrics as metric}<div><dt>{metric.label}</dt><dd>{metric.value}</dd></div>{/each}</dl>
	</section>

	<section class="block" id="systems">
		<div><p class="label">Capital One</p><h2>Selected work</h2></div>
		<div>{#each systems as system}
			<article><h3>{system.title}</h3><p>{system.text}</p></article>
		{/each}</div>
	</section>

	<section class="block" id="products">
		<div><p class="label">Independent software</p><h2>Projects</h2></div>
		<div>{#each products as product}
			<a class="project" href={product.url}><h3>{product.name} {@render arrow()}</h3><p>{product.description}</p></a>
		{/each}</div>
	</section>

	<section class="block" id="about">
		<div><p class="label">About me</p><h2>Off the clock</h2></div>
		<div class="about">
			<img src={resolve('/profile.jpeg')} alt="Morgan McEntire" width="160" height="160" loading="lazy"/>
			<p>I live in Greenville, South Carolina, with my family. Outside of software, you’ll usually find me woodworking in the garage, lifting weights, or tackling a project around the house or yard.</p>
		</div>
	</section>
</main>
<footer class="wrap"><span>© {new Date().getFullYear()} Morgan McEntire</span><a href="mailto:morgan@mcentire.cc">morgan@mcentire.cc {@render arrow()}</a><a href={linkedIn}>LinkedIn {@render arrow()}</a><a href="#top">Back to top ↑</a></footer>
