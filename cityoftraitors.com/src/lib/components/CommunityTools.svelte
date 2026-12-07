<script>
	import { getContext } from 'svelte';
	import { DISCORD_INVITE_URL, LATTICE_URL, SEEKER_URL, SEEKER_DEMO_URL } from '$lib/constants.js';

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
		<article class="tool-entry tool-seeker">
			<div class="tool-header">
				<h3>
					<a href={SEEKER_URL} target="_blank" rel="noopener noreferrer">
						<svg
							class="tool-mark"
							viewBox="0 0 100 100"
							fill="none"
							shape-rendering="geometricPrecision"
							aria-hidden="true"
						>
							<path
								d="M 58 89.2 A 42 42 0 1 0 42 89.2"
								stroke="currentColor"
								stroke-width="3.6"
								stroke-linecap="butt"
							/>
							<circle cx="50" cy="48" r="26.5" stroke="currentColor" stroke-width="4.8" />
							<line x1="50" y1="74.5" x2="50" y2="92.5" stroke="currentColor" stroke-width="6.4" />
							<path
								fill="currentColor"
								fill-rule="evenodd"
								d="M 50 26.5 Q 55.5 42.5 71.5 48 Q 55.5 53.5 50 69.5 Q 44.5 53.5 28.5 48 Q 44.5 42.5 50 26.5 Z M 50 38.5 Q 53.2 44.8 59.5 48 Q 53.2 51.2 50 57.5 Q 46.8 51.2 40.5 48 Q 46.8 44.8 50 38.5 Z"
							/>
						</svg>
						<span>Seeker</span>
					</a>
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

		<article class="tool-entry tool-lattice">
			<div class="tool-header">
				<h3>
					<a href={LATTICE_URL} target="_blank" rel="noopener noreferrer">
						<svg class="tool-mark" viewBox="0 0 100 100" fill="none" aria-hidden="true">
							<polygon
								points="50,9 91,50 50,91 9,50"
								stroke="currentColor"
								stroke-width="6"
								stroke-linejoin="miter"
							/>
							<line x1="29.5" y1="29.5" x2="41.5" y2="41.5" stroke="currentColor" stroke-width="4.5" />
							<line x1="58.5" y1="58.5" x2="70.5" y2="70.5" stroke="currentColor" stroke-width="4.5" />
							<line x1="70.5" y1="29.5" x2="58.5" y2="41.5" stroke="currentColor" stroke-width="4.5" />
							<line x1="41.5" y1="58.5" x2="29.5" y2="70.5" stroke="currentColor" stroke-width="4.5" />
							<path
								fill="currentColor"
								fill-rule="evenodd"
								d="M 50 33 L 67 50 L 50 67 L 33 50 Z M 50 42 L 58 50 L 50 58 L 42 50 Z"
							/>
						</svg>
						<span>Lattice</span>
					</a>
				</h3>
				<div class="tool-links">
					<a href={LATTICE_URL} target="_blank" rel="noopener noreferrer">
						lattice.cityoftraitors.com &#8599;
					</a>
				</div>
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
		display: grid;
		gap: 0.9rem;
		margin-top: 1.25rem;
	}

	.tool-entry {
		padding: 1.25rem 1.35rem;
		background: var(--color-surface);
		border: 1px solid var(--color-border-subtle);
		border-left: 2px solid var(--color-border-strong);
		border-radius: var(--radius-md);
		transition: border-color 0.15s ease;
	}

	.tool-entry:hover {
		border-color: var(--color-border-hover);
	}

	.tool-header {
		display: flex;
		flex-wrap: wrap;
		align-items: baseline;
		justify-content: space-between;
		gap: 0.35rem 1rem;
		margin-bottom: 0.45rem;
	}

	h3 {
		margin: 0;
		font-family: var(--font-sans);
		font-size: 1.15rem;
		font-weight: 600;
		color: var(--color-primary);
	}

	h3 a {
		display: inline-flex;
		align-items: center;
		gap: 0.5rem;
		color: inherit;
		transition: color 0.15s ease;
	}

	.tool-mark {
		width: 1.15rem;
		height: 1.15rem;
		color: var(--color-accent);
		flex-shrink: 0;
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
		color: var(--color-accent);
		text-decoration: underline;
		text-decoration-color: var(--color-border-strong);
		text-underline-offset: 3px;
	}

	.tools-note a:hover {
		color: var(--color-accent-bright);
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
