<script lang="ts">
	import type { PageData } from './$types';
	import Badge from '$lib/../components/ui/Badge.svelte';
	
	export let data: PageData;
	
	$: ({ tags, totalPosts } = data);
	
	// タグを使用頻度でソート
	$: sortedTags = [...tags].sort((a, b) => b.count - a.count);
</script>

<svelte:head>
	<title>タグ一覧 - SvelteKit Blog</title>
	<meta name="description" content="ブログ記事のタグ一覧ページです。興味のあるトピックから記事を探すことができます。" />
</svelte:head>

<div class="min-h-screen">
	<div class="container mx-auto px-4 py-8">
		<div class="max-w-6xl mx-auto">
			<!-- ヘッダー -->
			<div class="text-center mb-12">
				<h1 class="text-4xl font-bold mb-4 text-gray-900 dark:text-white">タグ一覧</h1>
				<p class="text-lg text-gray-600 dark:text-gray-400">
					{tags.length}個のタグから記事を探せます
				</p>
				<p class="text-sm text-gray-500 dark:text-gray-500 mt-2">
					全{totalPosts}件の記事
				</p>
			</div>
			
			{#if tags.length > 0}
				<!-- タグクラウド風表示 -->
				<div class="mb-12">
					<h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">人気のタグ</h2>
					<div class="flex flex-wrap gap-3 justify-center">
						{#each sortedTags.slice(0, 10) as { tag, count }}
							<a
								href="/tags/{encodeURIComponent(tag.toLowerCase().trim())}"
								class="group"
							>
								<Badge
									variant="outline"
									size="default"
									class="text-sm px-4 py-2 hover:bg-blue-50 dark:hover:bg-blue-900/20 hover:border-blue-300 dark:hover:border-blue-600 transition-all duration-200 group-hover:scale-105"
								>
									<span class="font-medium">{tag}</span>
									<span class="ml-2 text-xs bg-gray-100 dark:bg-gray-700 px-2 py-0.5 rounded-full">
										{count}
									</span>
								</Badge>
							</a>
						{/each}
					</div>
				</div>
				
				<!-- 全タグリスト -->
				<div>
					<h2 class="text-2xl font-semibold mb-6 text-gray-900 dark:text-white">全てのタグ</h2>
					<div class="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
						{#each sortedTags as { tag, count }}
							<a
								href="/tags/{encodeURIComponent(tag.toLowerCase().trim())}"
								class="group block p-4 rounded-lg border border-gray-200 dark:border-gray-700 hover:border-blue-300 dark:hover:border-blue-600 hover:shadow-md transition-all duration-200"
							>
								<div class="flex items-center justify-between">
									<div class="flex items-center space-x-3">
										<div class="w-3 h-3 bg-blue-500 rounded-full group-hover:scale-110 transition-transform"></div>
										<span class="font-medium text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400">
											{tag}
										</span>
									</div>
									<div class="flex items-center space-x-2">
										<span class="text-sm text-gray-500 dark:text-gray-400">
											{count}件
										</span>
										<svg class="w-4 h-4 text-gray-400 group-hover:text-blue-500 transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
											<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
										</svg>
									</div>
								</div>
							</a>
						{/each}
					</div>
				</div>
			{:else}
				<!-- タグが見つからない場合 -->
				<div class="text-center py-12">
					<div class="text-6xl mb-4">🏷️</div>
					<h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
						タグが見つかりません
					</h3>
					<p class="text-gray-600 dark:text-gray-400">
						まだタグ付きの記事が投稿されていません
					</p>
					<a
						href="/"
						class="inline-block mt-4 px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
					>
						記事一覧に戻る
					</a>
				</div>
			{/if}
		</div>
	</div>
</div>