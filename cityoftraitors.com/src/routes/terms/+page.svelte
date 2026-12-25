<script>
	import { getContext } from 'svelte';
	import { DISCORD_INVITE_URL, LATTICE_URL, SEEKER_URL } from '$lib/constants.js';
	import '$lib/styles/legal.css';

	/** @type {((event: MouseEvent) => void) | undefined} */
	const openDiscordModal = getContext('openDiscordModal');
</script>

<svelte:head>
	<title>Terms of Service - City of Traitors</title>
	<link rel="canonical" href="https://cityoftraitors.com/terms/" />
	<meta
		name="description"
		content="Terms of Service for City of Traitors, Seeker, Lattice, and the Seeker Discord bot."
	/>
	<meta property="og:site_name" content="City of Traitors" />
	<meta property="og:type" content="website" />
	<meta property="og:title" content="Terms of Service - City of Traitors" />
	<meta
		property="og:description"
		content="Terms of Service for City of Traitors, Seeker, Lattice, and the Seeker Discord bot."
	/>
	<meta property="og:url" content="https://cityoftraitors.com/terms/" />
	<meta property="og:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
	<meta name="twitter:card" content="summary_large_image" />
	<meta name="twitter:title" content="Terms of Service - City of Traitors" />
	<meta
		name="twitter:description"
		content="Terms of Service for City of Traitors, Seeker, Lattice, and the Seeker Discord bot."
	/>
	<meta name="twitter:image" content="https://cityoftraitors.com/assets/og-card.jpg" />
</svelte:head>

<article class="legal-page">
	<header class="legal-header">
		<p class="legal-eyebrow">City of Traitors Suite</p>
		<h1>Terms of Service</h1>
		<p class="legal-meta">Last updated: December 8, 2026</p>
	</header>

	<div class="legal-prose">
		<section>
			<p>
				These Terms of Service govern your use of <strong>City of Traitors</strong>
				(<a href="/">cityoftraitors.com</a>),
				<a href={SEEKER_URL} target="_blank" rel="noopener noreferrer">Seeker</a>,
				<a href={LATTICE_URL} target="_blank" rel="noopener noreferrer">Lattice</a>, the City of
				Traitors Discord OAuth application, and the Seeker Discord bot. By accessing or signing into
				these services, you agree to these terms.
			</p>
		</section>

		<section>
			<h2>1. Community Tools Provided &ldquo;As Is&rdquo;</h2>
			<p>
				City of Traitors and its companion tools are independent, community-run hobby projects
				provided <strong>&ldquo;as is&rdquo;</strong> and <strong>&ldquo;as available&rdquo;</strong>
				without warranties of any kind.
			</p>
			<p>
				Card pricing, stock availability, restock alerts, and metagame statistics depend on
				third-party marketplaces and public data sources. Data may be delayed, incomplete, or
				inaccurate. Always verify card condition, language, finish, and pricing directly on the
				storefront before making a purchase.
			</p>
		</section>

		<section>
			<h2>2. Acceptable Use</h2>
			<p>When using our websites, APIs, or Discord bot, you agree not to:</p>
			<ul>
				<li>
					Abuse, flood, scrape, or attempt to bypass rate limits, manual check cooldowns, or
					account tier limits.
				</li>
				<li>
					Attempt to gain unauthorized access to other users&rsquo; data, administrative endpoints,
					or underlying infrastructure.
				</li>
				<li>
					Evade an account ban or suspension, including by deleting and re-creating accounts or
					using alternate Discord accounts.
				</li>
				<li>
					Use the services in any manner that violates Discord&rsquo;s Terms of Service or
					Community Guidelines.
				</li>
			</ul>
		</section>

		<section>
			<h2>3. Service Changes &amp; Moderation</h2>
			<p>
				We reserve the right to modify or discontinue features, adjust tier limits, automatically
				pause background scanning for inactive accounts, or suspend or ban accounts that violate
				these terms or disrupt the service for others.
			</p>
		</section>

		<section>
			<h2>4. Intellectual Property &amp; Fan Content</h2>
			<p>
				City of Traitors is unofficial Fan Content permitted under the
				<a
					href="https://company.wizards.com/en/legal/fancontentpolicy"
					target="_blank"
					rel="noopener noreferrer">Wizards of the Coast Fan Content Policy</a
				>. Not approved/endorsed by Wizards. Portions of the materials used are property of Wizards
				of the Coast. &copy;Wizards of the Coast LLC.
			</p>
			<p>
				You retain ownership of the decklists, notes, and match records you submit to Lattice and
				Seeker.
			</p>
		</section>

		<section>
			<h2>5. Updates &amp; Contact</h2>
			<p>
				We may update these terms from time to time as the tools evolve. Continued use of the
				services after an update constitutes acceptance of the revised terms. For questions, please
				reach out in the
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
		<a href="/privacy/">Privacy Policy &rarr;</a>
	</nav>
</article>
