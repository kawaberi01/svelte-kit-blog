import { dataStore } from '$lib/data';
import { searchPosts } from '$lib/utils';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => {
	try {
		const query = url.searchParams.get('q') || '';
		const allPosts = await dataStore.getAllPosts();

		let searchResults = allPosts;
		let totalCount = allPosts.length;

		if (query.trim()) {
			searchResults = searchPosts(allPosts, query);
			totalCount = searchResults.length;
		}

		return {
			posts: searchResults,
			query: query.trim(),
			totalCount,
			allPostsCount: allPosts.length
		};
	} catch (error) {
		console.error('Error loading search results:', error);
		return {
			posts: [],
			query: '',
			totalCount: 0,
			allPostsCount: 0
		};
	}
};
