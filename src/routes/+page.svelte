<script>
	import { resolve } from '$app/paths';

	const resume = '/resume.pdf';
	const links = [
		{ label: 'GitHub', href: 'https://github.com/mmcenti' },
		{ label: 'LinkedIn', href: 'https://www.linkedin.com/in/morganmcentire' },
		{ label: 'Resume (PDF)', href: resume },
		{ label: 'Email', href: 'mailto:morgan@mcentire.cc' }
	];
	const metrics = [
		{ value: '34M+', label: 'Daily GraphQL Requests' },
		{ value: '298M+', label: 'Daily Downstream API Calls' },
		{ value: '29K', label: 'Peak Requests / Sec' },
		{ value: '<60ms', label: 'p50 Subgraph Latency' }
	];
	const systems = [
		{ number: '01', title: 'Cross-Org GraphQL Platform', text: 'Led two-org platform convergence, replacing ~3,500 lines of bespoke endpoint boilerplate with a declarative transformation model across Credit Card Accounts & Transactions subgraphs.', tags: ['Go', 'GraphQL', 'Federated Subgraphs'], metric: '~3,500 lines replaced' },
		{ number: '02', title: 'Runtime Latency & Allocation Optimization', text: 'Rebuilt the core Go parsing pipeline with a single-pass AST parser and shadow-mode async validation, cutting latency 20x and memory allocations by 91%.', tags: ['Go', 'AST Parsing', 'CI Gating'], metric: '20x lower latency · 91% fewer allocations' },
		{ number: '03', title: 'Governance-as-Code SDK & Reliability', text: 'Built a high-efficiency Go governance adapter SDK backed by CI performance-regression gating and RED-method alerting, improving speed and allocation efficiency over legacy Python.', tags: ['Go', 'Observability'], metric: '~50% faster · 28% fewer allocations' }
	];
	const products = [
		{ number: '01', name: 'Lectern', url: 'https://uselectern.org', link: 'Live', description: 'Spoken-word audio publishing with loudness normalization and automated podcast feeds.', stack: 'Go · Svelte · FFmpeg · Fly.io' },
		{ number: '02', name: 'Glovebox', url: 'https://glovebox.mcentire.cc', link: 'Live', description: 'Private vehicle maintenance tracking, built to keep the details in one place.', stack: 'Go · SQLite · Fly.io' },
		{ number: '03', name: 'Stash', url: 'https://github.com/mmcenti/stash', link: 'Repo', description: 'An open-source, self-hosted wishlist app for families and small groups.', stack: 'Go · SvelteKit · SQLite' }
	];
</script>

<svelte:head>
	<title>Morgan McEntire | Distributed Systems & Platform Engineering</title>
	<meta name="description" content="Staff &amp; Lead Backend Engineer building high-throughput Go, GraphQL, and distributed platform infrastructure." />
	<meta property="og:title" content="Morgan McEntire | Backend &amp; Platform Engineering" />
	<meta property="og:description" content="Staff &amp; Lead Backend Engineer building high-throughput Go, GraphQL, and distributed platform infrastructure." />
	<meta property="og:url" content="https://mcentire.cc/" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="https://mcentire.cc/og" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta property="og:image:alt" content="Morgan McEntire — Backend &amp; Platform Engineering" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Morgan McEntire | Backend &amp; Platform Engineering" />
	<meta name="twitter:description" content="Staff &amp; Lead Backend Engineer building high-throughput Go, GraphQL, and distributed platform infrastructure." />
	<meta name="twitter:image" content="https://mcentire.cc/og" />
	<link rel="preconnect" href="https://fonts.googleapis.com" />
	<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin="anonymous" />
	<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500;600;700&family=Space+Grotesk:wght@400;500;600;700&display=swap" rel="stylesheet" />
</svelte:head>

<a class="skip-link" href="#main">Skip to content</a>
<header class="site-header">
	<a class="brand" href="#top" aria-label="mcentire.cc home">
		<svg class="brand-mark" viewBox="0 0 54 40" aria-hidden="true"><path fill="currentColor" d="M2 8h9v4c2-3 5-5 9-5 4 0 7 2 8 5 2-3 6-5 10-5 7 0 10 5 10 12v17H38V20c0-3-1-5-4-5s-5 2-5 6v15H19V20c0-3-1-5-4-5s-4 2-4 6v15H2z"/><path fill="#8D99AE" d="M48 31h5v5h-5z"/></svg>
		<span>mcentire.cc</span>
	</a>
	<nav class="navigation" aria-label="Main navigation">
		<div class="nav-sections"><a href="#systems">Systems</a><a href="#products">Products</a><a href="#about">About</a></div>
		<div class="nav-contact"><a href="mailto:morgan@mcentire.cc">Email</a><a href="https://www.linkedin.com/in/morganmcentire">LinkedIn</a><a href="https://github.com/mmcenti">GitHub</a><a href={resume}>Resume <span aria-hidden="true">↗</span></a></div>
	</nav>
