import { getAllPosts } from '$lib/notion';
import { paginatePosts } from '$lib/utils';
import { POSTS_PER_PAGE } from '$lib/constants';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ url }) => {
	try {
		const page = Number(url.searchParams.get('page')) || 1;
		
		// 全ての記事を取得
		const allPosts = await getAllPosts();
		
		// ページネーション処理
		const paginationResult = paginatePosts(allPosts, page, POSTS_PER_PAGE);
		
		// 404チェック
		if (page > paginationResult.totalPages && paginationResult.totalPages > 0) {
			throw new Error('Page not found');
		}
		
		// 注目記事を取得（最初のページのみ）
		const featuredPost = page === 1 ? allPosts.find(post => post.featured) : null;
		
		return {
			posts: paginationResult.posts,
			featuredPost,
			pagination: {
				currentPage: paginationResult.currentPage,
				totalPages: paginationResult.totalPages,
				totalPosts: paginationResult.totalPosts,
				postsPerPage: paginationResult.postsPerPage
			}
		};
	} catch (error) {
		console.error('Error loading posts:', error);
		return {
			posts: [],
			featuredPost: null,
			pagination: {
				currentPage: 1,
				totalPages: 1,
				totalPosts: 0,
				postsPerPage: POSTS_PER_PAGE
			}
		};
	}
};