import { estimateReadingTime } from '$lib/utils/format.js';

/**
 * @typedef {{
 *   title: string;
 *   date: string;
 *   description?: string;
 *   author?: string;
 *   tags?: string[];
 * }} PostMeta
 */

/**
 * @typedef {{
 *   slug: string;
 *   path: string;
 *   readingTime: number;
 *   meta: PostMeta & { tags: string[] };
 * }} PostSummary
 */

/**
 * Load all markdown chronicle summaries sorted newest-first.
 * @returns {Promise<PostSummary[]>}
 */
export async function getAllPosts() {
	const allPostFiles = import.meta.glob('/src/lib/posts/*.md');
	const rawPostFiles = import.meta.glob('/src/lib/posts/*.md', {
		query: '?raw',
		import: 'default'
	});

	const posts = await Promise.all(
		Object.entries(allPostFiles).map(async ([filePath, resolver]) => {
			const { metadata } = /** @type {{ metadata: PostMeta }} */ (await resolver());
			const rawResolver = rawPostFiles[filePath];
			const raw = rawResolver ? String(await rawResolver()) : '';
			const filename = filePath.split('/').pop() ?? '';
			const slug = filename.slice(0, -3);

			return {
				slug,
				path: `/blog/${slug}/`,
				readingTime: estimateReadingTime(raw),
				meta: {
					...metadata,
					title: String(metadata.title ?? slug),
					date: String(metadata.date ?? ''),
					description: metadata.description ? String(metadata.description) : undefined,
					author: metadata.author ? String(metadata.author) : undefined,
					tags: Array.isArray(metadata.tags) ? metadata.tags.map(String) : []
				}
			};
		})
	);

	return posts.sort((a, b) => new Date(b.meta.date).getTime() - new Date(a.meta.date).getTime());
}
