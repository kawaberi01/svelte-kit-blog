<script lang="ts">
	import { page } from '$app/stores';
	import Button from '$lib/../components/ui/Button.svelte';
	
	$: status = $page.status;
	$: message = $page.error?.message || 'An error occurred';
	
	function getErrorTitle(status: number): string {
		switch (status) {
			case 404:
				return 'ページが見つかりません';
			case 500:
				return 'サーバーエラー';
			case 403:
				return 'アクセス権限がありません';
			default:
				return 'エラーが発生しました';
		}
	}
	
	function getErrorDescription(status: number): string {
		switch (status) {
			case 404:
				return 'お探しのページは存在しないか、移動または削除された可能性があります。';
			case 500:
				return 'サーバーで問題が発生しました。しばらく時間をおいてから再度お試しください。';
			case 403:
				return 'このページにアクセスする権限がありません。';
			default:
				return '予期しないエラーが発生しました。';
		}
	}
	
	function getErrorIcon(status: number): string {
		switch (status) {
			case 404:
				return '🔍';
			case 500:
				return '⚠️';
			case 403:
				return '🚫';
			default:
				return '❗';
		}
	}
	
	function goBack() {
		if (typeof window !== 'undefined') {
			if (window.history.length > 1) {
				window.history.back();
			} else {
				window.location.href = '/';
			}
		}
	}
</script>

<svelte:head>
	<title>{getErrorTitle(status)} - SvelteKit Blog</title>
	<meta name="description" content={getErrorDescription(status)} />
	<meta name="robots" content="noindex, nofollow" />
</svelte:head>

<div class="min-h-screen flex items-center justify-center bg-gray-50 dark:bg-gray-900">
	<div class="max-w-md w-full mx-auto px-4">
		<div class="text-center">
			<!-- エラーアイコン -->
			<div class="text-8xl mb-6">
				{getErrorIcon(status)}
			</div>
			
			<!-- エラーコード -->
			<div class="text-6xl font-bold text-gray-300 dark:text-gray-600 mb-4">
				{status}
			</div>
			
			<!-- エラータイトル -->
			<h1 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
				{getErrorTitle(status)}
			</h1>
			
			<!-- エラー説明 -->
			<p class="text-gray-600 dark:text-gray-400 mb-8 leading-relaxed">
				{getErrorDescription(status)}
			</p>
			
			<!-- エラーメッセージ（開発環境のみ） -->
			{#if message && message !== 'Not found' && message !== getErrorTitle(status)}
				<div class="bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-lg p-4 mb-6">
					<p class="text-sm text-red-700 dark:text-red-300 font-mono">
						{message}
					</p>
				</div>
			{/if}
			
			<!-- アクションボタン -->
			<div class="space-y-3">
				<Button href="/" size="lg" class="w-full">
					<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"/>
					</svg>
					ホームに戻る
				</Button>
				
				<Button variant="outline" size="lg" class="w-full" on:click={goBack}>
					<svg class="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M10 19l-7-7m0 0l7-7m-7 7h18"/>
					</svg>
					前のページに戻る
				</Button>
			</div>
			
			<!-- 追加のヘルプリンク -->
			<div class="mt-8 pt-6 border-t border-gray-200 dark:border-gray-700">
				<p class="text-sm text-gray-500 dark:text-gray-400 mb-4">
					お困りですか？以下もお試しください：
				</p>
				<div class="flex justify-center space-x-6 text-sm">
					<a
						href="/search"
						class="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
					>
						記事を検索
					</a>
					<a
						href="/tags"
						class="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
					>
						タグ一覧
					</a>
					<a
						href="/profile"
						class="text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 transition-colors"
					>
						プロフィール
					</a>
				</div>
			</div>
		</div>
	</div>
</div>