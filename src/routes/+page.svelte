<script>
	import { resolve } from '$app/paths';

	const resume = 'https://docs.google.com/document/d/1EWNe0iRcdIs6HjnAx1YkVuqYUS6cbqObo0Q8OkKs1P4/edit?tab=t.0';
	const metrics = [
		{ value: '34M+', label: 'Daily federated requests' },
		{ value: '298M', label: 'Downstream API calls / day' },
		{ value: '29k', label: 'Peak TPS' },
		{ value: '<60ms', label: 'p50 latency' }
	];
	const systems = [
		{ number: '01', title: 'Cross-Org Platform Convergence', text: 'Authored 5 ADRs and a Go adapter SDK to unify 8 downstream domain APIs, aligning engineering, product, operations, and support around both the technical platform and how it serves the business.', tags: ['ADRs', 'Go', 'Platform'] },
		{ number: '02', title: 'GraphQL Federation & Subgraph Architecture', text: 'Led multi-team schema governance and contract clarity, helping partner teams adopt a federated platform serving 34M+ daily requests.', tags: ['Architecture', 'Federation', 'Governance'] },
		{ number: '03', title: 'High-Throughput Runtime & Latency Optimization', text: 'Eliminated reflection and serialization bottlenecks on hot-path Go services, cutting p99 tail latency and ECS compute overhead at 29k peak TPS.', tags: ['Go', 'ECS', 'Tail Latency'] }
	];
	const products = [
		{ number: '01', name: 'Lectern', url: 'https://uselectern.org', description: 'Spoken-word audio publishing with loudness normalization and automated podcast feeds.', tags: ['Go', 'Svelte', 'FFmpeg', 'Fly.io'] },
		{ number: '02', name: 'Glovebox', url: 'https://glovebox.mcentire.cc', description: 'Private vehicle maintenance tracking, built to keep the details in one place.', tags: ['Go', 'SQLite', 'Fly.io'] },
		{ number: '03', name: 'Stash', url: 'https://github.com/mmcenti/stash', description: 'An open-source, self-hosted wishlist app for families and small groups.', tags: ['Go', 'SvelteKit', 'SQLite'] }
	];
</script>

<svelte:head>
	<title>Morgan McEntire | Distributed Systems & Platform Engineering</title>
	<meta name="description" content="Morgan McEntire is a software engineer in Greenville, SC leading distributed systems, platform architecture, and high-throughput Go services." />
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
				<p class="hero-kicker">Engineering systems that hold up.</p>
				<h1 id="hero-title">Morgan<br />McEntire<span class="period">.</span></h1>
				<p class="hero-description">At Capital One, I lead cross-org platform convergence across engineering, product, operations, and support. I build durable architecture and high-throughput Go systems that scale cleanly across partner teams.</p>
				<div class="hero-actions"><a class="button button-primary" href={resume}>View Resume <span aria-hidden="true">↗</span></a><a class="button button-outline" href="mailto:morgan@mcentire.cc">Get in Touch <span aria-hidden="true">↗</span></a></div>
			</div>
			<p class="hero-foot mono">Architecture <span> / </span> Alignment <span> / </span> Delivery</p>
		</div>
		<aside class="system-index" aria-label="Core domains">
			<div class="index-top"><span>Engineering practice</span><span>Index / 01–04</span></div>
			<div class="index-title"><img class="profile-photo" src={resolve('/profile.jpeg')} alt="Morgan McEntire" width="160" height="160" /><p>Built for<br />what’s next<span class="period">.</span></p></div>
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
		<div class="system-cards">{#each systems as system}<article class="system-card"><div class="card-top"><span>System / {system.number}</span><span aria-hidden="true">↗</span></div><h3>{system.title}</h3><p>{system.text}</p><ul class="tags" aria-label="Domains">{#each system.tags as tag}<li>{tag}</li>{/each}</ul></article>{/each}</div>
	</section>

	<section class="products section" id="products" aria-labelledby="products-title">
		<div class="section-heading"><div><p class="section-label">02 / Independent work</p><h2 id="products-title">Shipped Products<span class="period">.</span></h2></div><p class="section-intro">Ideas carried from first sketch to working software.</p></div>
		<div class="product-grid">{#each products as product}<article class="product-card"><div class="card-top"><span>Product / {product.number}</span><span aria-hidden="true">↗</span></div><h3><a href={product.url}>{product.name}<span class="sr-only"> (opens product)</span></a></h3><p>{product.description}</p><ul class="tags" aria-label="Technology stack">{#each product.tags as tag}<li>{tag}</li>{/each}</ul></article>{/each}</div>
	</section>

	<section class="about section" id="about" aria-labelledby="about-title"><div><p class="section-label">03 / About &amp; offline</p><h2 id="about-title">Built to<br />last<span class="period">.</span></h2></div><div class="about-copy"><p>I’m a backend and platform engineer based in Greenville, SC. I care as much about clear contracts and helping teams work together as I do about the systems themselves.</p><p>I like building things that hold up under real-world wear, whether that’s resilient distributed systems or hardwood furniture in my garage workshop.</p><p>Outside of software, I’m a husband and dad, a weekend woodworker, and a longtime lifter chasing youth. Most mornings start with dialing in a pour-over, and most evenings you’ll catch me cheering on the Atlanta Braves.</p><a class="text-link" href="mailto:morgan@mcentire.cc">Start a conversation <span aria-hidden="true">↗</span></a></div></section>
</main>
<footer class="site-footer"><span>© {new Date().getFullYear()} Morgan McEntire</span><span>Greenville, SC / Built with intent</span><a href="#top">Back to top ↑</a></footer>
