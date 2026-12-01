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
		<h2 id="{id}-heading">Community Tools</h2>
		<p class="section-caption">Built for the City of Traitors Discord</p>
	</div>

	<div class="tools-grid">
		<article class="tool-card">
			<div class="tool-header">
				<div class="tool-identity">
					<span class="tool-mark" aria-hidden="true">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 100 100"
							fill="none"
							shape-rendering="geometricPrecision"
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
					</span>
					<h3>Seeker</h3>
				</div>
				<span class="tool-status status-live">Live</span>
			</div>

			<p class="tool-role">Card Stock Tracker &amp; Restock Alerts</p>
			<p class="tool-description">
				Monitors domestic and international marketplaces by exact printing, finish, and language,
				delivering instant Discord DM restock alerts and price-floor context.
			</p>

			<div class="tool-actions">
				<a
					href={SEEKER_URL}
					class="tool-btn tool-btn-primary"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>Launch Seeker</span>
					<span aria-hidden="true">&#8599;</span>
				</a>
				<a
					href={SEEKER_DEMO_URL}
					class="tool-btn tool-btn-secondary"
					target="_blank"
					rel="noopener noreferrer"
				>
					<span>Interactive Demo</span>
				</a>
			</div>
		</article>

		<article class="tool-card">
			<div class="tool-header">
				<div class="tool-identity">
					<span class="tool-mark" aria-hidden="true">
						<svg
							xmlns="http://www.w3.org/2000/svg"
							viewBox="0 0 100 100"
							fill="none"
							shape-rendering="geometricPrecision"
						>
							<polygon
								points="50,9 91,50 50,91 9,50"
								stroke="currentColor"
								stroke-width="4.8"
								stroke-linejoin="miter"
							/>
							<line x1="29.5" y1="29.5" x2="41.5" y2="41.5" stroke="currentColor" stroke-width="3.8" />
							<line x1="58.5" y1="58.5" x2="70.5" y2="70.5" stroke="currentColor" stroke-width="3.8" />
							<line x1="70.5" y1="29.5" x2="58.5" y2="41.5" stroke="currentColor" stroke-width="3.8" />
							<line x1="41.5" y1="58.5" x2="29.5" y2="70.5" stroke="currentColor" stroke-width="3.8" />
							<path
								fill="currentColor"
								fill-rule="evenodd"
								d="M 50 33 L 67 50 L 50 67 L 33 50 Z M 50 42 L 58 50 L 50 58 L 42 50 Z"
							/>
						</svg>
					</span>
					<h3>Lattice</h3>
				</div>
				<span class="tool-status status-dev">In Development</span>
			</div>

			<p class="tool-role">Matchup Telemetry &amp; Deck Tuning</p>
			<p class="tool-description">
				Competitive Premodern and Legacy match tracker pairing testing logs with metagame shares,
				field-weighted performance, and card-level deltas. Currently under development and
				available soon.
			</p>

			<div class="tool-actions">
				<a
					href={DISCORD_INVITE_URL}
					class="tool-btn tool-btn-secondary"
					target="_blank"
					rel="noopener noreferrer"
					on:click={handleDiscordClick}
				>
					<span>Follow Updates in Discord</span>
				</a>
			</div>
		</article>
	</div>

	<p class="tools-access-note">
		Full access to City of Traitors tools signs in through the
		<a
			href={DISCORD_INVITE_URL}
			target="_blank"
			rel="noopener noreferrer"
			on:click={handleDiscordClick}
		>City of Traitors Discord</a>
		&mdash; Seeker includes a public demo with no login required, and Lattice will open to members
		once development wraps up.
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
		margin-bottom: 1.5rem;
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

	.tools-grid {
		display: grid;
		grid-template-columns: repeat(2, minmax(0, 1fr));
		gap: 1.25rem;
	}

	.tool-card {
		background: var(--color-surface);
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-md);
		padding: 1.65rem 1.75rem;
		display: flex;
		flex-direction: column;
		gap: 0.75rem;
		transition: border-color 0.15s ease;
	}

	.tool-card:hover {
		border-color: var(--color-border-strong);
	}

	.tool-header {
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.75rem;
	}

	.tool-identity {
		display: inline-flex;
		align-items: center;
		gap: 0.65rem;
		min-width: 0;
	}

	.tool-mark {
		width: 22px;
		height: 22px;
		display: inline-flex;
		align-items: center;
		justify-content: center;
		color: var(--color-accent);
		flex-shrink: 0;
	}

	.tool-mark svg {
		width: 100%;
		height: 100%;
	}

	.tool-identity h3 {
		margin: 0;
		font-size: 1.6rem;
		color: var(--color-primary);
		line-height: 1.1;
	}

	.tool-status {
		font-family: var(--font-mono);
		font-size: 0.7rem;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		padding: 0.22rem 0.5rem;
		border-radius: var(--radius-sm);
		white-space: nowrap;
		flex-shrink: 0;
	}

	.status-live {
		color: var(--color-accent);
		border: 1px solid var(--color-border);
		background: var(--color-accent-dim);
	}

	.status-dev {
		color: var(--color-text-muted);
		border: 1px solid var(--color-border-subtle);
		background: transparent;
	}

	.tool-role {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.02em;
		color: var(--color-accent);
	}

	.tool-description {
		margin: 0;
		font-family: var(--font-sans);
		font-size: 0.94rem;
		line-height: 1.62;
		color: var(--color-text-muted);
	}

	.tool-actions {
		margin-top: auto;
		padding-top: 0.5rem;
		display: flex;
		flex-wrap: wrap;
		gap: 0.65rem;
	}

	.tool-btn {
		display: inline-flex;
		align-items: center;
		justify-content: center;
		gap: 0.4rem;
		min-height: 38px;
		padding: 0.5rem 0.95rem;
		border-radius: var(--radius-sm);
		font-family: var(--font-sans);
		font-size: 0.85rem;
		font-weight: 500;
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease,
			color 0.15s ease;
	}

	.tool-btn-primary {
		background: var(--color-accent);
		color: #110f0b;
		border: 1px solid var(--color-accent);
		font-weight: 600;
	}

	.tool-btn-primary:hover {
		background: var(--color-accent-bright);
		border-color: var(--color-accent-bright);
		color: #110f0b;
	}

	.tool-btn-secondary {
		background: rgba(14, 14, 18, 0.82);
		color: var(--color-primary);
		border: 1px solid var(--color-border-strong);
	}

	.tool-btn-secondary:hover {
		background: var(--color-surface-hover);
		border-color: var(--color-accent);
		color: var(--color-accent-bright);
	}

	.tools-access-note {
		margin: 1.15rem 0 0;
		font-family: var(--font-sans);
		font-size: 0.86rem;
		line-height: 1.6;
		color: var(--color-text-muted);
	}

	.tools-access-note a {
		color: var(--color-accent-bright);
		text-decoration: underline;
		text-decoration-color: rgba(201, 166, 107, 0.45);
		text-underline-offset: 3px;
	}

	.tools-access-note a:hover {
		text-decoration-color: var(--color-accent-bright);
	}

	@media (max-width: 720px) {
		.tools-grid {
			grid-template-columns: 1fr;
		}
	}

	@media (max-width: 640px) {
		.tool-card {
			padding: 1.4rem 1.35rem;
		}

		.tool-btn {
			min-height: 44px;
		}
	}
</style>
