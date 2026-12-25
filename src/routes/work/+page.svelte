<script>
	import Hero from '$lib/Hero.svelte';
	import Icon from '$lib/Icon.svelte';
	import { email, github, linkedIn, projects } from '$lib/site';

	const metrics = [
		{ value: '34M+', label: 'Daily GraphQL requests' },
		{ value: '298M', label: 'Daily downstream API calls' },
		{ value: '29K', label: 'Peak requests per second' },
		{ value: '<60ms', label: 'p50 subgraph latency' }
	];
	const systems = [
		{ title: 'Cross-org GraphQL platform', text: 'Led platform convergence across two organizations, replacing approximately 3,500 lines of endpoint boilerplate with a declarative transformation model for Credit Card Accounts and Transactions subgraphs.' },
		{ title: 'Runtime latency and allocation', text: 'Rebuilt a core Go parsing pipeline with a single-pass AST parser and shadow-mode asynchronous validation, reducing latency by 20x and memory allocations by 91%.' },
		{ title: 'Governance SDK and reliability', text: 'Built a Go governance adapter SDK with CI performance-regression gating and RED-method alerting. It was approximately 50% faster and used 28% fewer allocations than the legacy Python implementation.' }
	];
</script>

<svelte:head>
	<title>Work | Morgan McEntire</title>
	<meta name="description" content="Lead Software Engineer at Capital One working with Go and GraphQL federation at scale." />
	<meta property="og:title" content="Work | Morgan McEntire" />
	<meta property="og:description" content="Lead Software Engineer at Capital One working with Go and GraphQL federation at scale." />
	<meta property="og:url" content="https://mcentire.cc/work/" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="https://mcentire.cc/og?page=work" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="https://mcentire.cc/og?page=work" />
</svelte:head>

<main id="main" class="wrap">
	<Hero label="Morgan McEntire · Lead Software Engineer">
		{#snippet title()}Work{/snippet}
		<p class="intro">I’m a Lead Software Engineer at <strong>Capital One</strong>, working with Go and GraphQL federation at scale. I direct the architecture and technical lifecycle of the Credit Card Accounts and Transactions subgraphs.</p>
		<div class="actions">
			<a class="button" href="mailto:{email}">{email} <Icon name="arrow"/></a>
			<a href={github}><Icon name="github"/> GitHub</a>
			<a href={linkedIn}><Icon name="linkedin"/> LinkedIn</a>
		</div>
	</Hero>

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

	<section class="block" id="apps">
		<div><p class="label">Independent software</p><h2>Shipped apps</h2></div>
		<div>{#each projects as project}
			<a class="project" href={project.url}><h3>{project.name} <Icon name="arrow"/></h3><p>{project.ownership}</p></a>
		{/each}</div>
	</section>
</main>
