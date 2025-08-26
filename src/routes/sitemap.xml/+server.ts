import { dataStore } from '$lib/data';
import type { RequestHandler } from './$types';

export const GET: RequestHandler = async () => {
	try {
		const posts = await dataStore.getAllPosts();
		const baseUrl = 'https://your-domain.com'; // 実際のドメインに変更してください

		const sitemap = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
	<!-- トップページ -->
	<url>
		<loc>${baseUrl}/</loc>
		<changefreq>daily</changefreq>
		<priority>1.0</priority>
	</url>
	
	<!-- プロフィールページ -->
	<url>
		<loc>${baseUrl}/profile</loc>
		<changefreq>monthly</changefreq>
		<priority>0.8</priority>
	</url>
	
	<!-- 検索ページ -->
	<url>
		<loc>${baseUrl}/search</loc>
		<changefreq>weekly</changefreq>
		<priority>0.7</priority>
	</url>
	
	<!-- タグページ -->
	<url>
		<loc>${baseUrl}/tags</loc>
		<changefreq>weekly</changefreq>
		<priority>0.7</priority>
	</url>
	
	<!-- 記事ページ -->
	${posts
		.map(
			(post) => `	<url>
		<loc>${baseUrl}/posts/${post.slug}</loc>
		<lastmod>${new Date(post.publishedAt || post.date).toISOString()}</lastmod>
		<changefreq>weekly</changefreq>
		<priority>0.9</priority>
	</url>`
		)
		.join('\n')}
</urlset>`;

		return new Response(sitemap, {
			headers: {
				'Content-Type': 'application/xml',
				'Cache-Control': 'max-age=3600' // 1時間キャッシュ
			}
		});
	} catch (error) {
		console.error('Error generating sitemap:', error);
		return new Response('Error generating sitemap', { status: 500 });
	}
};
