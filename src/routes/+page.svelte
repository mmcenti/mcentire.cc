<script>
	import { resolve } from '$app/paths';

	const metrics = [
		{ value: '34M+', label: 'Daily GraphQL requests' },
		{ value: '298M+', label: 'Daily downstream API calls' },
		{ value: '29K', label: 'Peak requests per second' },
		{ value: '<60ms', label: 'p50 subgraph latency' }
	];
	const systems = [
		{ number: '01', title: 'Cross-org GraphQL platform', text: 'Led platform convergence across two organizations, replacing approximately 3,500 lines of endpoint boilerplate with a declarative transformation model for Credit Card Accounts and Transactions subgraphs.' },
		{ number: '02', title: 'Runtime latency and allocation', text: 'Rebuilt a core Go parsing pipeline with a single-pass AST parser and shadow-mode asynchronous validation, reducing latency by 20x and memory allocations by 91%.' },
		{ number: '03', title: 'Governance SDK and reliability', text: 'Built a Go governance adapter SDK with CI performance-regression gating and RED-method alerting. It was approximately 50% faster and used 28% fewer allocations than the legacy Python implementation.' }
	];
	const products = [
		{ number: '01', name: 'Lectern', url: 'https://uselectern.org', description: 'A sermon hosting and audio platform built for churches.' },
		{ number: '02', name: 'Stash', url: 'https://github.com/mmcenti/stash', description: 'An open-source wishlist and gift-tracking app for families and small groups—no buyer accounts required.' },
		{ number: '03', name: 'Glovebox', url: 'https://glovebox.mcentire.cc', description: 'A car maintenance tracker for logging service history, parts inventory, and cost per mile.' }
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
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@400;500;600&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet" />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
	<a class="brand" href="#top" aria-label="mcentire.cc home"><img src={resolve('/logo.svg')} alt="" width="40" height="30" /><span>mcentire.cc</span></a>
	<nav class="navigation" aria-label="Main navigation"><a href="#systems">Systems</a><a href="#products">Products</a><a href="#about">About</a><a href="mailto:morgan@mcentire.cc">Email</a></nav>
</header>

<main id="main">
	<section class="hero wrap" id="top" aria-labelledby="hero-title">
		<div class="hero-copy">
			<p class="eyebrow">Morgan McEntire <span>·</span> Greenville, SC</p>
			<h1 id="hero-title">Backend systems<br />and Go software.</h1>
			<p class="hero-description">Lead Software Engineer at Capital One working on high-scale Go and GraphQL infrastructure. Outside of work, I’m usually in the shop woodworking, lifting, or spending time with my family.</p>
		</div>
		<figure class="portrait"><img src={resolve('/profile.jpeg')} alt="Morgan McEntire" width="600" height="600" /><figcaption><span>Morgan McEntire</span><span>Greenville, SC</span></figcaption></figure>
	</section>

	<section class="scale" aria-labelledby="scale-title"><div class="wrap scale-inner">
		<div class="scale-heading"><p class="section-label">01 / Production</p><h2 id="scale-title">Scale &amp; Reliability</h2><p>Capital One infrastructure</p></div>
		<dl class="metrics">{#each metrics as metric}<div><dd>{metric.value}</dd><dt>{metric.label}</dt></div>{/each}</dl>
	</div></section>

	<section class="section wrap" id="systems" aria-labelledby="systems-title">
		<div class="section-heading"><p class="section-label">02 / Engineering</p><h2 id="systems-title">Selected Systems</h2><p>Backend and platform work at Capital One.</p></div>
		<div class="rows">{#each systems as system}<article class="work-row"><span class="row-number">{system.number}</span><h3>{system.title}</h3><p>{system.text}</p></article>{/each}</div>
	</section>

	<section class="section wrap" id="products" aria-labelledby="products-title">
		<div class="section-heading"><p class="section-label">03 / Independent software</p><h2 id="products-title">Software I’ve Shipped</h2><p>Products built outside of work.</p></div>
		<div class="rows">{#each products as product}<article class="work-row product-row"><span class="row-number">{product.number}</span><h3><a href={product.url}>{product.name} <span aria-hidden="true">↗</span></a></h3><p>{product.description}</p></article>{/each}</div>
	</section>

	<section class="section wrap about" id="about" aria-labelledby="about-title"><div><p class="section-label">04 / Outside of work</p><h2 id="about-title">Beyond the work.</h2></div><p>Outside of software, I spend time woodworking in the garage, working on projects around the house and yard, and lifting weights. I live in Greenville with my family.</p></section>
</main>
<footer class="site-footer wrap"><div><strong>Morgan McEntire</strong><span>Greenville, SC</span></div><nav aria-label="Footer links"><a href="mailto:morgan@mcentire.cc">Email</a><a href="https://github.com/mmcenti">GitHub</a><a href="/resume.pdf">Resume</a></nav><span>© {new Date().getFullYear()} Morgan McEntire</span></footer>
