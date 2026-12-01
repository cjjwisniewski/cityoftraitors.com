<script>
	import { getContext } from 'svelte';
	import { DISCORD_INVITE_URL, SEEKER_URL, SEEKER_DEMO_URL } from '$lib/constants.js';

	export let id = 'tools';

	/** @type {((event: MouseEvent) => void) | undefined} */
	const openDiscordModal = getContext('openDiscordModal');

	/** @param {MouseEvent} event */
	function handleDiscordClick(event) {
		openDiscordModal?.(event);
	}
</script>

<section class="community-tools" {id} aria-labelledby="{id}-heading">
	<div class="section-header">
		<h2 id="{id}-heading">Tools</h2>
		<p class="section-caption">For the City of Traitors Discord</p>
	</div>

	<div class="tools-list">
		<article class="tool-entry">
			<div class="tool-header">
				<h3>
					<a href={SEEKER_URL} target="_blank" rel="noopener noreferrer">Seeker</a>
				</h3>
				<div class="tool-links">
					<a href={SEEKER_URL} target="_blank" rel="noopener noreferrer">
						seeker.cityoftraitors.com &#8599;
					</a>
					<span class="dot" aria-hidden="true">&middot;</span>
					<a href={SEEKER_DEMO_URL} target="_blank" rel="noopener noreferrer">Demo</a>
				</div>
			</div>
			<p class="tool-description">
				A card tracker for hunting down specific printings, foils, and foreign singles across US,
				European, and Asian shops, with Discord DMs when something comes into stock.
			</p>
		</article>

		<article class="tool-entry">
			<div class="tool-header">
				<h3>Lattice</h3>
				<span class="tool-status">In Development</span>
			</div>
			<p class="tool-description">
				A match and testing tracker for Premodern and Legacy to weigh your results against the field
				and see which flex slots and sideboard cards are actually pulling their weight.
			</p>
		</article>
	</div>

	<p class="tools-note">
		Both tools sign in through the
		<a
			href={DISCORD_INVITE_URL}
			target="_blank"
			rel="noopener noreferrer"
			on:click={handleDiscordClick}
		>City of Traitors Discord</a>
		(Seeker also has a public demo if you just want to look around).
	</p>
</section>

<style>
	.community-tools {
		scroll-margin-top: 5.5rem;
	}

	.section-header {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.5rem 1.5rem;
		margin-bottom: 0.25rem;
		padding-bottom: 0.85rem;
		border-bottom: 1px solid var(--color-border);
	}

	h2 {
		font-size: 1.95rem;
		margin: 0;
	}

	.section-caption {
		margin: 0;
		font-family: var(--font-serif);
		font-style: italic;
		font-size: 0.98rem;
		color: var(--color-text-muted);
	}

	.tools-list {
		display: flex;
		flex-direction: column;
	}

	.tool-entry {
		padding: 1.5rem 0;
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.tool-header {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.35rem 1rem;
		margin-bottom: 0.5rem;
	}

	h3 {
		margin: 0;
		font-size: clamp(1.45rem, 2.8vw, 1.75rem);
		color: var(--color-primary);
	}

	h3 a {
		color: inherit;
		transition: color 0.15s ease;
	}

	h3 a:hover {
		color: var(--color-accent-bright);
	}

	.tool-links {
		display: inline-flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.78rem;
		letter-spacing: 0.02em;
	}

	.tool-links a {
		color: var(--color-accent);
	}

	.tool-links a:hover {
		color: var(--color-accent-bright);
	}

	.tool-links .dot {
		color: var(--color-secondary);
	}

	.tool-status {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		letter-spacing: 0.03em;
		color: var(--color-text-muted);
		padding: 0.18rem 0.5rem;
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-sm);
	}

	.tool-description {
		margin: 0;
		color: var(--color-text-muted);
		font-family: var(--font-serif);
		font-size: 1.06rem;
		line-height: 1.62;
		max-width: 66ch;
	}

	.tools-note {
		margin: 1.15rem 0 0;
		font-family: var(--font-sans);
		font-size: 0.85rem;
		line-height: 1.6;
		color: var(--color-text-muted);
	}

	.tools-note a {
		color: var(--color-accent-bright);
		text-decoration: underline;
		text-decoration-color: rgba(201, 166, 107, 0.45);
		text-underline-offset: 3px;
	}

	.tools-note a:hover {
		text-decoration-color: var(--color-accent-bright);
	}

	@media (max-width: 640px) {
		.tool-entry {
			padding: 1.3rem 0;
		}

		.tool-header {
			flex-direction: column;
			align-items: flex-start;
		}

		.tool-links a {
			min-height: 44px;
			display: inline-flex;
			align-items: center;
		}
	}
</style>
