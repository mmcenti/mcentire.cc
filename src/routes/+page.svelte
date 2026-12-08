<script>
	import { resolve } from '$app/paths';

	let { data } = $props();

	const metrics = [
		{ value: '34M+', label: 'Daily requests' },
		{ value: '298M', label: 'Downstream API calls' },
		{ value: '29k', label: 'Peak TPS' },
		{ value: '<60ms', label: 'p50 latency' },
	];
</script>

<svelte:head>
	<title>Morgan McEntire — Lead Software Engineer</title>
	<meta
		name="description"
		content="Morgan McEntire, lead software engineer in Greenville, SC working on distributed systems, Go, high-throughput APIs, and GraphQL federation."
	/>
</svelte:head>

<header class="mb-9">
	<img
		src="{resolve('/profile.jpeg')}"
		alt="Morgan McEntire"
		width="128"
		height="128"
		class="mb-5 h-32 w-32 rounded-full border border-rule object-cover"
	/>
	<h1 class="text-4xl leading-tight font-bold tracking-tight sm:text-5xl">Morgan McEntire</h1>
	<p class="mt-3 text-base text-balance text-muted sm:text-lg">
		Lead Software Engineer — Distributed Systems, Go, High-Throughput APIs
	</p>
	<nav aria-label="Contact and profiles" class="mt-5">
		<ul class="flex flex-wrap gap-x-5 gap-y-2 font-mono text-sm">
			<li><a href="mailto:morgan@mcentire.cc">Email</a></li>
			<li><a href="https://www.linkedin.com/in/morganmcentire">LinkedIn</a></li>
			<li><a href="https://github.com/mmcenti">GitHub</a></li>
			<li>
				<a href="https://docs.google.com/document/d/1EWNe0iRcdIs6HjnAx1YkVuqYUS6cbqObo0Q8OkKs1P4/edit?tab=t.0">
					Resume
				</a>
			</li>
		</ul>
	</nav>
</header>

<main class="space-y-8">
	<section class="border-t border-rule pt-5" aria-labelledby="about">
		<h2 id="about" class="mb-3 text-xl font-semibold tracking-tight">About</h2>
		<div class="space-y-3 text-muted">
			<p>
				I’m a backend and platform engineer based in Greenville, SC. At Capital One, I lead cross-org GraphQL
				federation and high-throughput Go services, focusing as much on clear API contracts and helping partner
				teams adopt them cleanly as on raw latency.
			</p>
			<p>
				I like building things that hold up under real-world wear, whether that’s resilient distributed systems
				or hardwood furniture in my garage workshop.
			</p>
		</div>
	</section>

	<section class="border-t border-rule pt-5" aria-labelledby="systems">
		<h2 id="systems" class="mb-4 text-xl font-semibold tracking-tight">Selected Systems &amp; Scale</h2>

		<div>
			<h3 class="font-semibold">GraphQL Federation &amp; Subgraph Architecture</h3>
			<dl class="mt-3 grid grid-cols-2 gap-px overflow-hidden rounded-sm border border-rule bg-rule">
				{#each metrics as { value, label } (label)}
					<div class="flex flex-col-reverse justify-end bg-panel px-3 py-3 sm:px-4">
						<dt class="font-mono text-sm text-muted">{label}</dt>
						<dd class="font-mono text-2xl leading-tight font-semibold tracking-tight">{value}</dd>
					</div>
				{/each}
			</dl>
		</div>

		<div class="mt-5">
			<h3 class="font-semibold">High-Throughput Runtime &amp; Latency Optimization</h3>
			<p class="mt-1 text-muted">
				Eliminated reflection and serialization bottlenecks on hot-path Go services, cutting p99 tail latency
				and ECS compute overhead at 29k peak TPS.
			</p>
		</div>

		<div class="mt-5">
			<h3 class="font-semibold">Cross-Org Platform Convergence</h3>
			<p class="mt-1 text-muted">
				Authored 5 ADRs and a Go adapter SDK that unified 8 downstream domain APIs across engineering teams.
			</p>
		</div>
	</section>

	<section class="border-t border-rule pt-5" aria-labelledby="products">
		<h2 id="products" class="mb-3 text-xl font-semibold tracking-tight">Shipped Products</h2>
		<div class="space-y-3 text-muted">
			<p>
				<a class="font-semibold" href="https://uselectern.org">Lectern</a> — Spoken-word audio publishing, FFmpeg
				loudness normalization, and automated podcast feeds
				<span class="font-mono text-sm">(Go, Svelte, Fly.io)</span>.
			</p>
			<p>
				<a class="font-semibold" href="https://glovebox.mcentire.cc">Glovebox</a> — Private vehicle maintenance
				tracking <span class="font-mono text-sm">(Go, SQLite, Fly.io)</span>.
			</p>
			<p>
				<a class="font-semibold" href="https://github.com/mmcenti/stash">Stash</a> — An open-source, self-hosted
				wishlist app for families and small groups <span class="font-mono text-sm">(Go, SvelteKit, SQLite)</span>.
			</p>
		</div>
	</section>

	<!-- <section class="border-t border-rule pt-5" aria-labelledby="writing">
		<h2 id="writing" class="mb-3 text-xl font-semibold tracking-tight">Engineering Notes</h2>
		<ul class="space-y-1">
			{#each data.notes as note (note.slug)}
				<li>
					<a href={`${resolve('/writing/[slug]', { slug: note.slug })}/`}>{note.title}</a>
				</li>
			{/each}
		</ul>
	</section> -->

	<section class="border-t border-rule pt-5" aria-labelledby="offline">
		<h2 id="offline" class="mb-3 text-xl font-semibold tracking-tight">Offline</h2>
		<p class="text-muted">
			Outside of software, I’m a husband and dad, a weekend woodworker, and a longtime lifter chasing youth. Most
			mornings start with dialing in a pour-over, and most evenings you'll catch me cheering on the Atlanta
			Braves.
		</p>
	</section>
</main>
