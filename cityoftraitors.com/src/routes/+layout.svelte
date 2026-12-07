<script>
	import { setContext } from 'svelte';
	import { page } from '$app/stores';
	import favicon from '$lib/assets/favicon.svg';
	import DiscordInviteModal from '$lib/components/DiscordInviteModal.svelte';
	import ThemeToggle from '$lib/components/ThemeToggle.svelte';
	import { DISCORD_INVITE_URL, LATTICE_URL, SEEKER_URL } from '$lib/constants.js';
	import '@fontsource/ibm-plex-sans/400.css';
	import '@fontsource/ibm-plex-sans/500.css';
	import '@fontsource/ibm-plex-sans/600.css';
	import '@fontsource/ibm-plex-sans/700.css';
	import '@fontsource/ibm-plex-mono/400.css';
	import '@fontsource/ibm-plex-mono/500.css';
	import '@fontsource/ibm-plex-mono/600.css';
	import '@fontsource-variable/newsreader/opsz.css';
	import '@fontsource-variable/newsreader/opsz-italic.css';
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
		document.body.style.overflow = '';
		lastFocusedEl?.focus();
		lastFocusedEl = null;
	}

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
				<a
					href="/about"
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
		<div class="footer-content">
			<div class="footer-meta">
				<span class="copyright">&copy; {new Date().getFullYear()} City of Traitors</span>
				<span class="footer-sep" aria-hidden="true">&middot;</span>
				<span class="footer-links">
					<a href={SEEKER_URL} target="_blank" rel="noopener noreferrer">Seeker</a>
					<span aria-hidden="true">&middot;</span>
					<a href={LATTICE_URL} target="_blank" rel="noopener noreferrer">Lattice</a>
					<span aria-hidden="true">&middot;</span>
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
			<p class="disclaimer">
				Artwork: <em>City of Traitors</em> by Kev Walker. City of Traitors is unofficial Fan Content
				permitted under the
				<a
					href="https://company.wizards.com/en/legal/fancontentpolicy"
					target="_blank"
					rel="noopener noreferrer">Fan Content Policy</a
				>. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards
				of the Coast. &copy;Wizards of the Coast LLC.
			</p>
		</div>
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
		padding: 1.25rem 1.5rem 1.5rem;
		background: var(--color-bg-elevated);
		border-top: 1px solid var(--color-border);
	}

	.footer-content {
		max-width: var(--max-width);
		margin: 0 auto;
		text-align: center;
	}

	.footer-meta {
		display: flex;
		justify-content: center;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.35rem 0.55rem;
		font-family: var(--font-sans);
		font-size: 0.82rem;
		color: var(--color-text-muted);
	}

	.copyright {
		margin: 0;
		color: var(--color-text-muted);
	}

	.footer-links {
		display: inline-flex;
		justify-content: center;
		align-items: center;
		flex-wrap: wrap;
		gap: 0.5rem;
	}

	.footer-links a {
		color: var(--color-text-muted);
		text-decoration: none;
		transition: color 0.2s ease;
	}

	.footer-links a:hover {
		color: var(--color-accent-bright);
	}

	.disclaimer {
		font-family: var(--font-sans);
		font-size: 0.72rem;
		line-height: 1.45;
		margin: 0.5rem auto 0;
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
			padding: 0.65rem 1rem;
			flex-wrap: wrap;
			gap: 0.5rem 0.75rem;
		}

		.brand-text {
			font-size: 1.35rem;
		}

		nav {
			gap: 0.85rem;
			margin-left: auto;
		}

		nav a,
		nav .nav-action {
			min-height: 44px;
			padding: 0.5rem 0;
			font-size: 0.85rem;
		}

		.footer-links a {
			min-height: 44px;
			display: inline-flex;
			align-items: center;
			padding: 0 0.25rem;
		}

		main {
			padding: 1.5rem 1rem 3rem;
		}
	}
</style>
