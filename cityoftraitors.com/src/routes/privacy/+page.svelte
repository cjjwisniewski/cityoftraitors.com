<script>
	import { getContext } from 'svelte';
	import { DISCORD_INVITE_URL, LATTICE_URL, SEEKER_URL } from '$lib/constants.js';
	import '$lib/styles/legal.css';

	/** @type {((event: MouseEvent) => void) | undefined} */
	const openDiscordModal = getContext('openDiscordModal');
</script>

<svelte:head>
	<title>Privacy Policy - City of Traitors</title>
	<link rel="canonical" href="https://cityoftraitors.com/privacy/" />
	<meta
		name="description"
		content="Privacy Policy for City of Traitors, Seeker, Lattice, and the Seeker Discord bot."
	/>
	<meta property="og:site_name" content="City of Traitors" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Privacy Policy - City of Traitors" />
	<meta
		property="og:description"
		content="Privacy Policy for City of Traitors, Seeker, Lattice, and the Seeker Discord bot."
	/>
	<meta property="og:url" content="https://cityoftraitors.com/privacy/" />
	<meta property="og:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Privacy Policy - City of Traitors" />
	<meta
		name="twitter:description"
		content="Privacy Policy for City of Traitors, Seeker, Lattice, and the Seeker Discord bot."
	/>
	<meta name="twitter:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
</svelte:head>

<article class="legal-page">
	<header class="legal-header">
		<p class="legal-eyebrow">City of Traitors Suite</p>
		<h1>Privacy Policy</h1>
		<p class="legal-meta">Last updated: December 8, 2026</p>
	</header>

	<div class="legal-prose">
		<section>
			<p>
				This Privacy Policy explains what information is collected and how it is used across
				<strong>City of Traitors</strong> (<a href="/">cityoftraitors.com</a>),
				<a href={SEEKER_URL} target="_blank" rel="noopener noreferrer">Seeker</a>,
				<a href={LATTICE_URL} target="_blank" rel="noopener noreferrer">Lattice</a>, the City of
				Traitors Discord OAuth application, and the Seeker Discord bot.
			</p>
		</section>

		<section>
			<h2>1. Information We Collect</h2>
			<ul>
				<li>
					<strong>Discord account data (Seeker &amp; Lattice):</strong> When you sign in with
					Discord, we receive your Discord user ID, username, display name, avatar, and your
					membership/role status in the City of Traitors Discord server. We do <em>not</em> collect
					your email address, Discord password, or Discord message history.
				</li>
				<li>
					<strong>Data you enter in our tools:</strong> In Seeker, we store your card watchlist,
					condition/finish/language filters, price caps, marketplace toggles, and alert/digest
					preferences. In Lattice, we store your decklists, match logs, tournament records, and any
					personal API tokens you create (stored only as SHA-256 hashes).
				</li>
				<li>
					<strong>Static blog (cityoftraitors.com):</strong> Reading articles does not require an
					account. We do not use third-party advertising networks, cross-site trackers, or data
					brokers.
				</li>
			</ul>
		</section>

		<section>
			<h2>2. Cookies &amp; Local Storage</h2>
			<ul>
				<li>
					<strong>Theme preference cookie (<code>cot_theme</code>):</strong> A functional cookie
					scoped to <code>*.cityoftraitors.com</code> used solely to keep your light/dark theme
					selection synchronized across the suite.
				</li>
				<li>
					<strong>Browser storage:</strong> Seeker and Lattice use <code>localStorage</code> for
					your signed-in session token and UI preferences. Lattice also uses
					<code>IndexedDB</code> for optional local caching and demo mode data.
				</li>
			</ul>
		</section>

		<section>
			<h2>3. How We Use Information</h2>
			<ul>
				<li>Authenticate your account and determine access tiers and feature eligibility.</li>
				<li>
					Run background stock checks and send Discord DM restock alerts or digests when you opt in
					(Seeker).
				</li>
				<li>Store and render your private match history, decks, and analytics (Lattice).</li>
				<li>Protect service reliability, enforce rate limits, and prevent abuse or ban evasion.</li>
			</ul>
		</section>

		<section>
			<h2>4. Infrastructure &amp; Third-Party Services</h2>
			<p>
				We do not sell or rent your personal data. We rely on the following infrastructure and
				integrations to operate the suite:
			</p>
			<ul>
				<li>
					<strong>Microsoft Azure:</strong> Hosts backend APIs, scheduled workers, and database
					storage.
				</li>
				<li>
					<strong>Cloudflare:</strong> Provides DNS, static asset delivery, and edge security.
				</li>
				<li>
					<strong>Discord:</strong> Handles OAuth2 sign-in, slash commands, and Seeker DM
					notifications.
				</li>
				<li>
					<strong>Card &amp; marketplace data sources:</strong> Public APIs and storefronts (such as
					Scryfall, TCGplayer, CardTrader, Manapool, Card Kingdom, eBay, Hareruya, HiMarket, Ruten,
					Cardmarket, and MTGTop8) are queried for card metadata, pricing, and stock availability.
					Your personal account information is never shared with these marketplaces.
				</li>
			</ul>
		</section>

		<section>
			<h2>5. Data Retention &amp; Deletion</h2>
			<p>
				Your watchlist, match logs, and settings are retained while your account is active. You can
				permanently delete your account and associated data at any time from the
				<code>/account</code> page in Seeker or Lattice, or by requesting deletion in the City of
				Traitors Discord server.
			</p>
			<p>
				Minimal moderation records (such as the Discord user ID of a banned account) may be retained
				solely to enforce bans and protect the service from abuse.
			</p>
		</section>

		<section>
			<h2>6. Contact</h2>
			<p>
				If you have questions about this policy or need help with a data deletion request, please
				reach out to an administrator in the
				<a
					href={DISCORD_INVITE_URL}
					target="_blank"
					rel="noopener noreferrer"
					on:click={openDiscordModal}>City of Traitors Discord server</a
				>.
			</p>
		</section>
	</div>

	<nav class="legal-footer-nav" aria-label="Legal documents">
		<a href="/">&larr; Back to City of Traitors</a>
		<a href="/terms/">Terms of Service &rarr;</a>
	</nav>
</article>
