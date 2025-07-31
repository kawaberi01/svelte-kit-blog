import { getPostBySlug, getAllPosts } from '$lib/notion';
import { error } from '@sveltejs/kit';
import type { PageLoad } from './$types';

export const load: PageLoad = async ({ params }) => {
	try {
		const { slug } = params;
		
		// 個別記事を取得
		const post = await getPostBySlug(slug);
		
		if (!post) {
			throw error(404, 'Post not found');
		}
		
		// 関連記事を取得（同じタグを持つ記事）
		const allPosts = await getAllPosts();
		const relatedPosts = allPosts
			.filter(p => 
				p.id !== post.id && 
				p.tags.some(tag => post.tags.includes(tag))
			)
			.slice(0, 3);
		
		return {
			post,
			relatedPosts
		};
	} catch (err) {
		console.error('Error loading post:', err);
		throw error(404, 'Post not found');
	}
};