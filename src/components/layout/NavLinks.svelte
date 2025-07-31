<script lang="ts">
	import { page } from '$app/stores';
	import { cn } from '$lib/utils';
	import type { NavigationItem } from '$lib/types';
	
	export let items: NavigationItem[];
	export let className = '';
	
	$: currentPath = $page.url.pathname;
</script>

<div class={className}>
	{#each items as link}
		<a
			href={link.href}
			class={cn(
				'text-sm font-medium transition-colors hover:text-gray-900 dark:hover:text-white',
				currentPath === link.href 
					? 'text-gray-900 dark:text-white' 
					: 'text-gray-600 dark:text-gray-400'
			)}
		>
			{link.name}
		</a>
	{/each}
</div>