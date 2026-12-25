<script>
	import { onDestroy, onMount } from 'svelte';
	import { beforeNavigate } from '$app/navigation';
	import { authors } from '$lib/authors.js';
	import ImageLightbox from '$lib/components/ImageLightbox.svelte';
	import { formatPostDate } from '$lib/utils/format.js';

	export let data;

	/** @type {HTMLDivElement | null} */
	let progressTrackEl = null;
	/** @type {HTMLDivElement | null} */
	let progressBarEl = null;
	let copiedLink = false;
	/** @type {ReturnType<typeof setTimeout> | null} */
	let copyTimer = null;
	/** @type {{ src: string; alt: string } | null} */
	let lightboxImage = null;
	/** @type {HTMLElement | null} */
	let contentEl = null;
	/** @type {HTMLElement | null} */
	let lastFocusedImage = null;

	$: authorInfo = data.author ? authors[data.author] : null;

	function updateScrollProgress() {
		const doc = document.documentElement;
		const scrollTop = window.scrollY || doc.scrollTop;
		const maxScroll = doc.scrollHeight - doc.clientHeight;
		const scrollProgress =
			maxScroll > 0 ? Math.min(100, Math.max(0, (scrollTop / maxScroll) * 100)) : 0;
		const header = document.querySelector('.site-header');
		const progressTop = header ? Math.max(0, Math.round(header.getBoundingClientRect().bottom)) : 61;
		if (progressTrackEl) {
			progressTrackEl.style.top = `${progressTop}px`;
		}
		if (progressBarEl) {
			progressBarEl.style.width = `${scrollProgress}%`;
		}
	}

	async function copyPostLink() {
		try {
			await navigator.clipboard.writeText(canonicalUrl);
			copiedLink = true;
			if (copyTimer) clearTimeout(copyTimer);
			copyTimer = setTimeout(() => {
				copiedLink = false;
				copyTimer = null;
			}, 2000);
		} catch {
			// Fallback ignored if clipboard is unavailable
		}
	}

	/** @param {HTMLImageElement} img */
	function openLightboxForImage(img) {
		lastFocusedImage = img;
		lightboxImage = {
			src: img.currentSrc || img.src,
			alt: img.alt || data.title
		};
		document.body.style.overflow = 'hidden';
	}

	function closeLightbox() {
		lightboxImage = null;
		if (typeof document !== 'undefined') {
			document.body.style.overflow = '';
		}
		lastFocusedImage?.focus();
		lastFocusedImage = null;
	}

	beforeNavigate(() => {
		if (lightboxImage) {
			closeLightbox();
		} else if (typeof document !== 'undefined') {
			document.body.style.overflow = '';
		}
	});

	onDestroy(() => {
		if (copyTimer) clearTimeout(copyTimer);
		if (typeof document !== 'undefined') {
			document.body.style.overflow = '';
		}
	});

	onMount(() => {
		updateScrollProgress();
		if (!contentEl) return;

		const enhanceImages = () => {
			if (!contentEl) return;
			for (const img of contentEl.querySelectorAll('img')) {
				img.loading = 'lazy';
				img.decoding = 'async';
				img.tabIndex = 0;
				img.setAttribute('role', 'button');
				img.setAttribute('aria-label', img.alt ? `Expand image: ${img.alt}` : 'Expand image');
			}
		};
		enhanceImages();

		/** @param {MouseEvent} event */
		const onClick = (event) => {
			const target = event.target;
			if (target instanceof HTMLImageElement) {
				openLightboxForImage(target);
			}
		};
		/** @param {KeyboardEvent} event */
		const onKeydown = (event) => {
			const target = event.target;
			if (target instanceof HTMLImageElement && (event.key === 'Enter' || event.key === ' ')) {
				event.preventDefault();
				openLightboxForImage(target);
			}
		};

		contentEl.addEventListener('click', onClick);
		contentEl.addEventListener('keydown', onKeydown);

		return () => {
			contentEl?.removeEventListener('click', onClick);
			contentEl?.removeEventListener('keydown', onKeydown);
		};
	});
	$: canonicalUrl = `https://cityoftraitors.com/blog/${data.slug}/`;
	$: structuredDataTag = `<script type="application/ld+json">${JSON.stringify({
		'@context': 'https://schema.org',
		'@type': 'BlogPosting',
		headline: data.title,
		description: data.description || undefined,
		datePublished: data.date || undefined,
		url: canonicalUrl,
		mainEntityOfPage: { '@type': 'WebPage', '@id': canonicalUrl },
		image: 'https://cityoftraitors.com/assets/og-card.jpg',
		author: authorInfo
			? { '@type': 'Person', name: authorInfo.name }
			: { '@type': 'Organization', name: 'City of Traitors' },
		publisher: {
			'@type': 'Organization',
			name: 'City of Traitors',
			url: 'https://cityoftraitors.com/'
		}
	}).replace(/</g, '\\u003c')}<\/script>`;
</script>

<svelte:window on:scroll={updateScrollProgress} on:resize={updateScrollProgress} />

