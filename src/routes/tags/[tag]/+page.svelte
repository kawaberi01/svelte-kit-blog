<script lang="ts">
	import type { PageData } from './$types';
	import PostCard from '$lib/../components/PostCard.svelte';
	import Pagination from '$lib/../components/Pagination.svelte';
	import Badge from '$lib/../components/ui/Badge.svelte';
	
	export let data: PageData;
	
	$: ({ tag, posts, pagination } = data);
</script>

<svelte:head>
	<title>タグ "{tag}" の記事一覧 - SvelteKit Blog</title>
	<meta name="description" content={`"${tag}" タグが付いた記事の一覧です。${pagination.totalPosts}件の記事があります。`} />
</svelte:head>

<div class="min-h-screen">
	<div class="container mx-auto px-4 py-8">
		<div class="max-w-6xl mx-auto">
			<!-- パンくずナビ -->
			<nav class="mb-6 text-sm">
				<ol class="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
					<li><a href="/" class="hover:text-blue-600 dark:hover:text-blue-400">ホーム</a></li>
					<li class="before:content-['/'] before:mx-2">
						<a href="/tags" class="hover:text-blue-600 dark:hover:text-blue-400">タグ</a>
					</li>
					<li class="before:content-['/'] before:mx-2 text-gray-900 dark:text-white">{tag}</li>
				</ol>
			</nav>
			
			<!-- ヘッダー -->
			<div class="mb-8">
				<div class="flex items-center space-x-4 mb-4">
					<Badge variant="default" size="default" class="text-lg px-4 py-2">
						🏷️ {tag}
					</Badge>
				</div>
				<h1 class="text-3xl font-bold text-gray-900 dark:text-white">
					"{tag}" の記事一覧
				</h1>
				<p class="text-gray-600 dark:text-gray-400 mt-2">
					{pagination.totalPosts}件の記事が見つかりました
				</p>
			</div>
			
			{#if posts.length > 0}
				<!-- 記事一覧 -->
				<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3 mb-12">
					{#each posts as post (post.id)}
						<PostCard {post} />
					{/each}
				</div>
				
				<!-- ページネーション -->
				{#if pagination.totalPages > 1}
					<div class="mb-8">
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
					<p class="text-gray-600 dark:text-gray-400 mb-6">
						"{tag}" タグの記事は現在ありません
					</p>
					<div class="space-x-4">
						<a
							href="/tags"
							class="inline-block px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
						>
							他のタグを見る
						</a>
						<a
							href="/"
							class="inline-block px-4 py-2 border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-50 dark:hover:bg-gray-800 transition-colors"
						>
							記事一覧に戻る
						</a>
					</div>
				</div>
			{/if}
			
			<!-- 関連アクション -->
			<div class="border-t border-gray-200 dark:border-gray-700 pt-8">
				<div class="flex items-center justify-between">
					<div>
						<h3 class="text-lg font-semibold text-gray-900 dark:text-white mb-2">
							他のタグも見てみませんか？
						</h3>
						<p class="text-gray-600 dark:text-gray-400">
							興味のあるトピックから記事を見つけることができます
						</p>
					</div>
					<a
						href="/tags"
						class="flex items-center px-4 py-2 bg-gray-100 dark:bg-gray-800 text-gray-700 dark:text-gray-300 rounded-md hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
					>
						全てのタグを見る
						<svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
						</svg>
					</a>
				</div>
			</div>
		</div>
	</div>
</div>