</header>

<main id="main">
	<section class="hero" id="top" aria-labelledby="hero-title">
		<div class="hero-main">
			<p class="eyebrow">Distributed systems &amp; platform architecture <span>//</span> Greenville, SC</p>
			<div class="hero-copy">

				<h1 id="hero-title">Morgan<br />McEntire<span class="period">.</span></h1>
				<p class="hero-description">Staff &amp; Lead Backend Engineer — High-throughput Go, GraphQL, and distributed platform infrastructure.</p>
				<nav class="hero-actions" aria-label="Professional links">{#each links as link}<a href={link.href}>{link.label} <span aria-hidden="true">↗</span></a>{/each}</nav>
			</div>
			<p class="hero-foot mono">Architecture <span> / </span> Alignment <span> / </span> Delivery</p>
		</div>
		<aside class="system-index" aria-label="Core domains">
			<div class="index-top"><span>Engineering practice</span><span>Index / 01–04</span></div>
			<div class="index-title"><img class="profile-photo" src={resolve('/profile.jpeg')} alt="Morgan McEntire" width="160" height="160" /><p>Systems that<br />hold up<span class="period">.</span></p></div>
			<ol class="index-list">
				<li><span>01 //</span> Cross-org platform convergence &amp; ADRs</li>
				<li><span>02 //</span> GraphQL federation &amp; subgraph architecture</li>
				<li><span>03 //</span> High-throughput Go runtime &amp; tail-latency</li>
				<li><span>04 //</span> End-to-end shipped products</li>
			</ol>
			<div class="index-bottom"><span>Systems thinking</span><span>Production tested ↗</span></div>
		</aside>
	</section>

	<section class="systems section" id="systems" aria-labelledby="systems-title">
		<div class="section-heading"><div><p class="section-label">01 / Selected work</p><h2 id="systems-title">Selected Systems <span>&amp; Scale</span></h2></div><p class="section-intro">Architecture is a team sport. The work is making complex systems clear, dependable, and useful at scale.</p></div>
		<dl class="metrics">{#each metrics as metric}<div><dd>{metric.value}</dd><dt>{metric.label}</dt></div>{/each}</dl>
		<div class="system-cards">{#each systems as system}<article class="system-card"><div class="card-top"><span>System / {system.number}</span><span aria-hidden="true">↗</span></div><h3>{system.title}</h3><ul class="tags" aria-label="Technology stack">{#each system.tags as tag}<li>{tag}</li>{/each}</ul><p>{system.text}</p><div class="metric-pill">{system.metric}</div></article>{/each}</div>
	</section>

	<section class="products section" id="products" aria-labelledby="products-title">
		<div class="section-heading"><div><p class="section-label">02 / Independent work</p><h2 id="products-title">Shipped Products<span class="period">.</span></h2></div><p class="section-intro">Ideas carried from first sketch to working software.</p></div>
		<div class="product-grid">{#each products as product}<article class="product-card"><div class="card-top"><span>Product / {product.number}</span><span aria-hidden="true">↗</span></div><h3>{product.name}</h3><p>{product.description}</p><div class="product-bottom"><span class="stack-badge">{product.stack}</span><a class="product-link" href={product.url}>{product.link} <span aria-hidden="true">↗</span><span class="sr-only"> — {product.name}</span></a></div></article>{/each}</div>
	</section>

	<section class="about section" id="about" aria-labelledby="about-title"><div><p class="section-label">03 / About &amp; offline</p><h2 id="about-title">Beyond the<br />work<span class="period">.</span></h2></div><div class="about-copy"><p>I’m a backend and platform engineer based in Greenville, SC.</p><p>I like building things that hold up under real-world wear, whether that’s resilient distributed systems or hardwood furniture in my garage workshop.</p><p>Outside of software, I’m a husband and dad, a weekend woodworker, and a longtime lifter chasing youth. Most mornings start with dialing in a pour-over, and most evenings you’ll catch me cheering on the Atlanta Braves.</p><a class="text-link" href="mailto:morgan@mcentire.cc">Start a conversation <span aria-hidden="true">↗</span></a></div></section>
</main>
<footer class="site-footer"><span>Greenville, SC</span><span>Open to Staff / Senior Backend &amp; Platform roles</span><nav aria-label="Footer links">{#each links as link}<a href={link.href}>{link.label === 'Resume (PDF)' ? 'Resume' : link.label}</a>{/each}</nav></footer>
