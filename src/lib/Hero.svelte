<script>
	import Terrain from './Terrain.svelte';

	let { label, title, children } = $props();
</script>

<section class="hero" aria-labelledby="title">
	<div>
		<p class="label">{label}</p>
		<h1 id="title">{@render title()}<span>.</span></h1>
		{@render children()}
	</div>
	<figure>
		<Terrain/>
		<figcaption>
			<span><svg width="15" height="16" viewBox="0 0 16 18" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><path d="M14 7q0 4-6 10Q2 11 2 7a6 6 0 1 1 12 0Z"/><circle cx="8" cy="7" r="2"/></svg> Paris Mountain, SC</span>
			<span>34.94° N &nbsp; 82.41° W</span>
		</figcaption>
	</figure>
</section>
