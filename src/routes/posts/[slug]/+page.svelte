<script lang="ts">
	import type { PageData } from './$types';
	import { formatDate, formatDateLong } from '$lib/utils';
	import NotionRenderer from '$lib/../components/notion/NotionRenderer.svelte';
	import PostCard from '$lib/../components/PostCard.svelte';
	import Badge from '$lib/../components/ui/Badge.svelte';
	import Button from '$lib/../components/ui/Button.svelte';
	import SEOHead from '$lib/../components/SEOHead.svelte';
	import { generateSEOData, generateArticleSchema, generateBreadcrumbSchema } from '$lib/seo';
	
	export let data: PageData;
	
	$: ({ post, relatedPosts } = data);
	
	// 記事ページ用のSEO設定
	$: seoData = generateSEOData({
		title: post.title,
		description: post.description || post.excerpt || `${post.title}についての記事です。`,
		canonical: `/posts/${post.slug}`,
		openGraph: {
			type: 'article',
			image: post.coverImage,
		},
		twitter: {
			image: post.coverImage,
		},
		schema: [
			generateArticleSchema({
				title: post.title,
				excerpt: post.excerpt,
				content: post.content,
				publishedAt: post.date,
				updatedAt: post.updatedAt,
				cover: post.coverImage,
				tags: post.tags,
				slug: post.slug
			}),
			generateBreadcrumbSchema([
				{ name: 'ホーム', url: '/' },
				{ name: '記事', url: '/posts' },
				{ name: post.title, url: `/posts/${post.slug}` }
			])
		]
	});
	
	function shareOnTwitter() {
		const url = `https://twitter.com/intent/tweet?text=${encodeURIComponent(post.title)}&url=${encodeURIComponent(window.location.href)}`;
		window.open(url, '_blank', 'width=600,height=400');
	}
	
	function copyToClipboard() {
		navigator.clipboard.writeText(window.location.href).then(() => {
			// 簡易的な通知（実際のプロジェクトではtoastライブラリを使用）
			alert('URLをコピーしました');
		});
	}
</script>

<!-- 記事ページのSEO -->
<SEOHead {seoData} />

<article class="min-h-screen">
	<!-- ヘッダー部分 -->
	<header class="relative">
		<!-- カバー画像 -->
		{#if post.coverImage}
			<div class="relative h-64 md:h-96 overflow-hidden">
				<img
					src={post.coverImage}
					alt={post.title}
					class="w-full h-full object-cover"
				/>
				<div class="absolute inset-0 bg-black/30"></div>
			</div>
		{/if}
		
		<!-- 記事メタデータ -->
		<div class="container mx-auto px-4 py-8">
			<div class="max-w-4xl mx-auto">
				<!-- パンくずナビ -->
				<nav class="mb-4 text-sm">
					<ol class="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
						<li><a href="/" class="hover:text-blue-600 dark:hover:text-blue-400">ホーム</a></li>
						<li class="before:content-['/'] before:mx-2">記事</li>
						<li class="before:content-['/'] before:mx-2 text-gray-900 dark:text-white">{post.title}</li>
					</ol>
				</nav>
				
				<!-- タグ -->
				{#if post.tags.length > 0}
					<div class="flex flex-wrap gap-2 mb-4">
						{#each post.tags as tag}
							<a href="/tags/{encodeURIComponent(tag.toLowerCase().trim())}">
								<Badge variant="secondary" size="sm" class="hover:bg-gray-200 dark:hover:bg-gray-700">
									{tag}
								</Badge>
							</a>
						{/each}
					</div>
				{/if}
				
				<!-- タイトル -->
				<div class="flex items-start gap-3 mb-4">
					{#if post.icon}
						<div class="flex-shrink-0 w-12 h-12 rounded-full overflow-hidden border-2 border-gray-200 dark:border-gray-700">
							{#if post.icon.startsWith('http')}
								<img src={post.icon} alt="" class="w-full h-full object-cover" />
							{:else}
								<div class="w-full h-full flex items-center justify-center text-2xl bg-gray-100 dark:bg-gray-800">
									{post.icon}
								</div>
							{/if}
						</div>
					{/if}
					<div class="flex-1">
						<h1 class="text-3xl md:text-4xl font-bold text-gray-900 dark:text-white leading-tight">
							{post.title}
						</h1>
					</div>
				</div>
				
				<!-- 記事情報 -->
				<div class="flex items-center justify-between mb-6 pb-6 border-b border-gray-200 dark:border-gray-700">
					<div class="flex items-center space-x-6 text-sm text-gray-600 dark:text-gray-400">
						<time class="flex items-center gap-2">
							<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"/>
							</svg>
							{formatDateLong(post.date)}
						</time>
						
						{#if post.author}
							<div class="flex items-center gap-2">
								<svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
									<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"/>
								</svg>
								<span>{post.author.name}</span>
							</div>
						{/if}
					</div>
					
					<!-- シェアボタン -->
					<div class="flex items-center space-x-2">
						<Button variant="ghost" size="sm" on:click={shareOnTwitter}>
							<svg class="w-4 h-4 mr-1" fill="currentColor" viewBox="0 0 24 24">
								<path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/>
							</svg>
							Twitter
						</Button>
						
						<Button variant="ghost" size="sm" on:click={copyToClipboard}>
							<svg class="w-4 h-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
								<path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M8 16H6a2 2 0 01-2-2V6a2 2 0 012-2h8a2 2 0 012 2v2m-6 12h8a2 2 0 002-2v-8a2 2 0 00-2-2h-8a2 2 0 00-2 2v8a2 2 0 002 2z"/>
							</svg>
							コピー
						</Button>
					</div>
				</div>
			</div>
		</div>
	</header>
	
	<!-- 記事コンテンツ -->
	<div class="container mx-auto px-4 pb-12">
		<div class="max-w-4xl mx-auto">
			<div class="prose prose-lg prose-gray dark:prose-invert max-w-none">
				<NotionRenderer content={post.content} />
			</div>
		</div>
	</div>
	
	<!-- 関連記事 -->
	{#if relatedPosts.length > 0}
		<section class="bg-gray-50 dark:bg-gray-800/50 py-12">
			<div class="container mx-auto px-4">
				<div class="max-w-6xl mx-auto">
					<h2 class="text-2xl font-bold mb-8 text-gray-900 dark:text-white">関連記事</h2>
					<div class="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
						{#each relatedPosts as relatedPost (relatedPost.id)}
							<PostCard post={relatedPost} />
						{/each}
					</div>
				</div>
			</div>
		</section>
	{/if}
</article>