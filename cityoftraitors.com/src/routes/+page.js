export const load = async ({ fetch }) => {
	const response = await fetch('/api/posts');
	if (!response.ok) {
		throw new Error(`Failed to load posts (${response.status})`);
	}
	const posts = await response.json();
	return { posts };
};
