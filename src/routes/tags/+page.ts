import { dataStore } from '$lib/data';
import { getAllTags } from '$lib/utils';
import type { PageLoad } from './$types';

export const load: PageLoad = async () => {
	try {
		const allPosts = await dataStore.getAllPosts();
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
