<script>
	import { formatPostDate } from '$lib/utils/format.js';

	/** @type {{ posts: Array<{ path: string; readingTime?: number; meta: { title: string; date: string; description?: string; author?: string; tags?: string[] } }> }} */
	export let data;

	/** @type {string | null} */
	let selectedTag = null;

	$: latestPost = data.posts?.[0] ?? null;
	$: allTags = Array.from(
		new Set((data.posts ?? []).flatMap((post) => post.meta?.tags ?? []))
	);
	$: showTagFilter = (data.posts?.length ?? 0) > 1 && allTags.length > 0;
	$: filteredPosts = selectedTag
		? (data.posts ?? []).filter((post) =>
				(post.meta?.tags ?? []).includes(/** @type {string} */ (selectedTag))
			)
		: data.posts ?? [];
	const structuredDataTag = `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@graph': [
			{
				'@type': 'WebSite',
				'@id': 'https://cityoftraitors.com/#website',
				url: 'https://cityoftraitors.com/',
				name: 'City of Traitors',
				description:
					'A Magic: The Gathering blog focusing on old-frame formats, Premodern, Legacy deck lists, and tournament reports.'
			},
			{
				'@type': 'Blog',
				'@id': 'https://cityoftraitors.com/#blog',
				url: 'https://cityoftraitors.com/',
				name: 'City of Traitors',
				image: 'https://cityoftraitors.com/assets/og-card.jpg'
			}
		]
	})}<\/script>`;
</script>

<svelte:head>
	<title>City of Traitors</title>
	<link rel="canonical" href="https://cityoftraitors.com/" />
	<meta
		name="description"
		content="A Magic: The Gathering blog focusing on old-frame formats, Premodern, Legacy deck lists, and tournament reports."
	/>
	<meta property="og:site_name" content="City of Traitors" />
	<meta property="og:title" content="City of Traitors" />
	<meta
		property="og:description"
		content="Tournament reports, rogue brews, and dispatches from the home for all things that tap for two colorless mana."
	/>
	<meta property="og:type" content="website" />
	<meta property="og:url" content="https://cityoftraitors.com/" />
	<meta property="og:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
	<meta property="og:image:width" content="1200" />
	<meta property="og:image:height" content="630" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="City of Traitors" />
	<meta
		name="twitter:description"
		content="Tournament reports, rogue brews, and dispatches from the home for all things that tap for two colorless mana."
	/>
	<meta name="twitter:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
	{@html structuredDataTag}
</svelte:head>

