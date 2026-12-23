<script>
	import { onDestroy, setContext } from 'svelte';
	import { beforeNavigate } from '$app/navigation';
	import { page } from '$app/stores';
	import favicon from '$lib/assets/favicon.svg';
	import DiscordInviteModal from '$lib/components/DiscordInviteModal.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { DISCORD_INVITE_URL, LATTICE_URL, SEEKER_URL } from '$lib/constants.js';
	import '@fontsource/ibm-plex-sans/latin-400.css';
	import '@fontsource/ibm-plex-sans/latin-500.css';
	import '@fontsource/ibm-plex-sans/latin-600.css';
	import '@fontsource/ibm-plex-sans/latin-700.css';
	import '@fontsource/ibm-plex-mono/latin-400.css';
	import '@fontsource/ibm-plex-mono/latin-600.css';
	import '@fontsource-variable/newsreader/latin-opsz.css';
	import '@fontsource-variable/newsreader/latin-opsz-italic.css';
	import '../app.css';

	let showDiscordModal = false;
	/** @type {HTMLElement | null} */
	let lastFocusedEl = null;

	$: pathname = $page.url.pathname;

	/** @param {MouseEvent} event */
	function openDiscordModal(event) {
		event.preventDefault();
		lastFocusedEl = /** @type {HTMLElement | null} */ (
			event.currentTarget instanceof HTMLElement ? event.currentTarget : document.activeElement
		);
		showDiscordModal = true;
		document.body.style.overflow = 'hidden';
	}

	function closeDiscordModal() {
		showDiscordModal = false;
		if (typeof document !== 'undefined') {
			document.body.style.overflow = '';
		}
		lastFocusedEl?.focus();
		lastFocusedEl = null;
	}

	beforeNavigate(() => {
		if (showDiscordModal) {
			closeDiscordModal();
		} else if (typeof document !== 'undefined') {
			document.body.style.overflow = '';
		}
	});

	onDestroy(() => {
		if (typeof document !== 'undefined') {
			document.body.style.overflow = '';
		}
	});

	setContext('openDiscordModal', openDiscordModal);
</script>

<svelte:head>
	<link rel="icon" type="image/svg+xml" href={favicon} />
	<link rel="alternate" type="application/rss+xml" title="City of Traitors RSS" href="/rss.xml" />
</svelte:head>

<a href="#main-content" class="skip-link">Skip to main content</a>

