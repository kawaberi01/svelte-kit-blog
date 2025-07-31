<script lang="ts">
	import { NAVIGATION_ITEMS } from '$lib/constants';
	import Button from '../ui/Button.svelte';
	import ThemeToggle from '../ThemeToggle.svelte';
	import NavLinks from './NavLinks.svelte';
	import HeaderContent from './HeaderContent.svelte';
	import { isMobileMenuOpen, toggleMobileMenu } from '$lib/stores';
	
	function handleSearchClick() {
		// 検索ページに遷移
		window.location.href = '/search';
	}
</script>

<header class="sticky top-0 z-50 w-full border-b border-gray-200 dark:border-gray-700 bg-white/80 dark:bg-gray-900/80 backdrop-blur">
	<nav class="container mx-auto px-4 sm:px-6 lg:px-8" aria-label="Top">
		<div class="flex h-16 items-center justify-between">
			<div class="flex items-center">
				<a href="/" class="flex items-center space-x-2 text-xl">
					<HeaderContent />
				</a>
				<NavLinks
					items={NAVIGATION_ITEMS}
					className="ml-10 hidden space-x-8 lg:block"
				/>
			</div>
			
			<div class="flex items-center space-x-2">
				<ThemeToggle />
				<Button
					variant="ghost"
					size="sm"
					on:click={handleSearchClick}
					aria-label="検索"
				>
					<svg
						class="w-4 h-4"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
						/>
					</svg>
					<span class="sr-only">検索</span>
				</Button>
				
				<!-- モバイルメニューボタン -->
				<Button
					variant="ghost"
					size="sm"
					on:click={toggleMobileMenu}
					class="lg:hidden"
					aria-label="メニューを開く"
				>
					<svg
						class="w-4 h-4"
						fill="none"
						stroke="currentColor"
						viewBox="0 0 24 24"
						aria-hidden="true"
					>
						<path
							stroke-linecap="round"
							stroke-linejoin="round"
							stroke-width="2"
							d="M4 6h16M4 12h16M4 18h16"
						/>
					</svg>
					<span class="sr-only">メニューを開く</span>
				</Button>
			</div>
		</div>
		
		<!-- モバイルナビゲーション -->
		<div class="lg:hidden" class:hidden={!$isMobileMenuOpen}>
			<NavLinks
				items={NAVIGATION_ITEMS}
				className="flex flex-wrap justify-center space-x-4 py-4"
			/>
		</div>
	</nav>
</header>