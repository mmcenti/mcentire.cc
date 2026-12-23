<script>
	import elevation from './paris-mountain.json';

	// USGS 3DEP elevations in metres. Exaggerate relief for the oblique view.
	const mesh = elevation.map((row, j) => row.map((height, i) => {
		const u = i / (row.length - 1);
		const v = j / (elevation.length - 1);
		const z = (height - 280) * 0.59;
		return [Math.round(21 + u*461 + v*138), +(202 + v*145 - u*67 - z).toFixed(1)];
	}));
	const strips = mesh.slice(1).map((row, j) => ({
		face: 'M' + mesh[j].join(' ') + ' ' + [...row].reverse().join(' ') + 'Z',
		lines: row.map((p,i) => 'M'+mesh[j][i]+'L'+p).join('') + 'M'+row.join(' ')
	}));
</script>

<svg viewBox="0 0 640 390" role="img" aria-label="Paris Mountain, South Carolina, beneath an orange sun. Wireframe based on USGS 3DEP elevation data with exaggerated relief.">
	<defs>
		<pattern id="dots" width="16" height="16" patternUnits="userSpaceOnUse">
			<circle cx="8" cy="8" r=".85" fill="#bdbbb2"/>
		</pattern>
	</defs>
	<path fill="url(#dots)" d="M0 0h640v390H0z"/>
	<circle cx="442" cy="107" r="82" fill="var(--orange)"/>
	<g stroke="currentColor" stroke-width=".95" stroke-linejoin="round">
		<path d={'M'+mesh[0].join(' ')} fill="none"/>
		{#each strips as strip}
			<path d={strip.face} fill="var(--paper)" stroke="none"/>
			<path d={strip.lines} fill="none"/>
		{/each}
	</g>
	<path stroke="currentColor" stroke-width="1.4" d="M1 8h14M8 1v14M625 8h14M632 1v14M1 376h14M8 369v14M625 376h14M632 369v14"/>
</svg>