<section class="hero">
	<div class="hero-backdrop" aria-hidden="true"></div>
	<div class="hero-frame" aria-hidden="true"></div>

	<div class="hero-content">
		<h1>City of Traitors</h1>
		<p class="hero-subtitle">
			Tournament reports, rogue brews, and dispatches from the home for all things that tap for two
			colorless mana.
		</p>

		<div class="hero-actions">
			{#if latestPost}
				<a href={latestPost.path} class="btn btn-primary">
					<span>Latest Chronicle</span>
					<span aria-hidden="true">&rarr;</span>
				</a>
			{/if}
			<a
				href="https://seeker.cityoftraitors.com/"
				class="btn btn-secondary"
				target="_blank"
				rel="noopener noreferrer"
			>
				<span>Seeker</span>
				<span aria-hidden="true">&#8599;</span>
			</a>
		</div>
	</div>
</section>

<section class="chronicles" aria-labelledby="chronicles-heading">
	<div class="section-header">
		<h2 id="chronicles-heading">Chronicles</h2>
		<p class="section-caption">Premodern, Legacy &amp; questionable Sol-land decisions</p>
	</div>

	{#if showTagFilter}
		<div class="tag-filter-bar" role="group" aria-label="Filter chronicles by tag">
			<button
				type="button"
				class="filter-tab"
				class:active={selectedTag === null}
				on:click={() => (selectedTag = null)}
			>
				All
			</button>
			{#each allTags as tag}
				<button
					type="button"
					class="filter-tab"
					class:active={selectedTag === tag}
					on:click={() => (selectedTag = selectedTag === tag ? null : tag)}
				>
					{tag}
				</button>
			{/each}
		</div>
	{/if}

	<div class="posts">
		{#each filteredPosts as post}
			<article class="post-entry">
				<a href={post.path} class="post-link">
					<div class="post-meta">
						<time datetime={post.meta.date}>{formatPostDate(post.meta.date)}</time>
						{#if post.readingTime}
							<span class="dot" aria-hidden="true">&middot;</span>
							<span>{post.readingTime} min read</span>
						{/if}
						{#if post.meta.author}
							<span class="dot" aria-hidden="true">&middot;</span>
							<span class="author">{post.meta.author}</span>
						{/if}
					</div>

					<h3>{post.meta.title}</h3>
					<p class="post-description">{post.meta.description}</p>

					{#if post.meta.tags?.length}
						<p class="post-tags">{post.meta.tags.join(' · ')}</p>
					{/if}
				</a>
			</article>
		{/each}
	</div>
</section>

<style>
	.hero {
		position: relative;
		overflow: hidden;
		border-radius: var(--radius-md);
		border: 1px solid var(--color-border);
		background-color: var(--color-bg-elevated);
		min-height: 390px;
		display: flex;
		align-items: flex-end;
		padding: 3rem 2.75rem 2.75rem;
		margin-bottom: 3.5rem;
	}

	.hero-backdrop {
		position: absolute;
		inset: 0;
		background-image:
			linear-gradient(
				180deg,
				rgba(11, 11, 13, 0.14) 0%,
				rgba(11, 11, 13, 0.52) 48%,
				rgba(11, 11, 13, 0.94) 100%
			),
			linear-gradient(90deg, rgba(11, 11, 13, 0.72) 0%, rgba(11, 11, 13, 0.25) 65%, transparent 100%),
			url('/assets/city_of_traitors.webp');
		background-size: cover;
		background-position: center 32%;
		filter: saturate(0.95) contrast(1.05);
	}

	.hero-frame {
		position: absolute;
		inset: 10px;
		border: 1px solid rgba(201, 166, 107, 0.2);
		border-radius: var(--radius-sm);
		pointer-events: none;
	}

	.hero-content {
		position: relative;
		z-index: 1;
		text-align: left;
		max-width: 580px;
	}

	h1 {
		font-size: clamp(2.5rem, 5.5vw, 3.85rem);
		margin-bottom: 0.7rem;
		color: var(--color-primary);
		text-shadow: 0 4px 20px rgba(0, 0, 0, 0.85);
	}

	.hero-subtitle {
		font-family: var(--font-serif);
		font-size: clamp(1.08rem, 2vw, 1.24rem);
		line-height: 1.55;
		color: #e0d9cc;
		margin: 0 0 1.6rem;
		max-width: 500px;
		text-shadow: 0 2px 10px rgba(0, 0, 0, 0.85);
	}

	.hero-actions {
		display: flex;
		flex-wrap: wrap;
		gap: 0.75rem;
	}

	.btn {
		display: inline-flex;
		align-items: center;
		gap: 0.45rem;
		padding: 0.62rem 1.15rem;
		border-radius: var(--radius-sm);
		font-size: 0.88rem;
		font-weight: 500;
		transition:
			background-color 0.15s ease,
			border-color 0.15s ease,
			color 0.15s ease;
	}

	.btn-primary {
		background: var(--color-accent);
		color: #110f0b;
		border: 1px solid var(--color-accent);
		font-weight: 600;
	}

	.btn-primary:hover {
		background: var(--color-accent-bright);
		border-color: var(--color-accent-bright);
		color: #110f0b;
	}

	.btn-secondary {
		background: rgba(14, 14, 18, 0.82);
		color: var(--color-primary);
		border: 1px solid var(--color-border-strong);
	}

	.btn-secondary:hover {
		background: var(--color-surface-hover);
		border-color: var(--color-accent);
		color: var(--color-accent-bright);
	}

	.chronicles {
		max-width: 820px;
		margin: 0 auto;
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

	.tag-filter-bar {
		display: flex;
		flex-wrap: wrap;
		gap: 0.25rem 1rem;
		margin-bottom: 1.25rem;
	}

	.filter-tab {
		font-family: var(--font-mono);
		font-size: 0.78rem;
		letter-spacing: 0.03em;
		color: var(--color-text-muted);
		background: transparent;
		border: none;
		border-bottom: 1.5px solid transparent;
		padding: 0.35rem 0;
		cursor: pointer;
		transition:
			color 0.15s ease,
			border-color 0.15s ease;
	}

	.filter-tab:hover {
		color: var(--color-primary);
	}

	.filter-tab.active {
		color: var(--color-accent-bright);
		border-bottom-color: var(--color-accent);
	}

	.posts {
		display: flex;
		flex-direction: column;
	}

	.post-entry {
		border-bottom: 1px solid var(--color-border-subtle);
	}

	.post-link {
		display: block;
		padding: 1.75rem 0;
		color: inherit;
	}

	.post-link:hover {
		color: inherit;
	}

	.post-meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.5rem;
		font-family: var(--font-mono);
		font-size: 0.78rem;
		color: var(--color-accent);
		margin-bottom: 0.65rem;
		letter-spacing: 0.02em;
	}

	.post-meta .dot {
		color: var(--color-secondary);
	}

	.post-meta .author {
		color: var(--color-text-muted);
	}

	h3 {
		font-size: clamp(1.55rem, 3vw, 2rem);
		margin-bottom: 0.6rem;
		color: var(--color-primary);
		transition: color 0.15s ease;
	}

	.post-link:hover h3 {
		color: var(--color-accent-bright);
	}

	.post-description {
		margin: 0 0 0.85rem;
		color: var(--color-text-muted);
		font-family: var(--font-serif);
		font-size: 1.08rem;
		line-height: 1.62;
		max-width: 66ch;
	}

	.post-tags {
		margin: 0;
		font-family: var(--font-mono);
		font-size: 0.74rem;
		letter-spacing: 0.03em;
		color: var(--color-secondary);
	}

	@media (max-width: 640px) {
		.hero {
			min-height: 330px;
			padding: 2rem 1.35rem 1.75rem;
			margin-bottom: 2.5rem;
		}

		.hero-frame {
			inset: 7px;
		}

		.filter-tab {
			min-height: 44px;
			display: inline-flex;
			align-items: center;
		}

		.post-link {
			padding: 1.4rem 0;
		}
	}
</style>
