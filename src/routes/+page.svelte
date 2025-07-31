<script lang="ts">
	import { onMount } from 'svelte';
	import type { PageData } from './$types';
	import PostCard from '$lib/../components/PostCard.svelte';
	import FeaturedPost from '$lib/../components/FeaturedPost.svelte';
	import Pagination from '$lib/../components/Pagination.svelte';
	import SEOHead from '$lib/../components/SEOHead.svelte';
	import { generateSEOData } from '$lib/seo';
	
	export let data: PageData;
	
	$: ({ posts, featuredPost, pagination } = data);
	
	// ホームページ用のSEO設定
	$: seoData = generateSEOData({
		title: 'ホーム',
		description: 'SvelteKitで構築されたNotionベースのブログアプリケーション。最新の技術記事をお楽しみください。',
		openGraph: {
			type: 'website',
		}
	});
	
	let loading = false;
	
	onMount(() => {
		// ページが読み込まれた後の処理があればここに記述
	});
</script>

<!-- ホームページ用のSEO -->
<SEOHead {seoData} />

<div class="min-h-screen">
	<!-- メインコンテンツ -->
	<div class="container mx-auto px-4 py-8">
		{#if loading}
			<!-- ローディング状態 -->
			<div class="flex items-center justify-center py-12">
				<div class="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600"></div>
				<span class="ml-3 text-gray-600 dark:text-gray-400">読み込み中...</span>
			</div>
		{:else}
			<!-- 注目記事（最初のページのみ表示） -->
			{#if featuredPost && pagination.currentPage === 1}
				<section class="mb-12">
					<h2 class="text-2xl font-bold mb-6 text-gray-900 dark:text-white">
						注目記事
					</h2>
					<FeaturedPost post={featuredPost} />
				</section>
			{/if}
			
			<!-- 記事一覧 -->
			<section>
				<div class="flex items-center justify-between mb-6">
					<h2 class="text-2xl font-bold text-gray-900 dark:text-white">
						{pagination.currentPage === 1 && featuredPost ? '最新記事' : '記事一覧'}
					</h2>
					<div class="text-sm text-gray-600 dark:text-gray-400">
						{pagination.totalPosts}件の記事
					</div>
				</div>
				
				{#if posts.length > 0}
					<!-- 記事グリッド -->
					<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{#each posts as post (post.id)}
							<PostCard {post} />
						{/each}
					</div>
					
					<!-- ページネーション -->
					{#if pagination.totalPages > 1}
						<div class="mt-12">
							<Pagination totalPages={pagination.totalPages} />
						</div>
					{/if}
				{:else}
					<!-- 記事が見つからない場合 -->
					<div class="text-center py-12">
						<div class="text-6xl mb-4">📝</div>
						<h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
							記事が見つかりません
						</h3>
						<p class="text-gray-600 dark:text-gray-400">
							まだ記事が投稿されていないか、現在のページに表示する記事がありません。
						</p>
						{#if pagination.currentPage > 1}
							<a
								href="/"
								class="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
							>
								最初のページに戻る
							</a>
						{/if}
					</div>
				{/if}
			</section>
		{/if}
	</div>
</div>