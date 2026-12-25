import { getAllPosts } from '$lib/utils/posts.js';

export const load = async () => {
	const posts = await getAllPosts();
	return { posts };
};