<div class="app-container">
	<header class="site-header">
		<div class="header-content">
			<a href="/" class="brand" aria-label="City of Traitors Home">
				<span class="brand-crest" aria-hidden="true">
					<svg viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
						<path
							d="M16 3L28 16L16 29L4 16L16 3Z"
							fill="var(--color-bg-elevated)"
							stroke="currentColor"
							stroke-width="1.5"
						/>
						<path
							d="M16 8.5L22.5 16L16 23.5L9.5 16L16 8.5Z"
							stroke="currentColor"
							stroke-opacity="0.55"
							stroke-width="1.1"
						/>
						<circle cx="16" cy="16" r="1.75" fill="var(--color-primary)" />
					</svg>
				</span>
				<span class="brand-text">City of Traitors</span>
			</a>

			<nav aria-label="Main navigation">
				<a
					href="/"
					class:active={pathname === '/' || pathname.startsWith('/blog')}
					aria-current={pathname === '/' ? 'page' : undefined}
				>
					Chronicles
				</a>
				<a href="/#tools">Tools</a>
				<a
					href="/about/"
					class:active={pathname.startsWith('/about')}
					aria-current={pathname.startsWith('/about') ? 'page' : undefined}
				>
					About
				</a>
				<button
					type="button"
					class="nav-action"
					on:click={openDiscordModal}
				>
					Discord
				</button>
				<ThemeToggle />
			</nav>
		</div>
	</header>

	<main id="main-content" tabindex="-1">
		<slot />
	</main>

	<footer class="site-footer">
		<div class="footer-inner">
			<div class="footer-left">
				<div class="footer-suite" aria-label="City of Traitors suite">
					<a href="/" class="suite-item current" aria-current={pathname === '/' ? 'page' : undefined}>
						<svg viewBox="0 0 32 32" fill="none" aria-hidden="true">
							<path d="M16 3L28 16L16 29L4 16L16 3Z" stroke="currentColor" stroke-width="2" />
							<path d="M16 9L22 16L16 23L10 16L16 9Z" stroke="currentColor" stroke-opacity="0.6" stroke-width="1.4" />
							<circle cx="16" cy="16" r="1.75" fill="currentColor" />
						</svg>
						<span>City of Traitors</span>
					</a>
					<span class="suite-sep" aria-hidden="true">/</span>
					<a href={SEEKER_URL} class="suite-item" target="_blank" rel="noopener noreferrer">
						<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
							<path d="M 58 89.2 A 42 42 0 1 0 42 89.2" stroke="currentColor" stroke-width="4.5" />
							<circle cx="50" cy="48" r="26.5" stroke="currentColor" stroke-width="5.5" />
							<line x1="50" y1="74.5" x2="50" y2="92.5" stroke="currentColor" stroke-width="7" />
							<path
								fill="currentColor"
								fill-rule="evenodd"
								d="M 50 26.5 Q 55.5 42.5 71.5 48 Q 55.5 53.5 50 69.5 Q 44.5 53.5 28.5 48 Q 44.5 42.5 50 26.5 Z M 50 38.5 Q 53.2 44.8 59.5 48 Q 53.2 51.2 50 57.5 Q 46.8 51.2 40.5 48 Q 46.8 44.8 50 38.5 Z"
							/>
						</svg>
						<span>Seeker</span>
					</a>
					<span class="suite-sep" aria-hidden="true">/</span>
					<a href={LATTICE_URL} class="suite-item" target="_blank" rel="noopener noreferrer">
						<svg viewBox="0 0 100 100" fill="none" aria-hidden="true">
							<polygon points="50,9 91,50 50,91 9,50" stroke="currentColor" stroke-width="6.5" stroke-linejoin="miter" />
							<line x1="29.5" y1="29.5" x2="41.5" y2="41.5" stroke="currentColor" stroke-width="5" />
							<line x1="58.5" y1="58.5" x2="70.5" y2="70.5" stroke="currentColor" stroke-width="5" />
							<line x1="70.5" y1="29.5" x2="58.5" y2="41.5" stroke="currentColor" stroke-width="5" />
							<line x1="41.5" y1="58.5" x2="29.5" y2="70.5" stroke="currentColor" stroke-width="5" />
							<path fill="currentColor" fill-rule="evenodd" d="M 50 33 L 67 50 L 50 67 L 33 50 Z M 50 42 L 58 50 L 50 58 L 42 50 Z" />
						</svg>
						<span>Lattice</span>
					</a>
				</div>
				<span class="footer-sep" aria-hidden="true">&middot;</span>
				<span class="footer-links">
					<a
						href={DISCORD_INVITE_URL}
						target="_blank"
						rel="noopener noreferrer"
						on:click={openDiscordModal}
					>Discord</a>
					<span aria-hidden="true">&middot;</span>
					<a href="/rss.xml" target="_blank" rel="noopener noreferrer">RSS</a>
					<span aria-hidden="true">&middot;</span>
					<a href="https://pittimps.com" target="_blank" rel="noopener noreferrer">Pitt Imps</a>
				</span>
			</div>
			<span class="copyright">&copy; {new Date().getFullYear()} City of Traitors</span>
		</div>
		<p class="disclaimer">
			Artwork: <em>City of Traitors</em> by Kev Walker. City of Traitors is unofficial Fan Content
			permitted under the
			<a
				href="https://company.wizards.com/en/legal/fancontentpolicy"
				target="_blank"
				rel="noopener noreferrer">Fan Content Policy</a
			>. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards
			of the Coast. &copy;Wizards of the Coast LLC. &middot;
			<a href="/privacy/">Privacy</a> &middot; <a href="/terms/">Terms</a>
		</p>
	</footer>
</div>

<DiscordInviteModal
	open={showDiscordModal}
	inviteUrl={DISCORD_INVITE_URL}
	onClose={closeDiscordModal}
/>

