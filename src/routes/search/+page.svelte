<script lang="ts">
	import { onMount } from 'svelte';
	import { page } from '$app/stores';
	import { goto } from '$app/navigation';
	import type { PageData } from './$types';
	import { debounce } from '$lib/utils';
	import PostCard from '$lib/../components/PostCard.svelte';
	import Input from '$lib/../components/ui/Input.svelte';
	import Button from '$lib/../components/ui/Button.svelte';
	
	export let data: PageData;
	
	$: ({ posts, query, totalCount, allPostsCount } = data);
	
	let searchInput = query;
	let isSearching = false;
	
	// デバウンス付きの検索関数
	const debouncedSearch = debounce((searchQuery: string) => {
		const params = new URLSearchParams($page.url.searchParams);
		if (searchQuery.trim()) {
			params.set('q', searchQuery.trim());
		} else {
			params.delete('q');
		}
		
		const newUrl = `/search${params.toString() ? `?${params.toString()}` : ''}`;
		goto(newUrl, { replaceState: true });
		isSearching = false;
	}, 300);
	
	function handleSearchInput(event: Event) {
		const target = event.target as HTMLInputElement;
		searchInput = target.value;
		isSearching = true;
		debouncedSearch(searchInput);
	}
	
	function handleSearchSubmit() {
		isSearching = true;
		debouncedSearch(searchInput);
	}
	
	function clearSearch() {
		searchInput = '';
		goto('/search', { replaceState: true });
	}
	
	onMount(() => {
		// ページロード時に検索フィールドにフォーカス
		const searchField = document.getElementById('search-input');
		if (searchField) {
			searchField.focus();
		}
	});
</script>

<svelte:head>
	<title>{query ? `"${query}" の検索結果` : '記事検索'} - SvelteKit Blog</title>
	<meta name="description" content={query ? `"${query}" に関する記事の検索結果` : 'ブログ記事を検索できます'} />
</svelte:head>

<div class="min-h-screen">
	<div class="container mx-auto px-4 py-8">
		<div class="max-w-4xl mx-auto">
			<!-- 検索ヘッダー -->
			<div class="text-center mb-8">
				<h1 class="text-3xl font-bold mb-4 text-gray-900 dark:text-white">記事検索</h1>
				<p class="text-gray-600 dark:text-gray-400">
					{allPostsCount}件の記事から検索できます
				</p>
			</div>
			
			<!-- 検索フォーム -->
			<form on:submit|preventDefault={handleSearchSubmit} class="mb-8">
				<div class="flex gap-3">
					<div class="flex-1">
						<Input
							id="search-input"
							type="text"
							placeholder="記事のタイトル、内容、タグから検索..."
							bind:value={searchInput}
							on:input={handleSearchInput}
							size="lg"
						/>
					</div>
					<Button type="submit" size="lg" disabled={isSearching}>
						{#if isSearching}
							<div class="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
						{:else}
							<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"/>
							</svg>
						{/if}
						検索
					</Button>
				</div>
			</form>
			
			<!-- 検索結果ヘッダー -->
			{#if query}
				<div class="flex items-center justify-between mb-6 pb-4 border-b border-gray-200 dark:border-gray-700">
					<div>
						<h2 class="text-xl font-semibold text-gray-900 dark:text-white">
							"{query}" の検索結果
						</h2>
						<p class="text-sm text-gray-600 dark:text-gray-400 mt-1">
							{totalCount}件の記事が見つかりました
						</p>
					</div>
					<Button variant="ghost" size="sm" on:click={clearSearch}>
						<svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"/>
						</svg>
						クリア
					</Button>
				</div>
			{/if}
			
			<!-- 検索結果 -->
			{#if query && posts.length > 0}
				<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
					{#each posts as post (post.id)}
						<PostCard {post} />
					{/each}
				</div>
			{:else if query && posts.length === 0}
				<!-- 検索結果なし -->
				<div class="text-center py-12">
					<div class="text-6xl mb-4">🔍</div>
					<h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
						検索結果が見つかりません
					</h3>
					<p class="text-gray-600 dark:text-gray-400 mb-4">
						"{query}" に一致する記事はありませんでした
					</p>
					<div class="space-y-2 text-sm text-gray-500 dark:text-gray-500">
						<p>検索のヒント:</p>
						<ul class="list-disc list-inside space-y-1">
							<li>より一般的なキーワードを試してみてください</li>
							<li>スペルを確認してください</li>
							<li>関連するタグで検索してみてください</li>
						</ul>
					</div>
					<Button variant="outline" class="mt-6" on:click={clearSearch}>
						全ての記事を表示
					</Button>
				</div>
			{:else if !query}
				<!-- 初期状態または検索クリア後 -->
				<div class="text-center py-12">
					<div class="text-6xl mb-4">📚</div>
					<h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
						記事を検索しましょう
					</h3>
					<p class="text-gray-600 dark:text-gray-400">
						上の検索ボックスにキーワードを入力してください
					</p>
				</div>
				
				<!-- 最近の記事を表示 -->
				{#if posts.length > 0}
					<div class="mt-12">
						<h3 class="text-lg font-semibold mb-6 text-gray-900 dark:text-white">最近の記事</h3>
						<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
							{#each posts.slice(0, 6) as post (post.id)}
								<PostCard {post} />
							{/each}
						</div>
						{#if posts.length > 6}
							<div class="text-center mt-8">
								<a
									href="/"
									class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
								>
									全ての記事を見る
									<svg class="w-4 h-4 ml-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
										<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
									</svg>
								</a>
							</div>
						{/if}
					</div>
				{/if}
			{/if}
		</div>
	</div>
</div>