<script>
	// Project a ridgeline onto a tilted grid, painting the farthest strips first.
	const bell = (x, y, w, h) => Math.exp(-((x / w) ** 2 + (y / h) ** 2));
	function point(u, v) {
		const x = u + 0.035 * Math.sin(v * 16 + u * 5);
		const y = v + 0.025 * Math.sin(u * 17 - v * 6);
		const ridge =
			174 * bell(x - .49, y - .36, .17, .26) +
			100 * bell(x - .26, y - .48, .13, .24) +
			109 * bell(x - .76, y - .36, .13, .22) +
			64 * bell(x - .62, y - .68, .18, .16) +
			39 * bell(x - .12, y - .74, .2, .17);
		const detail = Math.sin(32*x + 12*y) * Math.sin(18*y - 9*x)
			+ .52*Math.cos(53*x - 27*y) + .24*Math.cos(102*x + 33*y);
		const z = ridge + (4 + ridge * .076) * detail;
		return [Math.round(21 + u*461 + v*138), +(202 + v*145 - u*67 - z).toFixed(1)];
	}
	const cols = 92;
	const rows = 63;
	const mesh = Array.from({length: rows+1}, (_, j) =>
		Array.from({length: cols+1}, (_, i) => point(i/cols, j/rows)));
	const strips = mesh.slice(1).map((row, j) => ({
		face: 'M' + mesh[j].join(' ') + ' ' + [...row].reverse().join(' ') + 'Z',
		lines: row.map((p,i) => 'M'+mesh[j][i]+'L'+p).join('') + 'M'+row.join(' ')
	}));
</script>

<svg viewBox="0 0 640 390" role="img" aria-label="Wireframe mountain ridges beneath an orange sun">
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