<style>
	.app-container {
		display: flex;
		flex-direction: column;
		min-height: 100vh;
	}

	.site-header {
		position: sticky;
		top: 0;
		z-index: 100;
		background: var(--color-bg-elevated);
		border-top: 2px solid var(--color-accent);
		border-bottom: 1px solid var(--color-border);
	}

	.header-content {
		max-width: var(--max-width);
		min-height: var(--nav-height);
		margin: 0 auto;
		padding: 0.65rem 1.5rem;
		display: flex;
		justify-content: space-between;
		align-items: center;
		gap: 1.5rem;
	}

	.brand {
		display: inline-flex;
		align-items: center;
		gap: 0.75rem;
		color: var(--color-primary);
	}

	.brand:hover {
		color: var(--color-accent-bright);
	}

	.brand-crest {
		width: 28px;
		height: 28px;
		display: inline-flex;
		color: var(--color-accent);
		flex-shrink: 0;
	}

	.brand-crest svg {
		width: 100%;
		height: 100%;
	}

	.brand-text {
		font-family: var(--font-display);
		font-size: 1.65rem;
		letter-spacing: 0.02em;
		line-height: 1;
	}

	nav {
		display: flex;
		align-items: center;
		gap: 1.35rem;
	}

	nav a,
	nav .nav-action {
		display: inline-flex;
		align-items: center;
		gap: 0.3rem;
		padding: 0.35rem 0;
		font-family: var(--font-sans);
		font-size: 0.9rem;
		font-weight: 500;
		color: var(--color-text-muted);
		background: transparent;
		border: none;
		border-bottom: 1.5px solid transparent;
		cursor: pointer;
		transition:
			color 0.15s ease,
			border-color 0.15s ease;
	}

	nav a:hover,
	nav .nav-action:hover {
		color: var(--color-primary);
	}

	nav a.active {
		color: var(--color-primary);
		border-bottom-color: var(--color-accent);
	}

	nav .nav-action {
		color: var(--color-accent);
	}

	nav .nav-action:hover {
		color: var(--color-accent-bright);
	}

	main {
		flex: 1;
		width: 100%;
		max-width: var(--max-width);
		margin: 0 auto;
		padding: 2.25rem 1.5rem 4rem;
	}

	.site-footer {
		margin-top: auto;
		padding: 0.85rem 1.25rem;
		background: var(--color-bg-elevated);
		border-top: 1px solid var(--color-border);
	}

	.footer-inner {
		max-width: var(--max-width);
		margin: 0 auto;
		display: flex;
		align-items: center;
		justify-content: space-between;
		gap: 0.5rem 0.75rem;
		flex-wrap: wrap;
		font-family: var(--font-sans);
		font-size: 0.78rem;
		color: var(--color-text-muted);
	}

	.footer-left {
		display: flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.4rem 0.6rem;
	}

	.footer-suite {
		display: inline-flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.4rem 0.55rem;
		font-family: var(--font-mono);
		font-size: 0.76rem;
		letter-spacing: 0.02em;
	}

	.suite-item {
		display: inline-flex;
		align-items: center;
		gap: 0.35rem;
		color: var(--color-text-muted);
		transition: color 0.15s ease;
	}

	.suite-item svg {
		width: 13px;
		height: 13px;
		flex-shrink: 0;
	}

	.suite-item.current {
		color: var(--color-primary);
		font-weight: 600;
	}

	.suite-item.current svg {
		color: var(--color-accent);
	}

	.suite-item:hover {
		color: var(--color-accent-bright);
	}

	.suite-sep {
		color: var(--color-border-hover);
	}

	.footer-sep {
		opacity: 0.5;
	}

	.copyright {
		font-family: var(--font-mono);
		font-size: 0.72rem;
		color: var(--color-text-muted);
	}

	.footer-links {
		display: inline-flex;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.45rem;
	}

	.footer-links a {
		color: var(--color-text-secondary);
		text-decoration: underline;
		text-decoration-color: var(--color-border-hover);
		text-underline-offset: 2px;
		transition:
			color 0.2s ease,
			text-decoration-color 0.2s ease;
	}

	.footer-links a:hover {
		color: var(--color-accent-bright);
		text-decoration-color: var(--color-accent-bright);
	}

	.disclaimer {
		max-width: var(--max-width);
		font-family: var(--font-sans);
		font-size: 0.7rem;
		line-height: 1.4;
		margin: 0.45rem auto 0;
		color: var(--color-text-muted);
	}

	.disclaimer a {
		color: inherit;
		text-decoration: underline;
		text-decoration-color: var(--color-border-hover);
		text-underline-offset: 2px;
	}

	.disclaimer a:hover {
		color: var(--color-accent-bright);
		text-decoration-color: var(--color-accent-bright);
	}

	@media (max-width: 640px) {
		.header-content {
			padding: 0.45rem 0.85rem;
			flex-wrap: nowrap;
			gap: 0.5rem;
		}

		.brand {
			gap: 0.45rem;
			min-width: 0;
			flex-shrink: 1;
		}

		.brand-crest {
			width: 22px;
			height: 22px;
		}

		.brand-text {
			font-size: 1.12rem;
			white-space: nowrap;
		}

		nav {
			gap: 0.65rem;
			margin-left: auto;
			flex-shrink: 0;
		}

		nav a,
		nav .nav-action {
			min-height: 40px;
			padding: 0.35rem 0;
			font-size: 0.8rem;
			white-space: nowrap;
		}

		.site-footer {
			padding: 0.55rem 0.75rem;
		}

		.footer-inner {
			justify-content: center;
			text-align: center;
			gap: 0.25rem 0.5rem;
		}

		.footer-left {
			justify-content: center;
			gap: 0.2rem 0.5rem;
			font-size: 0.7rem;
		}

		.footer-suite {
			width: 100%;
			justify-content: center;
			flex-wrap: nowrap;
			gap: 0.3rem;
			font-size: 0.68rem;
			white-space: nowrap;
		}

		.suite-item {
			gap: 0.25rem;
		}

		.suite-item svg {
			width: 11px;
			height: 11px;
		}

		.footer-sep {
			display: none;
		}

		.disclaimer {
			text-align: center;
			font-size: 0.6rem;
			line-height: 1.3;
			margin-top: 0.3rem;
		}

		main {
			padding: 1.5rem 1rem 3rem;
		}
	}

	@media (max-width: 390px) {
		.header-content {
			padding: 0.45rem 0.65rem;
			gap: 0.35rem;
		}

		.brand-text {
			font-size: 1rem;
		}

		nav {
			gap: 0.48rem;
		}

		nav a,
		nav .nav-action {
			font-size: 0.75rem;
		}
	}
</style>
