<script lang="ts">
	import { page } from '$app/stores';
	import type { SEOData } from '$lib/seo';

	export let seoData: SEOData;

	$: currentUrl = $page.url.toString();
</script>

<svelte:head>
	<!-- 基本メタタグ -->
	<title>{seoData.title}</title>
	<meta name="description" content={seoData.description} />
	<link rel="canonical" href={seoData.canonical || currentUrl} />

	<!-- Open Graph -->
	{#if seoData.openGraph}
		<meta property="og:title" content={seoData.openGraph.title || seoData.title} />
		<meta property="og:description" content={seoData.openGraph.description || seoData.description} />
		<meta property="og:type" content={seoData.openGraph.type || 'website'} />
		<meta property="og:url" content={seoData.openGraph.url || currentUrl} />
		{#if seoData.openGraph.image}
			<meta property="og:image" content={seoData.openGraph.image} />
		{/if}
		{#if seoData.openGraph.site_name}
			<meta property="og:site_name" content={seoData.openGraph.site_name} />
		{/if}
	{/if}

	<!-- Twitter Card -->
	{#if seoData.twitter}
		<meta name="twitter:card" content={seoData.twitter.card || 'summary'} />
		{#if seoData.twitter.site}
			<meta name="twitter:site" content={seoData.twitter.site} />
		{/if}
		{#if seoData.twitter.creator}
			<meta name="twitter:creator" content={seoData.twitter.creator} />
		{/if}
		<meta name="twitter:title" content={seoData.twitter.title || seoData.title} />
		<meta name="twitter:description" content={seoData.twitter.description || seoData.description} />
		{#if seoData.twitter.image}
			<meta name="twitter:image" content={seoData.twitter.image} />
		{/if}
	{/if}

	<!-- 構造化データ -->
	{#if seoData.schema}
		{@html `<script type="application/ld+json">${JSON.stringify(seoData.schema)}</script>`}
	{/if}

	<!-- その他のSEO関連メタタグ -->
	<meta name="robots" content="index, follow" />
	<meta name="author" content="SvelteKit Blog" />
	<meta name="language" content="ja" />
	<meta name="theme-color" content="#3b82f6" />
	
	<!-- PWA対応 -->
	<link rel="manifest" href="/manifest.json" />
	<link rel="icon" type="image/x-icon" href="/favicon.ico" />
	<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32x32.png" />
	<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16x16.png" />
	<link rel="apple-touch-icon" sizes="180x180" href="/apple-touch-icon.png" />
</svelte:head>