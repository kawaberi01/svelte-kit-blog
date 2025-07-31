import { getAllPosts } from '$lib/notion';
import { filterPostsByTag, paginatePosts } from '$lib/utils';
import { POSTS_PER_PAGE } from '$lib/constants';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params, url }) => {
	try {
		const { tag } = params;
		const page = Number(url.searchParams.get('page')) || 1;
		
		// タグをデコード
		const decodedTag = decodeURIComponent(tag);
		
		// 全記事を取得
		const allPosts = await getAllPosts();
		
		// タグに一致する記事をフィルタリング
		const taggedPosts = filterPostsByTag(allPosts, decodedTag);
		
		if (taggedPosts.length === 0) {
			throw error(404, `Tag "${decodedTag}" not found`);
		}
		
		// ページネーション処理
		const paginationResult = paginatePosts(taggedPosts, page, POSTS_PER_PAGE);
		
		// 404チェック
		if (page > paginationResult.totalPages && paginationResult.totalPages > 0) {
			throw error(404, 'Page not found');
		}
		
		return {
			tag: decodedTag,
			posts: paginationResult.posts,
			pagination: {
				currentPage: paginationResult.currentPage,
				totalPages: paginationResult.totalPages,
				totalPosts: paginationResult.totalPosts,
				postsPerPage: paginationResult.postsPerPage
			}
		};
	} catch (err) {
		console.error('Error loading tag posts:', err);
		throw error(404, 'Tag not found');
	}
};