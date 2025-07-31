<script lang="ts">
	import { formatDate, truncateText } from '$lib/utils';
	import type { Post } from '$lib/types';
	import Badge from './ui/Badge.svelte';
	
	export let post: Post;
	
	$: hasIcon = post.icon && post.icon !== '/default-avatar.png';
	$: formattedDate = formatDate(post.date);
	$: coverImage = post.coverImage || '/default-cover.jpg';
</script>

<article class="group relative rounded-lg border border-gray-200 dark:border-gray-700 overflow-hidden bg-white dark:bg-gray-800 shadow-lg hover:shadow-xl transition-shadow duration-300">
	<!-- カバー画像 -->
	<div class="aspect-[21/9] relative overflow-hidden">
		<img
			src={coverImage}
			alt={post.title}
			class="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
			loading="eager"
		/>
		<div class="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent"></div>
		
		<!-- 注目バッジ -->
		<div class="absolute top-4 left-4">
			<Badge variant="default" size="default">
				⭐ 注目記事
			</Badge>
		</div>
	</div>
	
	<!-- コンテンツ -->
	<div class="p-6">
		<div class="flex flex-col justify-between space-y-4">
			<!-- タグ -->
			{#if post.tags.length > 0}
				<div class="flex flex-wrap gap-2">
					{#each post.tags as tag}
						<a href="/tags/{encodeURIComponent(tag.toLowerCase().trim())}">
							<Badge
								variant="outline"
								size="sm"
								class="hover:bg-gray-100 dark:hover:bg-gray-700 transition-colors"
							>
								{tag}
							</Badge>
						</a>
					{/each}
				</div>
			{/if}
			
			<!-- タイトルセクション -->
			<div>
				<div class="flex items-start gap-3">
					{#if hasIcon}
						<div class="w-8 h-8 rounded-full overflow-hidden flex-shrink-0 border border-gray-200 dark:border-gray-700">
							{#if post.icon?.startsWith('http')}
								<img
									src={post.icon}
									alt={post.title}
									class="w-full h-full object-cover"
								/>
							{:else}
								<div class="w-full h-full flex items-center justify-center text-2xl leading-none">
									{post.icon}
								</div>
							{/if}
						</div>
					{/if}
					<a href="/posts/{post.slug}" class="hover:underline">
						<h2 class="text-xl md:text-2xl font-semibold tracking-tight text-gray-900 dark:text-white group-hover:text-blue-600 dark:group-hover:text-blue-400 transition-colors">
							{post.title}
						</h2>
					</a>
				</div>
				
				<!-- 説明文 -->
				<div class="mt-3 text-gray-600 dark:text-gray-400 leading-relaxed">
					<p class="line-clamp-3">
						{truncateText(post.description || post.excerpt, 200)}
					</p>
				</div>
			</div>
			
			<!-- フッター情報 -->
			<div class="flex items-center justify-between pt-2">
				<div class="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400">
					<time class="flex items-center gap-2">
						<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
							<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
						</svg>
						{formattedDate}
					</time>
					
					{#if post.author}
						<div class="flex items-center gap-2">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
							</svg>
							<span class="font-medium">{post.author.name}</span>
						</div>
					{/if}
				</div>
				
				<a
					href="/posts/{post.slug}"
					class="text-sm font-medium text-blue-600 dark:text-blue-400 hover:text-blue-700 dark:hover:text-blue-300 hover:underline transition-colors"
				>
					続きを読む →
				</a>
			</div>
		</div>
	</div>
</article>

<style>
	.line-clamp-3 {
		display: -webkit-box;
		-webkit-line-clamp: 3;
		-webkit-box-orient: vertical;
		overflow: hidden;
	}
</style>