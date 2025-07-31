import { getAllPosts } from '$lib/notion';
import { getAllTags } from '$lib/utils';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	try {
		const allPosts = await getAllPosts();
		const tags = getAllTags(allPosts);
		
		return {
			tags,
			totalPosts: allPosts.length
		};
	} catch (error) {
		console.error('Error loading tags:', error);
		return {
			tags: [],
			totalPosts: 0
		};
	}
};