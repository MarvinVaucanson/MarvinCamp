<script>
	import externalLinks from '../assets/externalLink.json';
	import TierStairsMap from './TierStairsMap.svelte';

	const shortcuts = [
		{ label: 'TierStairs', type: 'map' },
		...externalLinks.website,
		...externalLinks.reseauxSociaux
	];
	let mapOpen = false;
</script>

<nav class="desktop-menu" aria-label="Raccourcis du bureau">
	{#each shortcuts as shortcut}
		{#if shortcut.type === 'map'}
			<button class="desktop-icon" type="button" title="Afficher la carte de Lyon" onclick={() => (mapOpen = true)}>
				<span class="icon-frame" aria-hidden="true">
					<svg class="stairs-icon" viewBox="0 0 48 48" fill="none">
						<path d="M7 37h10V27h10V17h10V7" stroke="currentColor" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" />
					</svg>
				</span>
				<span class="icon-label">{shortcut.label}</span>
			</button>
		{:else}
			<a
				class="desktop-icon"
				href={shortcut.url}
				target="_blank"
				rel="noopener noreferrer"
				title={shortcut.label}
			>
				<span class="icon-frame" aria-hidden="true">
					{#if shortcut.icon}
						<img src={shortcut.icon} alt="" loading="lazy" />
					{:else}
						<span class="icon-fallback">{shortcut.label.slice(0, 2).toUpperCase()}</span>
					{/if}
				</span>
				<span class="icon-label">{shortcut.label}</span>
			</a>
		{/if}
	{/each}
</nav>

{#if mapOpen}
	<TierStairsMap onClose={() => (mapOpen = false)} />
{/if}
