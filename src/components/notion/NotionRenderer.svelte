<script lang="ts">
	import { onMount } from 'svelte';
	import type { ExtendedRecordMap } from '$lib/types';
	
	export let content: ExtendedRecordMap;
	export const showTableOfContents = true;
	
	let notionContainer: HTMLDivElement;
	let loading = true;
	let error = false;
	
	onMount(async () => {
		if (!content || !notionContainer) {
			error = true;
			loading = false;
			return;
		}
		
		try {
			// react-notion-xを動的にインポート
			// react-notion-xの動的インポートは現在の環境ではサポートされていないため、
			// フォールバックレンダリングを使用
			throw new Error('Using fallback rendering');
			
			// フォールバックレンダリングを使用
			loading = false;
		} catch (err) {
			console.error('Failed to render Notion content:', err);
			error = true;
			loading = false;
		}
	});
	
	// 簡易的なNotionコンテンツレンダラー（フォールバック用）
	function renderSimpleContent(content: ExtendedRecordMap): string {
		if (!content || !content.block) return '';
		
		const blocks = Object.values(content.block);
		let html = '';
		
		blocks.forEach((block) => {
			if (!block || typeof block !== 'object') return;
			const blockData = block as any;
			if (!blockData.value) return;
			
			const { type, properties } = blockData.value;
			const text = properties?.title?.[0]?.[0] || '';
			
			switch (type) {
				case 'header':
					html += `<h1 class="text-3xl font-bold mb-4">${text}</h1>`;
					break;
				case 'sub_header':
					html += `<h2 class="text-2xl font-semibold mb-3">${text}</h2>`;
					break;
				case 'sub_sub_header':
					html += `<h3 class="text-xl font-semibold mb-2">${text}</h3>`;
					break;
				case 'text':
					if (text) {
						html += `<p class="mb-4 leading-relaxed">${text}</p>`;
					}
					break;
				case 'bulleted_list':
					html += `<li class="ml-4">${text}</li>`;
					break;
				case 'numbered_list':
					html += `<li class="ml-4">${text}</li>`;
					break;
			}
		});
		
		return html;
	}
</script>

<div class="notion-content">
	{#if loading}
		<div class="flex items-center justify-center py-8">
			<div class="animate-spin rounded-full h-6 w-6 border-b-2 border-blue-600"></div>
			<span class="ml-3 text-gray-600 dark:text-gray-400">コンテンツを読み込み中...</span>
		</div>
	{:else if error}
		<div class="text-center py-8 text-gray-600 dark:text-gray-400">
			<div class="text-4xl mb-4">📄</div>
			<p>コンテンツを読み込めませんでした</p>
			
			<!-- フォールバック表示 -->
			{#if content}
				<div class="mt-6 text-left max-w-4xl mx-auto">
					<div class="prose prose-gray dark:prose-invert max-w-none">
						{@html renderSimpleContent(content)}
					</div>
				</div>
			{/if}
		</div>
	{:else}
		<!-- React Notion Renderer のコンテナ -->
		<div bind:this={notionContainer} class="notion-renderer-container"></div>
	{/if}
</div>

<style>
	:global(.notion-content) {
		font-family: 'Inter', -apple-system, BlinkMacSystemFont, 'Segoe UI', 'Roboto', sans-serif;
	}
	
	:global(.notion-renderer-container .notion-page) {
		padding: 0;
		margin: 0;
	}
	
	:global(.notion-renderer-container .notion-text) {
		line-height: 1.7;
		margin-bottom: 1rem;
	}
	
	:global(.notion-renderer-container .notion-h1) {
		font-size: 2rem;
		font-weight: 700;
		margin-top: 2rem;
		margin-bottom: 1rem;
	}
	
	:global(.notion-renderer-container .notion-h2) {
		font-size: 1.5rem;
		font-weight: 600;
		margin-top: 1.5rem;
		margin-bottom: 0.75rem;
	}
	
	:global(.notion-renderer-container .notion-h3) {
		font-size: 1.25rem;
		font-weight: 600;
		margin-top: 1.25rem;
		margin-bottom: 0.5rem;
	}
	
	:global(.notion-renderer-container .notion-list) {
		margin-bottom: 1rem;
	}
	
	:global(.notion-renderer-container .notion-list-item) {
		margin-bottom: 0.25rem;
	}
	
	:global(.notion-renderer-container .notion-code) {
		background-color: #f3f4f6;
		border-radius: 0.375rem;
		padding: 1rem;
		margin: 1rem 0;
		overflow-x: auto;
	}
	
	:global(.dark .notion-renderer-container .notion-code) {
		background-color: #1f2937;
	}
	
	:global(.notion-renderer-container .notion-image) {
		margin: 1.5rem 0;
		border-radius: 0.5rem;
		overflow: hidden;
	}
</style>