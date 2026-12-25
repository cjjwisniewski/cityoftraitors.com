import { json } from '@sveltejs/kit';
import { getAllPosts } from '$lib/utils/posts.js';

export const prerender = true;

export const GET = async () => {
	const posts = await getAllPosts();
	return json(
		posts.map(({ meta, path, readingTime }) => ({
			meta,
			path,
			readingTime
		}))
	);
};
