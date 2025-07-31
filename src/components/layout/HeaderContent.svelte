<script lang="ts">
	import { onMount } from 'svelte';
	import { getDatabase } from '$lib/notion';
	import type { DatabaseInfo } from '$lib/types';
	
	let databaseInfo: DatabaseInfo | null = null;
	let loading = true;
	
	onMount(async () => {
		try {
			databaseInfo = await getDatabase();
		} catch (error) {
			console.error('Failed to load database info:', error);
		} finally {
			loading = false;
		}
	});
</script>

<div class="flex items-center">
	{#if loading}
		<div class="flex items-center space-x-1 text-xl">
			<div class="w-6 h-6 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
			<div class="w-20 h-5 bg-gray-200 dark:bg-gray-700 rounded animate-pulse"></div>
		</div>
	{:else if databaseInfo}
		<div class="flex items-center space-x-1 text-xl">
			{#if databaseInfo.icon}
				<span class="text-2xl inline-block mb-1">{databaseInfo.icon}</span>
			{/if}
			<span class="inline-block font-semibold text-gray-900 dark:text-white">
				{databaseInfo.title}
			</span>
		</div>
	{:else}
		<div class="flex items-center space-x-1 text-xl">
			<span class="text-2xl inline-block mb-1">📝</span>
			<span class="inline-block font-semibold text-gray-900 dark:text-white">
				SvelteKit Blog
			</span>
		</div>
	{/if}
</div>