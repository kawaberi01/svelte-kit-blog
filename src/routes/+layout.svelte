<script lang="ts">
	import '../app.css';
	import { onMount } from 'svelte';
	import { initializeTheme } from '$lib/stores';
	import Header from '$lib/../components/layout/Header.svelte';
	import Footer from '$lib/../components/layout/Footer.svelte';
	import SEOHead from '$lib/../components/SEOHead.svelte';
	import { generateSEOData, generateWebsiteSchema } from '$lib/seo';
	
	// デフォルトのSEO設定
	const defaultSEO = generateSEOData({
		schema: generateWebsiteSchema()
	});
	
	onMount(() => {
		initializeTheme();
	});
</script>

<!-- デフォルトSEO -->
<SEOHead seoData={defaultSEO} />

<div class="min-h-screen flex flex-col bg-white dark:bg-gray-900 text-gray-900 dark:text-white transition-colors">
	<Header />
	
	<main class="flex-1">
		<slot />
	</main>
	
	<Footer />
</div>