<script lang="ts">
	import { page } from '$app/stores';
	import Button from './ui/Button.svelte';
	
	export let totalPages: number;
	
	$: currentPage = Number($page.url.searchParams.get('page')) || 1;
	$: pathname = $page.url.pathname;
	
	function createPageURL(pageNumber: number): string {
		const params = new URLSearchParams($page.url.searchParams.toString());
		if (pageNumber === 1) {
			params.delete('page');
		} else {
			params.set('page', pageNumber.toString());
		}
		const queryString = params.toString();
		return queryString ? `${pathname}?${queryString}` : pathname;
	}
	
	$: hasPreviousPage = currentPage > 1;
	$: hasNextPage = currentPage < totalPages;
	
	// 表示するページ番号の配列を生成
	$: pageNumbers = (() => {
		const pages: (number | string)[] = [];
		const maxVisible = 5; // 表示する最大ページ数
		
		if (totalPages <= maxVisible) {
			// 総ページ数が少ない場合は全て表示
			for (let i = 1; i <= totalPages; i++) {
				pages.push(i);
			}
		} else {
			// 現在のページを中心にページを表示
			let start = Math.max(1, currentPage - Math.floor(maxVisible / 2));
			let end = Math.min(totalPages, start + maxVisible - 1);
			
			// 終端調整
			if (end - start < maxVisible - 1) {
				start = Math.max(1, end - maxVisible + 1);
			}
			
			// 最初のページと省略記号
			if (start > 1) {
				pages.push(1);
				if (start > 2) {
					pages.push('...');
				}
			}
			
			// 中央のページ群
			for (let i = start; i <= end; i++) {
				pages.push(i);
			}
			
			// 省略記号と最後のページ
			if (end < totalPages) {
				if (end < totalPages - 1) {
					pages.push('...');
				}
				pages.push(totalPages);
			}
		}
		
		return pages;
	})();
</script>

{#if totalPages > 1}
	<nav class="flex items-center justify-center space-x-2" aria-label="ページネーション">
		<!-- 最初のページへ -->
		<Button
			variant="outline"
			size="sm"
			disabled={!hasPreviousPage}
			href={hasPreviousPage ? createPageURL(1) : undefined}
			aria-label="最初のページ"
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M11 19l-7-7 7-7m8 14l-7-7 7-7"/>
			</svg>
		</Button>
		
		<!-- 前のページへ -->
		<Button
			variant="outline"
			size="sm"
			disabled={!hasPreviousPage}
			href={hasPreviousPage ? createPageURL(currentPage - 1) : undefined}
			aria-label="前のページ"
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"/>
			</svg>
		</Button>
		
		<!-- ページ番号 -->
		<div class="flex items-center space-x-1">
			{#each pageNumbers as pageNum}
				{#if pageNum === '...'}
					<span class="px-3 py-2 text-gray-500 dark:text-gray-400">…</span>
				{:else if pageNum === currentPage}
					<span
						class="px-3 py-2 text-sm font-medium bg-blue-600 text-white rounded-md"
						aria-current="page"
					>
						{pageNum}
					</span>
				{:else}
					<a
						href={createPageURL(Number(pageNum))}
						class="px-3 py-2 text-sm font-medium text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-gray-700 rounded-md transition-colors"
						aria-label="ページ {pageNum}"
					>
						{pageNum}
					</a>
				{/if}
			{/each}
		</div>
		
		<!-- 次のページへ -->
		<Button
			variant="outline"
			size="sm"
			disabled={!hasNextPage}
			href={hasNextPage ? createPageURL(currentPage + 1) : undefined}
			aria-label="次のページ"
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9 5l7 7-7 7"/>
			</svg>
		</Button>
		
		<!-- 最後のページへ -->
		<Button
			variant="outline"
			size="sm"
			disabled={!hasNextPage}
			href={hasNextPage ? createPageURL(totalPages) : undefined}
			aria-label="最後のページ"
		>
			<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
				<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13 5l7 7-7 7M5 5l7 7-7 7"/>
			</svg>
		</Button>
		
		<!-- ページ情報 -->
		<div class="hidden sm:block ml-4">
			<span class="text-sm text-gray-600 dark:text-gray-400">
				{currentPage} / {totalPages} ページ
			</span>
		</div>
	</nav>
{/if}