<script lang="ts">
	import type { PageData } from './$types';
	import NotionRenderer from '$lib/../components/notion/NotionRenderer.svelte';
	import Badge from '$lib/../components/ui/Badge.svelte';
	import Card from '$lib/../components/ui/Card.svelte';
	import SEOHead from '$lib/../components/SEOHead.svelte';
	import { generateSEOData, generateProfileSchema } from '$lib/seo';
	
	export let data: PageData;
	
	$: ({ profile } = data);
	
	// プロフィールページ用のSEO設定
	$: seoData = generateSEOData({
		title: `プロフィール - ${profile.name}`,
		description: profile.bio || `${profile.name}のプロフィールページです。`,
		canonical: '/profile',
		schema: generateProfileSchema(profile)
	});
	
	// ソーシャルリンクのアイコンマッピング
	const socialIcons: Record<string, { icon: string; label: string }> = {
		twitter: {
			icon: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84"/></svg>`,
			label: 'Twitter'
		},
		github: {
			icon: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clip-rule="evenodd"/></svg>`,
			label: 'GitHub'
		},
		linkedin: {
			icon: `<svg class="w-5 h-5" fill="currentColor" viewBox="0 0 24 24"><path fill-rule="evenodd" d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" clip-rule="evenodd"/></svg>`,
			label: 'LinkedIn'
		}
	};
</script>

<!-- プロフィールページのSEO -->
<SEOHead {seoData} />

<div class="min-h-screen">
	<div class="container mx-auto px-4 py-8">
		<div class="max-w-4xl mx-auto">
			<!-- パンくずナビ -->
			<nav class="mb-6 text-sm">
				<ol class="flex items-center space-x-2 text-gray-600 dark:text-gray-400">
					<li><a href="/" class="hover:text-blue-600 dark:hover:text-blue-400">ホーム</a></li>
					<li class="before:content-['/'] before:mx-2 text-gray-900 dark:text-white">プロフィール</li>
				</ol>
			</nav>
			
			<!-- プロフィールヘッダー -->
			<Card variant="elevated" padding="lg" class="mb-8">
				<div class="text-center md:text-left md:flex md:items-start md:space-x-6">
					<!-- アバター -->
					<div class="flex-shrink-0 mb-6 md:mb-0">
						<div class="w-32 h-32 mx-auto md:mx-0 rounded-full overflow-hidden border-4 border-gray-200 dark:border-gray-700 bg-gray-100 dark:bg-gray-800">
							{#if profile.avatar && profile.avatar !== '/default-avatar.png'}
								<img
									src={profile.avatar}
									alt={profile.name}
									class="w-full h-full object-cover"
								/>
							{:else}
								<div class="w-full h-full flex items-center justify-center text-4xl text-gray-400">
									👤
								</div>
							{/if}
						</div>
					</div>
					
					<!-- プロフィール情報 -->
					<div class="flex-1">
						<h1 class="text-3xl font-bold text-gray-900 dark:text-white mb-2">
							{profile.name}
						</h1>
						
						{#if profile.role}
							<p class="text-lg text-blue-600 dark:text-blue-400 mb-4">
								{profile.role}
							</p>
						{/if}
						
						{#if profile.bio}
							<p class="text-gray-600 dark:text-gray-400 leading-relaxed mb-6">
								{profile.bio}
							</p>
						{/if}
						
						<!-- ソーシャルリンク -->
						{#if profile.social}
							<div class="flex items-center justify-center md:justify-start space-x-4 mb-6">
								{#each Object.entries(profile.social) as [platform, url]}
									{#if url && socialIcons[platform]}
										<a
											href={url}
											target="_blank"
											rel="noopener noreferrer"
											class="p-2 rounded-full bg-gray-100 dark:bg-gray-800 text-gray-600 dark:text-gray-400 hover:text-blue-600 dark:hover:text-blue-400 hover:bg-blue-50 dark:hover:bg-blue-900/20 transition-all duration-200"
											title={socialIcons[platform].label}
										>
											{@html socialIcons[platform].icon}
										</a>
									{/if}
								{/each}
							</div>
						{/if}
						
						<!-- スキル -->
						{#if profile.skills && profile.skills.length > 0}
							<div>
								<h3 class="text-sm font-semibold text-gray-900 dark:text-white mb-3 uppercase tracking-wide">
									スキル
								</h3>
								<div class="flex flex-wrap gap-2">
									{#each profile.skills as skill}
										<Badge variant="secondary" size="sm">
											{skill}
										</Badge>
									{/each}
								</div>
							</div>
						{/if}
					</div>
				</div>
			</Card>
			
			<!-- プロフィール詳細コンテンツ -->
			{#if profile.content && Object.keys(profile.content).length > 0}
				<Card variant="default" padding="lg">
					<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-6">
						詳細プロフィール
					</h2>
					<div class="prose prose-gray dark:prose-invert max-w-none">
						<NotionRenderer content={profile.content} showTableOfContents={false} />
					</div>
				</Card>
			{:else}
				<!-- コンテンツがない場合のプレースホルダー -->
				<Card variant="default" padding="lg">
					<div class="text-center py-8">
						<div class="text-6xl mb-4">📝</div>
						<h3 class="text-xl font-semibold mb-2 text-gray-900 dark:text-white">
							詳細プロフィール
						</h3>
						<p class="text-gray-600 dark:text-gray-400">
							詳細なプロフィール情報はまだ設定されていません
						</p>
					</div>
				</Card>
			{/if}
			
			<!-- お問い合わせセクション -->
			<Card variant="default" padding="lg" class="mt-8">
				<div class="text-center">
					<h2 class="text-2xl font-bold text-gray-900 dark:text-white mb-4">
						お問い合わせ
					</h2>
					<p class="text-gray-600 dark:text-gray-400 mb-6">
						ご質問やご相談がございましたら、お気軽にお声がけください
					</p>
					
					{#if profile.social}
						<div class="flex items-center justify-center space-x-4">
							{#each Object.entries(profile.social) as [platform, url]}
								{#if url && socialIcons[platform]}
									<a
										href={url}
										target="_blank"
										rel="noopener noreferrer"
										class="inline-flex items-center px-4 py-2 bg-blue-600 text-white rounded-md hover:bg-blue-700 transition-colors"
									>
										{@html socialIcons[platform].icon}
										<span class="ml-2">{socialIcons[platform].label}でフォロー</span>
									</a>
								{/if}
							{/each}
						</div>
					{:else}
						<p class="text-sm text-gray-500 dark:text-gray-500">
							ソーシャルメディアのリンクは設定されていません
						</p>
					{/if}
				</div>
			</Card>
		</div>
	</div>
</div>