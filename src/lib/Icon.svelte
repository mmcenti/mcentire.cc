<script>
	let { name } = $props();
</script>

{#if name === 'arrow'}
	<svg width="18" height="18" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.7" aria-hidden="true"><path d="M4 16 16 4M5 4h11v11"/></svg>
{:else if name === 'github'}
	<svg width="20" height="20" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true"><path d="M8 0a8 8 0 0 0-2.53 15.59c.4.07.55-.17.55-.39v-1.49c-2.23.49-2.7-.95-2.7-.95-.36-.92-.89-1.17-.89-1.17-.73-.5.05-.49.05-.49.81.06 1.24.83 1.24.83.72 1.23 1.88.87 2.34.66.07-.52.28-.87.51-1.07-1.78-.2-3.65-.89-3.65-3.96 0-.88.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.22 2.2.82a7.68 7.68 0 0 1 4 0c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.08-1.88 3.75-3.66 3.95.29.25.54.74.54 1.5v2.19c0 .22.15.46.55.39A8 8 0 0 0 8 0Z"/></svg>
{:else if name === 'linkedin'}
	<svg width="20" height="20" viewBox="0 0 20 20" aria-hidden="true">
		<rect width="20" height="20" rx="2" fill="currentColor"/>
		<path fill="var(--paper)" d="M3 7h3v10H3zM8 7h2.9v1.4C11.5 7.4 12.5 6.8 14 6.8c3 0 3.5 2 3.5 4.6V17h-3v-5.1c0-1.3-.2-2.4-1.6-2.4-1.5 0-1.9 1.1-1.9 2.6V17H8Z"/>
		<circle cx="4.5" cy="4" r="1.7" fill="var(--paper)"/>
	</svg>
{/if}
