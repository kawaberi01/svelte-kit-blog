<script lang="ts">
	import { cn } from '$lib/utils';
	
	export let variant: 'default' | 'elevated' = 'default';
	export let padding: 'none' | 'sm' | 'default' | 'lg' = 'default';
	export let hover = false;
	
	// Svelte特有のclass属性を受け取る
	let className = '';
	export { className as class };
	
	const variants = {
		default: 'bg-white border border-gray-200 dark:bg-gray-800 dark:border-gray-700',
		elevated: 'bg-white shadow-md dark:bg-gray-800'
	};
	
	const paddings = {
		none: '',
		sm: 'p-3',
		default: 'p-4',
		lg: 'p-6'
	};
	
	const baseClasses = 'rounded-lg';
	const hoverClasses = hover ? 'transition-shadow hover:shadow-lg' : '';
	
	$: classes = cn(baseClasses, variants[variant], paddings[padding], hoverClasses, className);
</script>

<div class={classes}>
	<slot />
</div>