<script>
	import Hero from '$lib/Hero.svelte';
	import Icon from '$lib/Icon.svelte';
	import { resolve } from '$app/paths';
	import { email, github, projects } from '$lib/site';
</script>

<svelte:head>
	<title>Morgan McEntire</title>
	<meta name="description" content="Husband, dad, and builder in Greenville, SC." />
	<meta property="og:title" content="Morgan McEntire" />
	<meta property="og:description" content="Husband, dad, and builder in Greenville, SC." />
	<meta property="og:url" content="https://mcentire.cc/" />
	<meta property="og:type" content="website" />
	<meta property="og:image" content="https://mcentire.cc/og" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:image" content="https://mcentire.cc/og" />
</svelte:head>

<main id="main" class="wrap">
	<Hero label="Greenville, SC">
		{#snippet title()}Morgan<br/>McEntire{/snippet}
		<p class="intro">Husband, dad, and builder in Greenville, SC. I write backend Go systems at Capital One by day, and spend the rest of my time in the garage workshop, working in the yard, running, and making tools I actually use.</p>
		<div class="actions">
			<a class="button quiet" href="mailto:{email}">Get in touch <Icon name="arrow"/></a>
			<a href={github}><Icon name="github"/> GitHub</a>
		</div>
	</Hero>

	<section class="block" id="about">
		<div><p class="label">About me</p><h2>Off the clock</h2></div>
		<div class="about">
			<img src={resolve('/profile.jpeg')} alt="Morgan McEntire" width="160" height="160" loading="lazy"/>
			<p>I live in Greenville, South Carolina, with my family. Outside of software, you’ll usually find me woodworking in the garage, lifting weights, or tackling a project around the house or yard.</p>
		</div>
	</section>

	<section class="block" id="products">
		<div><p class="label">Independent software</p><h2>Projects</h2></div>
		<div>{#each projects as project}
			<a class="project" href={project.url}><h3>{project.name} <Icon name="arrow"/></h3><p>{project.description}</p></a>
		{/each}</div>
	</section>
</main>
