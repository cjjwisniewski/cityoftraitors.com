<script>
	import { getContext } from 'svelte';
	import CommunityTools from '$lib/components/CommunityTools.svelte';
	import { DISCORD_INVITE_URL, SEEKER_URL, SEEKER_DEMO_URL } from '$lib/constants.js';

	/** @type {((event: MouseEvent) => void) | undefined} */
	const openDiscordModal = getContext('openDiscordModal');

	/** @param {MouseEvent} event */
	function handleDiscordClick(event) {
		openDiscordModal?.(event);
	}
</script>

<svelte:head>
	<title>About - City of Traitors</title>
	<link rel="canonical" href="https://cityoftraitors.com/about/" />
	<meta
		name="description"
		content="About City of Traitors, an old-frame Magic: The Gathering blog and home of community tools Seeker and Lattice."
	/>
	<meta property="og:site_name" content="City of Traitors" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="About - City of Traitors" />
	<meta
		property="og:description"
		content="About City of Traitors, an old-frame Magic: The Gathering blog and home of community tools Seeker and Lattice."
	/>
	<meta property="og:url" content="https://cityoftraitors.com/about/" />
	<meta property="og:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="About - City of Traitors" />
	<meta
		name="twitter:description"
		content="About City of Traitors, an old-frame Magic: The Gathering blog and home of community tools Seeker and Lattice."
	/>
	<meta name="twitter:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
</svelte:head>

<div class="about-layout">
	<article class="about-card">
		<h1>Welcome to the City of Traitors</h1>

		<div class="prose">
			<p>
				City of Traitors is my personal blog, mostly a place where I can write tournament reports and
				talk about bad decks like the MTGTheSource of old. I'll probably even have about the same
				amount of people reading this stuff!
			</p>
			<p>
				Some of you reading this will be here for that stuff, and the others will be here for the
				community tools &mdash;
				<a href={SEEKER_URL} target="_blank" rel="noopener noreferrer">Seeker</a>, a card-stock
				tracker and Discord alert bot for tracking down hard-to-find printings, and
				<strong>Lattice</strong>, a Premodern and Legacy matchup telemetry and deck-tuning tool
				currently under development. Full access runs through the
				<a
					href={DISCORD_INVITE_URL}
					target="_blank"
					rel="noopener noreferrer"
					on:click={handleDiscordClick}
				>City of Traitors Discord</a>, and Seeker also has an open
				<a href={SEEKER_DEMO_URL} target="_blank" rel="noopener noreferrer">interactive demo</a>
				if you want to poke around first.
			</p>
		</div>
	</article>

	<CommunityTools id="community-tools" />
</div>

<style>
	.about-layout {
		max-width: 820px;
		margin: 0 auto;
		display: grid;
		gap: 2.5rem;
	}

	.about-card {
		background: var(--color-surface);
		padding: 2.5rem 2.75rem;
		border: 1px solid var(--color-border-subtle);
		border-radius: var(--radius-md);
	}

	h1 {
		font-size: clamp(2.1rem, 4.5vw, 3rem);
		margin-bottom: 1.75rem;
		padding-bottom: 1.25rem;
		border-bottom: 1px solid var(--color-border);
	}

	.prose {
		font-family: var(--font-serif);
		font-size: 1.2rem;
		line-height: 1.78;
		color: var(--color-text);
	}

	.prose p {
		margin-top: 0;
		margin-bottom: 1.4rem;
	}

	.prose p:last-child {
		margin-bottom: 0;
	}

	.prose a {
		color: var(--color-accent-bright);
		text-decoration: underline;
		text-decoration-color: rgba(201, 166, 107, 0.45);
		text-underline-offset: 3px;
	}

	.prose a:hover {
		text-decoration-color: var(--color-accent-bright);
	}

	@media (max-width: 640px) {
		.about-card {
			padding: 1.75rem 1.35rem;
		}
	}
</style>
