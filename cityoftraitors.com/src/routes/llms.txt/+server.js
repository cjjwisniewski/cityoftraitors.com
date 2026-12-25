import { getAllPosts } from '$lib/utils/posts.js';

export const prerender = true;

const SITE_URL = 'https://cityoftraitors.com';

export const GET = async () => {
	const posts = await getAllPosts();

	const postLines = posts.map((post) => {
		const desc = post.meta.description ? `: ${post.meta.description}` : '';
		return `- [${post.meta.title}](${SITE_URL}${post.path})${desc}`;
	});

	const body = `# City of Traitors

> Editorial Magic: The Gathering blog and community hub for old-frame formats, Premodern, Legacy deck lists, tournament reports, and community tools.

## Public Pages

- [Chronicles (Home)](${SITE_URL}/): Latest tournament reports, rogue brews, and tag-filtered articles.
- [About](${SITE_URL}/about/): About the City of Traitors community and Discord server.
${postLines.join('\n')}
- [RSS Feed](${SITE_URL}/rss.xml): Full RSS feed of published Chronicles.
- [Sitemap](${SITE_URL}/sitemap.xml): XML sitemap of public pages and articles.
- [Privacy Policy](${SITE_URL}/privacy/): Suite-wide privacy policy.
- [Terms of Service](${SITE_URL}/terms/): Suite-wide terms of service.

## Community Tools

- [Seeker](https://seeker.cityoftraitors.com/): Automated stock monitoring, price floors, and Discord DM alerts across 9 US, EU, and Asian MTG storefronts ([llms.txt](https://seeker.cityoftraitors.com/llms.txt)).
- [Lattice](https://lattice.cityoftraitors.com/): Premodern and Legacy matchup matrix, tournament match log, and 75-card decklist tracking with MCP support ([llms.txt](https://lattice.cityoftraitors.com/llms.txt)).
`;

	return new Response(body, {
		headers: {
			'Content-Type': 'text/plain; charset=utf-8',
			'Cache-Control': 'public, max-age=0, s-maxage=300, must-revalidate'
		}
	});
};
