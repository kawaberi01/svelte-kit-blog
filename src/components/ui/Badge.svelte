<script lang="ts">
	import { cn } from '$lib/utils';
	
	export let variant: 'default' | 'secondary' | 'outline' | 'success' | 'warning' | 'error' = 'default';
	export let size: 'sm' | 'default' = 'default';
	
	// Svelte特有のclass属性を受け取る
	let className = '';
	export { className as class };
	
	const variants = {
		default: 'bg-gray-900 text-white dark:bg-white dark:text-gray-900',
		secondary: 'bg-gray-100 text-gray-900 dark:bg-gray-800 dark:text-white',
		outline: 'border border-gray-300 bg-transparent text-gray-900 dark:border-gray-600 dark:text-white',
		success: 'bg-green-500 text-white',
		warning: 'bg-yellow-500 text-white',
		error: 'bg-red-500 text-white'
	};
	
	const sizes = {
		sm: 'px-2 py-1 text-xs',
		default: 'px-2.5 py-1.5 text-sm'
	};
	
	const baseClasses = 'inline-flex items-center rounded-full font-medium';
	
	$: classes = cn(baseClasses, variants[variant], sizes[size], className);
</script>

<span class={classes}>
	<slot />
</span>