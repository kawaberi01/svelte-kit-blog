<script lang="ts">
	import { formatDate, truncateText } from '$lib/utils';
	import type { Post } from '$lib/types';
	import Card from './ui/Card.svelte';
	import Badge from './ui/Badge.svelte';
	
	export let post: Post;
	
	$: coverImage = post.coverImage || '/default-cover.jpg';
	$: hasIcon = post.icon && post.icon !== '/default-avatar.png';
	$: formattedDate = formatDate(post.date);
</script>

<Card variant="elevated" padding="none" hover={true}>
	<article class="h-full flex flex-col overflow-hidden">
		<!-- カバー画像 -->
		<header class="relative">
			<a href="/posts/{post.slug}" class="relative block">
				<div class="relative aspect-[16/9] w-full overflow-hidden">
					<img
						src={coverImage}
						alt={post.title}
						class="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
						loading="lazy"
					/>
					{#if post.featured}
						<div class="absolute top-3 left-3">
							<Badge variant="default" size="sm">注目</Badge>
						</div>
					{/if}
				</div>
			</a>
		</header>
		
		<!-- コンテンツ -->
		<div class="p-6 flex-grow">
			<!-- タグ -->
			{#if post.tags.length > 0}
				<div class="flex flex-wrap gap-2 mb-3">
					{#each post.tags as tag}
						<a href="/tags/{encodeURIComponent(tag.toLowerCase().trim())}">
							<Badge
								variant="secondary"
								size="sm"
								class="hover:bg-gray-200 dark:hover:bg-gray-700 transition-colors"
							>
								{tag}
							</Badge>
						</a>
					{/each}
				</div>
			{/if}
			
			<!-- タイトルとアイコン -->
			<div class="flex items-start gap-2 mb-2">
				{#if hasIcon}
					<div class="w-7 h-7 rounded-full overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700">
						{#if post.icon?.startsWith('http')}
							<img
								src={post.icon}
								alt={post.title}
								class="w-full h-full object-cover"
							/>
						{:else}
							<div class="w-full h-full flex items-center justify-center text-xl leading-none">
								{post.icon}
							</div>
						{/if}
					</div>
				{/if}
				<a href="/posts/{post.slug}" class="group">
					<h2 class="text-xl font-semibold text-gray-900 dark:text-white transition-colors group-hover:text-blue-600 dark:group-hover:text-blue-400">
						{post.title}
					</h2>
				</a>
			</div>
			
			<!-- 抜粋 -->
			<p class="text-gray-600 dark:text-gray-400 text-sm leading-relaxed line-clamp-3">
				{truncateText(post.excerpt, 120)}
			</p>
		</div>
		
		<!-- フッター -->
		<footer class="px-6 py-4 mt-auto border-t border-gray-200 dark:border-gray-700">
			<div class="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
				<time class="flex items-center gap-2">
					<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
						<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
					</svg>
					{formattedDate}
				</time>
				
				{#if post.author}
					<div class="flex items-center gap-2">
						<span class="text-xs">by</span>
						<span class="font-medium">{post.author.name}</span>
					</div>
				{/if}
			</div>
		</footer>
	</article>
</Card>

<style>
	.line-clamp-3 {
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style>