<svelte:head>
	<title>{data.title} - City of Traitors</title>
	<link rel="canonical" href={canonicalUrl} />
	{#if data.description}
		<meta name="description" content={data.description} />
		<meta property="og:description" content={data.description} />
		<meta name="twitter:description" content={data.description} />
	{/if}
	<meta property="og:title" content={`${data.title} - City of Traitors`} />
	<meta property="og:type" content="article" />
	<meta property="og:url" content={canonicalUrl} />
	<meta property="og:site_name" content="City of Traitors" />
	{#if data.date}
		<meta property="article:published_time" content={data.date} />
	{/if}
	{#if authorInfo}
		<meta property="article:author" content={authorInfo.name} />
	{/if}
	<meta property="og:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content={`${data.title} - City of Traitors`} />
	<meta name="twitter:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
	{@html structuredDataTag}
</svelte:head>

<div class="progress-track" bind:this={progressTrackEl} aria-hidden="true">
	<div class="progress-bar" bind:this={progressBarEl}></div>
</div>

<article class="blog-post">
	<div class="breadcrumb">
		<a href="/">&larr; Back to Chronicles</a>
	</div>

	<header class="post-header">
		<div class="meta">
			<time datetime={data.date}>{formatPostDate(data.date)}</time>
			{#if data.readingTime}
				<span class="dot" aria-hidden="true">&middot;</span>
				<span>{data.readingTime} min read</span>
			{/if}
			{#if data.author}
				<span class="dot" aria-hidden="true">&middot;</span>
				<span class="author">By {data.author}</span>
			{/if}
			<button
				type="button"
				class="copy-link-btn"
				on:click={copyPostLink}
				aria-live="polite"
			>
				{copiedLink ? 'Link copied' : 'Copy link'}
			</button>
		</div>
		<h1>{data.title}</h1>
		{#if data.description}
			<p class="lead">{data.description}</p>
		{/if}
		{#if data.tags?.length}
			<p class="post-tags">{data.tags.join(' · ')}</p>
		{/if}
	</header>

	<div class="content" bind:this={contentEl}>
		<svelte:component this={data.content} />
	</div>

	{#if authorInfo}
		<footer class="post-footer">
			<section class="about-author" aria-label="About the Author">
				<p>
					<strong>{authorInfo.name}</strong> {authorInfo.bio}
				</p>
			</section>
		</footer>
	{/if}

	<div class="back-link">
		<a href="/">&larr; Return to all Chronicles</a>
	</div>
</article>

<ImageLightbox image={lightboxImage} onClose={closeLightbox} />

<style>
	.progress-track {
		position: fixed;
		top: 61px;
		left: 0;
		width: 100%;
		height: 2px;
		z-index: 200;
		background: transparent;
		pointer-events: none;
	}

	.progress-bar {
		width: 0%;
		height: 100%;
		background: var(--color-accent);
		transition: width 0.08s linear;
	}

	.blog-post {
		max-width: 820px;
		margin: 0 auto;
		padding: 0.5rem 0 1.5rem;
	}

	.breadcrumb {
		margin-bottom: 1.75rem;
	}

	.breadcrumb a {
		font-family: var(--font-sans);
		font-size: 0.84rem;
		font-weight: 500;
		color: var(--color-text-muted);
	}

	.breadcrumb a:hover {
		color: var(--color-accent-bright);
	}

	.post-header {
		margin-bottom: 2.75rem;
		padding-bottom: 2rem;
		border-bottom: 1px solid var(--color-border);
	}

	.meta {
		display: flex;
		flex-wrap: wrap;
		align-items: center;
		gap: 0.55rem;
		font-family: var(--font-mono);
		font-size: 0.8rem;
		color: var(--color-accent);
		margin-bottom: 1rem;
	}

	.meta .dot {
		color: var(--color-secondary);
	}

	.meta .author {
		color: var(--color-text-muted);
	}

	.copy-link-btn {
		margin-left: auto;
		font-family: var(--font-sans);
		font-size: 0.8rem;
		font-weight: 500;
		color: var(--color-text-muted);
		background: transparent;
		border: none;
		padding: 0.15rem 0;
		cursor: pointer;
		transition: color 0.15s ease;
	}

	.copy-link-btn:hover {
		color: var(--color-accent-bright);
		text-decoration: underline;
		text-underline-offset: 3px;
	}

	h1 {
		font-size: clamp(2.15rem, 4.8vw, 3.1rem);
		margin-bottom: 0.85rem;
		color: var(--color-primary);
		line-height: 1.12;
	}

	.lead {
		margin: 0;
		font-family: var(--font-serif);
		font-size: 1.22rem;
		font-style: italic;
		color: var(--color-text-muted);
		line-height: 1.5;
	}

	.post-tags {
		margin: 1rem 0 0;
		font-family: var(--font-mono);
		font-size: 0.75rem;
		letter-spacing: 0.03em;
		color: var(--color-secondary);
	}

	.content {
		font-family: var(--font-serif);
		font-size: 1.15rem;
		line-height: 1.78;
		color: var(--color-text);
		max-width: var(--prose-width);
	}

	/* Suppress duplicate leading H1 if markdown repeats frontmatter title */
	.content :global(> h1:first-child) {
		display: none;
	}

	.content :global(h2) {
		font-family: var(--font-display);
		font-size: 1.95rem;
		margin-top: 3rem;
		margin-bottom: 1.2rem;
		color: var(--color-primary);
		padding-bottom: 0.5rem;
		border-bottom: 1px solid var(--color-border);
	}

	.content :global(h3) {
		font-family: var(--font-serif);
		font-size: 1.38rem;
		font-weight: 600;
		margin-top: 2.25rem;
		margin-bottom: 0.75rem;
		color: var(--color-primary);
	}

	.content :global(p) {
		margin-top: 0;
		margin-bottom: 1.5rem;
	}

	.content :global(a) {
		color: var(--color-accent);
		text-decoration: underline;
		text-decoration-color: var(--color-border-strong);
		text-underline-offset: 3px;
	}

	.content :global(a:hover) {
		color: var(--color-accent-bright);
		text-decoration-color: var(--color-accent-bright);
	}

	.content :global(ul),
	.content :global(ol) {
		margin-bottom: 1.6rem;
		padding-left: 1.65rem;
	}

	.content :global(li) {
		margin-bottom: 0.5rem;
	}

	.content :global(blockquote) {
		border-left: 3px solid var(--color-accent);
		margin: 2rem 0;
		padding: 1rem 1.5rem;
		background: var(--color-quote-bg);
		border-radius: 0 var(--radius-sm) var(--radius-sm) 0;
		font-style: italic;
		color: var(--color-text-secondary);
	}

	.content :global(blockquote p:last-child) {
		margin-bottom: 0;
	}

	.content :global(code) {
		background: var(--color-code-bg);
		border: 1px solid var(--color-border-subtle);
		padding: 0.15rem 0.4rem;
		border-radius: var(--radius-xs);
		font-family: var(--font-mono);
		font-size: 0.85em;
		color: var(--color-primary);
	}

	.content :global(pre) {
		background: var(--color-bg-secondary);
		padding: 1.25rem 1.5rem;
		border-radius: var(--radius-md);
		overflow-x: auto;
		margin: 1.75rem 0 2rem;
		border: 1px solid var(--color-border-subtle);
	}

	.content :global(pre code) {
		background: none;
		border: none;
		padding: 0;
		font-size: 0.9rem;
	}

	.content :global(hr) {
		border: none;
		border-top: 1px solid var(--color-border);
		margin: 2.25rem 0;
	}

	.content :global(table) {
		display: block;
		width: 100%;
		overflow-x: auto;
		border-collapse: collapse;
		margin: 1.75rem 0 2rem;
		font-family: var(--font-sans);
		font-size: 0.88rem;
		line-height: 1.45;
		font-variant-numeric: tabular-nums;
		background: var(--color-bg-elevated);
		border: 1px solid var(--color-border);
		border-radius: var(--radius-md);
	}

	.content :global(thead) {
		background: var(--color-bg-secondary);
	}

	.content :global(th),
	.content :global(td) {
		padding: 0.6rem 0.85rem;
		border-bottom: 1px solid var(--color-border-subtle);
		text-align: left;
		white-space: nowrap;
	}

	.content :global(th) {
		font-family: var(--font-mono);
		font-size: 0.74rem;
		font-weight: 600;
		letter-spacing: 0.04em;
		text-transform: uppercase;
		color: var(--color-text-secondary);
		border-bottom: 1px solid var(--color-border);
	}

	.content :global(td) {
		color: var(--color-text);
	}

	.content :global(tbody tr:last-child td) {
		border-bottom: none;
	}

	.content :global(tbody tr:hover td) {
		background: var(--color-surface-hover);
	}

	.content :global(img) {
		max-width: 100%;
		height: auto;
		display: block;
		margin: 2.25rem auto;
		border-radius: var(--radius-md);
		border: 1px solid var(--color-border);
		box-shadow: var(--shadow-md);
		cursor: zoom-in;
	}

	.post-footer {
		margin-top: 3rem;
		padding-top: 1.75rem;
		border-top: 1px solid var(--color-border);
	}

	.about-author p {
		margin: 0;
		font-family: var(--font-serif);
		font-style: italic;
		font-size: 1rem;
		color: var(--color-text-muted);
		line-height: 1.65;
	}

	.about-author strong {
		font-style: normal;
		color: var(--color-primary);
	}

	.back-link {
		margin-top: 2rem;
		padding-top: 1.5rem;
		border-top: 1px solid var(--color-border-subtle);
		text-align: center;
	}

	.back-link a {
		font-family: var(--font-sans);
		font-size: 0.88rem;
		font-weight: 500;
	}

	@media (max-width: 640px) {
		.blog-post {
			padding: 0.25rem 0 1rem;
		}

		.content {
			font-size: 1.06rem;
		}
	}
</style>
